import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "../../ui/src/styles/index.css";
import "./index.css";

createRoot(document.getElementById("root")!).render(<App />);

