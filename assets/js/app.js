import { startRouter } from "./router.js";
import { api } from "./utils/api.js";
import { isAuthenticated } from "./utils/auth.js";

api.init();

if (!location.hash) {
  location.hash = isAuthenticated() ? "dashboard" : "login";
}

startRouter();
