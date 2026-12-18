import { MongoClient } from "mongodb";

let clientPromise;

function getDatabase() {
  if (!process.env.MONGODB_URI) {
    throw new Error("MongoDB connection is not configured");
  }

  if (!clientPromise) {
    const client = new MongoClient(process.env.MONGODB_URI);
    clientPromise = client.connect().catch((error) => {
      clientPromise = undefined;
      throw error;
    });
  }

  return clientPromise;
}

export default {
  async fetch(request) {
    if (request.method !== "POST") {
      return Response.json(
        { error: "Method not allowed" },
        { status: 405, headers: { Allow: "POST" } }
      );
    }

    try {
      const data = await request.json();
      const { name, email, message } = data;

      if (
        typeof name !== "string" ||
        typeof email !== "string" ||
        typeof message !== "string" ||
        !name.trim() ||
        !email.trim() ||
        !message.trim() ||
        name.length > 100 ||
        email.length > 254 ||
        message.length > 2000
      ) {
        return Response.json(
          { error: "Please enter valid contact information." },
          { status: 400 }
        );
      }

      const client = await getDatabase();
      const db = client.db("OmarPortfolioDB");

      await db.collection("messages").insertOne({
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
        createdAt: new Date(),
      });

      return Response.json({
        success: true,
        message: "Your message was sent successfully!",
      });
    } catch (error) {
      console.error("Contact API error:", error.message);

      return Response.json(
        { error: "Unable to send your message." },
        { status: 500 }
      );
    }
  },
};