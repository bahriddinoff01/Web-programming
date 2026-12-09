import { mountTask } from "../src/page.jsx";
import LinkVsAnchor from "./LinkVsAnchor.jsx";
import code from "./LinkVsAnchor.jsx?raw";

mountTask(LinkVsAnchor, [{ name: "LinkVsAnchor.jsx", code }]);
