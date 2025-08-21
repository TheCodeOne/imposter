"use client";

import { createNewGame, generateId, startGame } from "@/lib/game-utils";
import { GameRoom, Player } from "@/types/game";
import React, { createContext, ReactNode, useContext, useEffect, useReducer } from "react";

interface GameState {
  game: GameRoom;
  currentPlayerIndex: number;
  darkMode: boolean;
}

type GameAction =
  | { type: "ADD_PLAYER"; payload: string }
  | { type: "REMOVE_PLAYER"; payload: string }
  | { type: "UPDATE_PLAYER"; payload: { id: string; name: string } }
  | { type: "START_GAME" }
  | { type: "NEXT_PLAYER" }
  | { type: "MARK_PLAYER_SEEN"; payload: string }
  | { type: "RESET_GAME" }
  | { type: "TOGGLE_DARK_MODE" }
  | { type: "RESTORE_STATE"; payload: GameState };

const initialState: GameState = {
  game: createNewGame(),
  currentPlayerIndex: 0,
  darkMode: false,
};

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case "ADD_PLAYER": {
      const newPlayer: Player = {
        id: generateId(),
        name: action.payload,
        isImposter: false,
        hasSeenWord: false,
        isHost: state.game.players.length === 0,
      };

      return {
        ...state,
        game: {
          ...state.game,
          players: [...state.game.players, newPlayer],
          hostId: state.game.players.length === 0 ? newPlayer.id : state.game.hostId,
        },
      };
    }

    case "REMOVE_PLAYER": {
      const updatedPlayers = state.game.players.filter((p) => p.id !== action.payload);
      const newHostId = state.game.hostId === action.payload && updatedPlayers.length > 0 ? updatedPlayers[0].id : state.game.hostId;

      return {
        ...state,
        game: {
          ...state.game,
          players: updatedPlayers.map((p) => ({
            ...p,
            isHost: p.id === newHostId,
          })),
          hostId: newHostId,
        },
      };
    }

    case "UPDATE_PLAYER": {
      return {
        ...state,
        game: {
          ...state.game,
          players: state.game.players.map((p) => (p.id === action.payload.id ? { ...p, name: action.payload.name } : p)),
        },
      };
    }

    case "START_GAME": {
      const startedGame = startGame(state.game);
      return {
        ...state,
        game: startedGame,
        currentPlayerIndex: 0,
      };
    }

    case "NEXT_PLAYER": {
      const nextIndex = (state.currentPlayerIndex + 1) % state.game.players.length;
      return {
        ...state,
        currentPlayerIndex: nextIndex,
      };
    }

    case "MARK_PLAYER_SEEN": {
      return {
        ...state,
        game: {
          ...state.game,
          players: state.game.players.map((p) => (p.id === action.payload ? { ...p, hasSeenWord: true } : p)),
        },
      };
    }

    case "RESET_GAME": {
      const newGame = createNewGame();
      return {
        game: {
          ...newGame,
          players: state.game.players.map((player) => ({
            ...player,
            isImposter: false, // Reset imposter status
            hasSeenWord: false, // Reset seen status
          })),
          hostId: state.game.hostId, // Keep host
        },
        currentPlayerIndex: 0,
        darkMode: state.darkMode, // Keep dark mode setting
      };
    }

    case "TOGGLE_DARK_MODE": {
      return {
        ...state,
        darkMode: !state.darkMode,
      };
    }

    case "RESTORE_STATE": {
      return action.payload;
    }

    default:
      return state;
  }
}

interface GameContextType {
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
  isHydrated: boolean;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(gameReducer, initialState);
  const [isHydrated, setIsHydrated] = React.useState(false);

  // Load saved state after hydration
  useEffect(() => {
    const saved = localStorage.getItem("imposter-game-state");
    if (saved) {
      try {
        const savedState = JSON.parse(saved);
        // Only restore if we have a valid game state
        if (savedState.game && savedState.game.players && savedState.game.players.length > 0) {
          dispatch({ type: "RESTORE_STATE", payload: savedState });
        }
      } catch (error) {
        console.error("Failed to parse saved game state:", error);
      }
    }
    setIsHydrated(true);
  }, []);

  // Save state to localStorage whenever it changes
  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem("imposter-game-state", JSON.stringify(state));
    }
  }, [state, isHydrated]);

  return <GameContext.Provider value={{ state, dispatch, isHydrated }}>{children}</GameContext.Provider>;
}

export function useGame() {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error("useGame must be used within a GameProvider");
  }
  return context;
}
