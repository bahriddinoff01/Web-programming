import { mountTask } from "../src/page.jsx";
import StatusCheck from "./StatusCheck.jsx";
import code from "./StatusCheck.jsx?raw";
mountTask(StatusCheck, [{ name: "StatusCheck.jsx", code }]);
