import { useState } from "react";
import { LandingPage } from "@/pages/home/components/LandingPage";
import { FinanceDemo } from "@/pages/home/components/FinanceDemo";
import { EnergyDemo } from "@/pages/home/components/EnergyDemo";
import AEGISAIDashboard from "@/components/AEGISAIDashboard";

type View = "landing" | "finance" | "energy" | "dashboard";

export default function App() {
  const [view, setView] = useState<View>("dashboard");

  if (view === "landing") {
    return (
      <LandingPage
        onSelectDomain={(domain) =>
          setView(domain === "finance" ? "finance" : "energy")
        }
      />
    );
  }
  if (view === "finance") {
    return <FinanceDemo onBack={() => setView("landing")} />;
  }
  if (view === "energy") {
    return <EnergyDemo onBack={() => setView("landing")} />;
  }
  return <AEGISAIDashboard />;
}
