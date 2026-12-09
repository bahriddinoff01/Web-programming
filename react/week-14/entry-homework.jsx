import { mountTask } from "../src/page.jsx";
import GitHubPortfolio from "./GitHubPortfolio.jsx";
import app from "./GitHubPortfolio.jsx?raw";
import hook from "./useFetch.js?raw";
mountTask(GitHubPortfolio, [
  { name: "useFetch.js", code: hook },
  { name: "GitHubPortfolio.jsx", code: app },
]);
