import { mountTask } from "../src/page.jsx";
import OutletLayout from "./OutletLayout.jsx";
import code from "./OutletLayout.jsx?raw";

mountTask(OutletLayout, [{ name: "OutletLayout.jsx", code }]);
