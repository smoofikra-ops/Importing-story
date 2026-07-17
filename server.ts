import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { google } from "googleapis";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Add JSON parsing middleware
  app.use(express.json());

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  app.get("/api/tracking/:number", async (req, res) => {
    try {
      const trackingNumber = req.params.number;
      // We are using Google Default Credentials set up via OAuth integration
      // It is handled by the platform. Wait, actually we can just use Default Auth
      // The platform handles setting up Application Default Credentials or standard variables.
      
      const auth = new google.auth.GoogleAuth({
        scopes: ["https://www.googleapis.com/auth/spreadsheets.readonly"],
      });
      const authClient = await auth.getClient();
      const sheets = google.sheets({ version: "v4", auth: authClient });

      const spreadsheetId = process.env.SPREADSHEET_ID;
      
      if (!spreadsheetId) {
        // If not configured, we'll return a helpful error.
        return res.status(500).json({ error: "SPREADSHEET_ID not configured in environment" });
      }

      const response = await sheets.spreadsheets.values.get({
        spreadsheetId,
        range: "Sheet1!A:E", // A: Tracking Number, B: Status, C: Date, D: Phone Number, E: Status ID
      });

      const rows = response.data.values;
      if (!rows || rows.length === 0) {
        return res.status(404).json({ error: "No data found in sheet" });
      }

      // Find the row that matches the tracking number or phone number
      const row = rows.find(r => r[0] === trackingNumber || r[3] === trackingNumber);
      
      if (row) {
        res.json({ 
          trackingNumber: row[0], 
          status: row[1],
          date: row[2],
          phone: row[3],
          statusId: row[4]
        });
      } else {
        res.status(404).json({ error: "Tracking number not found" });
      }

    } catch (error: any) {
      console.error("Error fetching from Google Sheets:", error);
      res.status(500).json({ error: error.message || "Internal server error" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
