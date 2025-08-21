"use client";

import { useGame } from "@/contexts/GameContext";
import { SetupScreen } from "./SetupScreen";
import { WordDisplayScreen } from "./WordDisplayScreen";

export function Game() {
  const { state } = useGame();

  switch (state.game.gameState) {
    case "setup":
      return <SetupScreen />;
    case "word_display":
      return <WordDisplayScreen />;
    default:
      return <SetupScreen />;
  }
}
