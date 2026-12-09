import { mountTask } from "../src/page.jsx";
import PortfolioApp from "./PortfolioApp.jsx";
import app from "./PortfolioApp.jsx?raw";
import data from "./portfolioData.js?raw";
import contact from "./PortfolioContact.jsx?raw";

mountTask(PortfolioApp, [
  { name: "PortfolioApp.jsx", code: app },
  { name: "data.js", code: data },
  { name: "Contact.jsx", code: contact },
]);
