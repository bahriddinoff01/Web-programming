import { mountTask } from "../src/page.jsx";
import NodeServerDemo from "./NodeServerDemo.jsx";
import demo from "./NodeServerDemo.jsx?raw";
import server from "./server-code.js?raw";

mountTask(NodeServerDemo, [
  { name: "server.js", code: server },
  { name: "NodeServerDemo.jsx", code: demo },
]);
