"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const config_1 = require("./config");
const app_1 = require("./app");
const store_1 = require("./data/store");
(0, store_1.initializeUsers)().then(() => {
    app_1.app.listen(config_1.config.port, () => {
        console.log(`STACKLY HRMS running on port ${config_1.config.port}`);
    });
});
