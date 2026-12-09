import { mountTask } from "../src/page.jsx";
import PostDemo from "./PostDemo.jsx";
import code from "./PostDemo.jsx?raw";
mountTask(PostDemo, [{ name: "PostDemo.jsx", code }]);
