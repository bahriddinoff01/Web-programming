import { mountTask } from "../src/page.jsx";
import CatalogApp from "./CatalogApp.jsx";
import app from "./CatalogApp.jsx?raw";
import data from "./courses.js?raw";

mountTask(CatalogApp, [
  { name: "CatalogApp.jsx", code: app },
  { name: "courses.js", code: data },
]);
