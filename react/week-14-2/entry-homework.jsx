import { mountTask } from "../src/page.jsx";
import NodePortfolio from "./NodePortfolio.jsx";
import demo from "./NodePortfolio.jsx?raw";
import api from "./node-api.js?raw";

mountTask(NodePortfolio, [
  { name: "api-server.js", code: api },
  { name: "NodePortfolio.jsx", code: demo },
]);
