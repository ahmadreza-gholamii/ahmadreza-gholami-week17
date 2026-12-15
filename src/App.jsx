import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import MainLayout from "./components/layout/MainLayout";
import ContactDetails from "./components/contacts/ContactDetails";
import NotFound from "./components/layout/NotFound";
import { Toaster } from "react-hot-toast";

function App() {
  const [isDarkMode, setIsDarkMode] = useState(
    () => localStorage.getItem("theme") === "dark",
  );
  function handleToggleTheme() {
    setIsDarkMode((prev) => {
      const nextMode = !prev;
      localStorage.setItem("theme", nextMode ? "dark" : "light");
      return nextMode;
    });
  }
  return (
    <BrowserRouter>
      <div
        className={`${
          isDarkMode
            ? "dark bg-slate-950 text-slate-100"
            : "bg-slate-100 text-slate-900"
        } min-h-screen transition-colors`}
      >
        <Routes>
          <Route
            path="/"
            element={
              <MainLayout
                isDarkMode={isDarkMode}
                onToggleTheme={handleToggleTheme}
              />
            }
          />
          <Route path="/contacts/:id" element={<ContactDetails />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <Toaster theme={isDarkMode ? "dark" : "light"} />
    </BrowserRouter>
  );
}
export default App;
