import { createRoot } from "react-dom/client";
import App from "./App.tsx";

// Local fonts (latin subsets) - no requests to Google.
import "@fontsource/archivo/latin-700.css";
import "@fontsource/archivo/latin-800.css";
import "@fontsource/archivo/latin-900.css";
import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-500.css";
import "@fontsource/inter/latin-600.css";
import "@fontsource/inter/latin-700.css";

import "./index.css";

createRoot(document.getElementById("root")!).render(<App />);
