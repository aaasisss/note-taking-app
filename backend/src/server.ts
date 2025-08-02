import app from "./app";
import config from "./config";
import { initailizeDB } from "./utils/dbConnect";

initailizeDB().then(() => {
  app.listen(config.PORT, () => {
    console.log(`🚀 Server is running on port ${config.PORT}`);
  });
});
