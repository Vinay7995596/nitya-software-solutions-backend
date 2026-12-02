import { config } from "./config";
import { app } from "./app";
import { initializeUsers } from "./data/store";

initializeUsers().then(() => {
  app.listen(config.port, () => {
    console.log(`STACKLY HRMS running on port ${config.port}`);
  });
});
