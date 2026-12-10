import { C as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as Route$1 } from "./router-BFm6zFKi.mjs";
import { r as CarDetailPage } from "./screens-Cc9NyFDr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/cars._slug-C1HhJJ-A.js
var import_jsx_runtime = require_jsx_runtime();
var SplitComponent = function CarRoute() {
	const { slug } = Route$1.useParams();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CarDetailPage, { slug });
};
//#endregion
export { SplitComponent as component };
