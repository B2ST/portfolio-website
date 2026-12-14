import { MotionConfig } from "framer-motion";
import { Analytics } from "@vercel/analytics/react";
import Home from "./home";

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Home />
      <Analytics />
    </MotionConfig>
  );
}

export default App;
