"use client";

import { Game } from "@/components/Game";
import PWAInstallPrompt from "@/components/PWAInstallPrompt";
import { GameProvider, useGame } from "@/contexts/GameContext";

function MainContent() {
  const { state } = useGame();

  return (
    <main className={`h-screen overflow-hidden ${state.darkMode ? "bg-gradient-to-br from-gray-900 to-gray-800" : "bg-gradient-to-br from-slate-50 to-slate-100"}`}>
      <div className="h-full flex items-center justify-center p-4">
        <Game />
      </div>
      <PWAInstallPrompt />
    </main>
  );
}

export default function Home() {
  return (
    <GameProvider>
      <MainContent />
    </GameProvider>
  );
}
