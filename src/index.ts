import { config } from "./config";
import { app } from "./app";
import { initializeUsers } from "./data/store";

initializeUsers().then(() => {
  const PORT = process.env.PORT || config.port;

  app.listen(Number(PORT), "0.0.0.0", () => {
    console.log(`STACKLY HRMS running on port ${PORT}`);
  });
});