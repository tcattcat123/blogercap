"use client";
import type { ViewName } from "@/types";

const NAV = [
  { view: "feed"    as ViewName, icon: "ph-fill ph-house" },
  { view: "wallet"  as ViewName, icon: "ph-fill ph-wallet" },
  { view: "profile" as ViewName, icon: "ph-fill ph-user-circle" },
];

export default function Navigation({ currentView, onNavigate }: {
  currentView: ViewName;
  onNavigate: (v: ViewName) => void;
}) {
  return (
    <nav className="nav">
      {NAV.map(({ view, icon }) => (
        <button
          key={view}
          onClick={() => onNavigate(view)}
          className={`nav-btn${currentView === view ? " active" : ""}`}
        >
          <i className={icon} />
        </button>
      ))}
    </nav>
  );
}
