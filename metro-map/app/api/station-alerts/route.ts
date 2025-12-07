import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI as string;
const dbName = process.env.MONGODB_DB || "kmrl";
const collectionName = process.env.MONGODB_COLLECTION || "email";

let cachedClient: MongoClient | null = null;

async function getClient() {
  if (cachedClient) return cachedClient;
  if (!uri) throw new Error("MONGODB_URI not set");

  console.log("🔌 Connecting to MongoDB...");
  const client = new MongoClient(uri);
  await client.connect();
  console.log("✅ MongoDB connected successfully");
  cachedClient = client;
  return client;
}

export async function GET(request: Request) {
  try {
    console.log("🔍 === Station Alerts API Debug ===");

    const { searchParams } = new URL(request.url);
    const station = searchParams.get("station");
    console.log("📍 Requested station:", station);

    if (!station) {
      return Response.json(
        { error: "station query parameter is required" },
        { status: 400 }
      );
    }

    const client = await getClient();
    const db = client.db(dbName);
    
    // 🔍 Check all collections in database
    const collections = await db.listCollections().toArray();
    console.log("📚 Available collections:", collections.map(c => c.name));
    
    // 🔍 Search through all collections for analysis.raw structure
    let foundCollection = null;
    let foundStations = [];
    
    for (const col of collections) {
      const testCollection = db.collection(col.name);
      const sampleDoc = await testCollection.findOne({ "analysis.raw.data": { $exists: true } });
      console.log(sampleDoc,"sampleDoc");
      
      if (sampleDoc) {
        console.log(`✅ Found analysis.raw structure in collection: ${col.name}`);
        foundCollection = col.name;

        
        
        // Get stations from this collection
        const stations = sampleDoc.analysis.raw.data.station;
        console.log(sampleDoc.analysis.raw);
        console.log(`🚉 Stations in ${col.name}:`, stations);
        break;
      } else {
        console.log(`❌ No analysis.raw found in collection: ${col.name}`);
      }
    }

    
    
    // Use found collection or fall back to configured one
    const targetCollection = foundCollection || collectionName;
    const collection = db.collection(targetCollection);
    
    console.log(`🎯 Using collection: ${targetCollection}`);

    // 🔍 Debug: Check collection exists and has data
    const totalCount = await collection.countDocuments();
    console.log("📊 Total documents in collection:", totalCount);

    if (totalCount === 0) {
      console.log("⚠️ Collection is empty!");
      return Response.json({
        station,
        total_alerts: 0,
        alerts: [],
        debug: "Collection is empty or doesn't exist",
      });
    }

    // 🔍 Debug: Get sample document structure
    const sampleDoc = await collection.findOne({});
    console.log("📄 Sample document keys:", Object.keys(sampleDoc || {}));
    console.log("📄 Analysis field exists:", !!sampleDoc?.analysis);
    console.log("📄 Raw field exists:", !!sampleDoc?.analysis?.raw);
    
    const sample = await collection.findOne({});
    console.log("RAW FIELDS:", Object.keys(sample?.analysis?.raw || {}));
    
    // If no analysis.raw structure, try to find it
    if (!sampleDoc?.analysis?.raw) {
      console.log("❌ No analysis.raw structure in sample document");
      
      // Try to find any document with analysis.raw
      const docWithAnalysis = await collection.findOne({ "analysis.raw": { $exists: true } });
      if (docWithAnalysis) {
        console.log("✅ Found document with analysis.raw structure");
        console.log("📄 Analysis.raw sample:", JSON.stringify(docWithAnalysis.analysis.raw, null, 2));
        console.log("RAW FIELDS (from found doc):", Object.keys(docWithAnalysis?.analysis?.raw || {}));
      } else {
        console.log("❌ No documents with analysis.raw structure found in this collection");
        
        return Response.json({
          station,
          total_alerts: 0,
          alerts: [],
          debug: {
            error: "No analysis.raw structure found",
            availableCollections: collections.map(c => c.name),
            currentCollection: targetCollection,
            suggestion: "Check if data exists in other collections"
          }
        });
      }
    }

    // 🔍 Debug: Check available station names in nested structure
    const distinctStations = await collection.distinct("analysis.raw.data.station");
    const validStations = distinctStations.filter(s => s && s !== "N/A" && s !== null);
    console.log("🚉 Available stations (first 10):", validStations.slice(0, 10));

    // 🔍 Try multiple query strategies for nested field
    console.log("🔎 Testing different queries on analysis.raw.data.station...");

    // Strategy 1: Exact match on nested field
    const exactQuery = { "analysis.raw.data.station": station };
    const exactCount = await collection.countDocuments(exactQuery);
    console.log("1️⃣ Exact match count:", exactCount);

    // Strategy 2: Case-insensitive regex on nested field
    const regexQuery = { "analysis.raw.data.station": { $regex: new RegExp(station, "i") } };
    const regexCount = await collection.countDocuments(regexQuery);
    console.log("2️⃣ Regex match count:", regexCount);

    // Strategy 3: Check if nested field exists
    const hasNestedStationField = await collection.countDocuments({
      "analysis.raw.data.station": { $exists: true },
    });
    console.log("3️⃣ Documents with nested 'station' field:", hasNestedStationField);

    // Use the best query that returns results
    let query: any = regexQuery;
    let queryType = "regex";

    if (exactCount > 0) {
      query = exactQuery;
      queryType = "exact";
    } else if (regexCount > 0) {
      query = regexQuery;
      queryType = "regex";
    }

    console.log(`🎯 Using ${queryType} query:`, JSON.stringify(query));

    const docs = await collection
      .find(query)
      .sort({ "analysis.raw.data.last_updated": -1 })
      .limit(20)
      .toArray();

    console.log("📋 Documents found:", docs.length);

    // Parse the nested structure according to your schema
    const alerts = docs
      .filter(doc => doc.analysis?.raw?.data) // Only process docs with the expected structure
      .map((doc: any) => {
        const data = doc.analysis.raw.data;
        return {
          id: doc._id?.toString(),
          summary: data.summary || "",
          severity_level: data.severity_level || "Info",
          status: data.status || "Open",
          station: data.station || "N/A",
          actions_required: data.actions_required || [],
          important_dates: data.important_dates || [],
          tags: data.tags || [],
          last_updated: data.last_updated || null,
          document_category: data.document_category || "General",
          unique_string: data.unique_string || "",
          entities: data.entities || [],
          updated_by: data.updated_by || "",
          is_relevant: data.is_relevant || "Yes"
        };
      });

    return Response.json({
      station,
      total_alerts: alerts.length,
      alerts,
      debug: {
        totalDocsInCollection: totalCount,
        queryUsed: query,
        queryType,
        availableStations: validStations.slice(0, 10),
        hasNestedStructure: !!sampleDoc?.analysis?.raw,
        collectionUsed: targetCollection,
        allCollections: collections.map(c => c.name)
      },
    });
  } catch (err: any) {
    console.error("❌ Station alerts API error:", err);
    return Response.json(
      { error: "Internal server error", details: err.message },
      { status: 500 }
    );
  }
}
