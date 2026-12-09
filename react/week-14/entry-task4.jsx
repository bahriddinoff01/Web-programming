import { mountTask } from "../src/page.jsx";
import ParseVsJson from "./ParseVsJson.jsx";
import code from "./ParseVsJson.jsx?raw";
mountTask(ParseVsJson, [{ name: "ParseVsJson.jsx", code }]);
