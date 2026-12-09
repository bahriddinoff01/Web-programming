import { mountTask } from "../src/page.jsx";
import ReplaceRedirect from "./ReplaceRedirect.jsx";
import code from "./ReplaceRedirect.jsx?raw";

mountTask(ReplaceRedirect, [{ name: "ReplaceRedirect.jsx", code }]);
