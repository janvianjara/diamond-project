import "dotenv/config";
import app from "./app";
import { initDb } from "./models";

const PORT = Number(process.env.PORT) || 3000;

initDb().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
  });
});
