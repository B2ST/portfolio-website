import { renderToString } from "react-dom/server";
import App from "./App";

export { FAQ, PLANS, CARE } from "./constants";
export { BRAND, PHONE_TEL } from "./lib/contact";

export function render() {
  return renderToString(<App />);
}
