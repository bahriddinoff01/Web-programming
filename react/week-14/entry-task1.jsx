import { mountTask } from "../src/page.jsx";
import RepoExplorer from "./RepoExplorer.jsx";
import code from "./RepoExplorer.jsx?raw";

mountTask(RepoExplorer, [{ name: "RepoExplorer.jsx", code }]);
