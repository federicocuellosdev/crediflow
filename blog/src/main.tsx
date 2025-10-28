
  import { createRoot } from "react-dom/client";

  import App from "./App.tsx";

  import "./index.css";

  import ReactGA from "react-ga4";

  import { initMetaPixel } from "./lib/meta";

  

  // Inicializa Google Analytics 4

  // REEMPLAZA "G-XXXXXXXXXX" CON TU ID DE MEDICIÓN DE GA4

  ReactGA.initialize("G-PYJGZ2Y1ES");

  

  // Inicializa Meta Pixel

  initMetaPixel("2033788964143789");

  

  createRoot(document.getElementById("root")!).render(<App />);  