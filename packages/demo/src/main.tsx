import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "@ctesibius/meccs-ui/styles";
import "./index.css";

createRoot(document.getElementById("root")!).render(<App />);
