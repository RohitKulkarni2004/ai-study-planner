import "dotenv/config";
import app from "./app.js";
import connectDB from "./config/db.js";

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`\n✅ MongoDB Connected`);
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`❤️  Health: http://localhost:${PORT}/api/v1/health\n`);
  });
};

startServer();
