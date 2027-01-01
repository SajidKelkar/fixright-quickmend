import express from "express";

export function createApp() {
  const app = express();
  app.use(express.json());

  // Fixed address from the BRD (Annexure A.3)
  app.get("/api/v1/health", (_req, res) => {
    res.json({ status: "ok" });
  });

  return app;
}
