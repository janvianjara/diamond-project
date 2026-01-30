import express from "express";
import authRoutes from "./routes/auth.routes";
import usersRoutes from "./routes/users.routes";
import diamondRoutes from "./routes/diamonds.routes";
import bidRoutes from "./routes/bids.routes";

import userBidRoutes from "./routes/userBids.routes";
import userResultRoutes from "./routes/userResults.routes";
import resultRoutes from "./routes/results.routes";
import cors from "cors";
import auth from "./middleware/auth.middleware";
import role from "./middleware/role.middleware";
import { getActiveBidsForUser } from "./controller/userBids.controller";

const app = express();
app.use(
  cors({
    origin: "http://localhost:5173",
     methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
   
  })
);
/**
 * Global middlewares
 */
app.use(express.json());

/**
 * Health check and debug routes (MUST be before auth routes)
 */
app.get("/health", (_req, res) => {
  res.status(200).json({ status: "OK", time: new Date().toISOString() });
});

// Debug: Get all bids (no auth required) - remove in production
app.get("/debug/bids", async (_req, res) => {
  try {
    const { Bid, Diamond } = require("./models");
    const bids = await Bid.findAll({ include: [Diamond] });
    res.json({
      count: bids.length,
      bids: bids.map((b: any) => ({
        id: b.id,
        status: b.status,
        diamond: b.Diamond?.name ?? b.diamond?.name,
        start_time: b.start_time,
        end_time: b.end_time,
      })),
    });
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
});

/**
 * API Routes
 */
// Active bids - accessible to any authenticated user (USER or ADMIN)
app.get("/user/bids/active", auth, getActiveBidsForUser);

app.use("/auth", authRoutes);
app.use("/admin/diamonds", diamondRoutes);
app.use("/admin/bids", bidRoutes);
app.use("/admin/users", usersRoutes);
app.use("/user/bids", userBidRoutes);
app.use("/user/results", userResultRoutes);
app.use("/admin", resultRoutes);

export default app;
