import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        let mongoUri = process.env.MONGODB_URI;

        if (!mongoUri) {
            if (process.env.NODE_ENV === "production") {
                throw new Error("MONGODB_URI is missing");
            }

            const { MongoMemoryServer } = await import("mongodb-memory-server");
            const memoryServer = await MongoMemoryServer.create({
                instance: { dbName: "food_delivery" },
            });
            mongoUri = memoryServer.getUri();
            global.__memoryMongoServer = memoryServer;
            console.log("✅ Using an embedded development MongoDB");
        } else {
            console.log("✅ Connecting to configured MongoDB");
        }

        await mongoose.connect(mongoUri);
        console.log("✅ MongoDB connected successfully");
    } catch (error) {
        console.error("❌ MongoDB connection error:", error.message);
        throw error;
    }
};
