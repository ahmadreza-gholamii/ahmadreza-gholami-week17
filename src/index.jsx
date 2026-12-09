import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/inter";
import App from "./App.jsx";
import "./index.css";
import { ContactsProvider } from "./context/ContactsContext.jsx";
import { LanguageProvider } from "./context/LanguageContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <LanguageProvider>
      <ContactsProvider>
        <App />
      </ContactsProvider>
    </LanguageProvider>
  </StrictMode>,
);
