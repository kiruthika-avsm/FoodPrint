import { useState } from "react";
import Nav from "./components/Nav";
import Dashboard from "./components/dashboard/Dashboard";
import Analyze from "./components/analyze/Analyze";
import MealLog from "./components/meallog/MealLog";
import Tips from "./components/tips/Tips";

const BG = "#0a0a14";

export default function App() {
  const [active, setActive] = useState("Dashboard");

  function renderPage() {
    if (active === "Dashboard") return <Dashboard setActive={setActive} />;
    if (active === "Analyze")   return <Analyze />;
    if (active === "Meal Log")  return <MealLog />;
    if (active === "Tips")      return <Tips />;
    return null;
  }

  return (
    <div style={{ minHeight: "100vh", background: BG }}>
      <Nav active={active} setActive={setActive} />
      <main
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: "88px 24px 64px",
        }}
      >
        {renderPage()}
      </main>
    </div>
  );
}