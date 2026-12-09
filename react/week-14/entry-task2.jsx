import { mountTask } from "../src/page.jsx";
import EffectAsync from "./EffectAsync.jsx";
import code from "./EffectAsync.jsx?raw";
mountTask(EffectAsync, [{ name: "EffectAsync.jsx", code }]);
