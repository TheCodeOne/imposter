"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useGame } from "@/contexts/GameContext";
import { canStartGame } from "@/lib/game-utils";
import { Moon, Sun } from "lucide-react";
import { useState } from "react";

export function SetupScreen() {
  const { state, dispatch, isHydrated } = useGame();
  const [newPlayerName, setNewPlayerName] = useState("");
  const [editingPlayer, setEditingPlayer] = useState<{ id: string; name: string } | null>(null);

  const handleAddPlayer = () => {
    const trimmedName = newPlayerName.trim();
    if (trimmedName && state.game.players.length < state.game.maxPlayers) {
      // Check if name already exists
      const nameExists = state.game.players.some((player) => player.name.toLowerCase() === trimmedName.toLowerCase());
      if (!nameExists) {
        dispatch({ type: "ADD_PLAYER", payload: trimmedName });
        setNewPlayerName("");
      }
    }
  };

  const handleRemovePlayer = (playerId: string) => {
    dispatch({ type: "REMOVE_PLAYER", payload: playerId });
  };

  const handleUpdatePlayer = () => {
    if (editingPlayer && editingPlayer.name.trim()) {
      const trimmedName = editingPlayer.name.trim();
      // Check if name already exists (excluding the current player being edited)
      const nameExists = state.game.players.some((player) => player.id !== editingPlayer.id && player.name.toLowerCase() === trimmedName.toLowerCase());
      if (!nameExists) {
        dispatch({ type: "UPDATE_PLAYER", payload: { ...editingPlayer, name: trimmedName } });
        setEditingPlayer(null);
      }
    }
  };

  const handleStartGame = () => {
    if (canStartGame(state.game.players)) {
      dispatch({ type: "START_GAME" });
    }
  };

  const handleToggleDarkMode = () => {
    dispatch({ type: "TOGGLE_DARK_MODE" });
  };

  if (!isHydrated) {
    return (
      <div className="w-full max-w-md">
        <Card className="h-[500px] shadow-lg border-0 overflow-y-auto">
          <CardHeader className="text-center">
            <div className="animate-pulse">
              <div className="h-8 bg-muted rounded w-32 mx-auto mb-2"></div>
              <div className="h-4 bg-muted rounded w-48 mx-auto"></div>
            </div>
          </CardHeader>
          <CardContent className="flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md h-screen">
      <Card className={`h-full shadow-lg border-0 overflow-y-auto ${state.darkMode ? "bg-gray-900/80 backdrop-blur-sm text-white" : "bg-white/80 backdrop-blur-sm"}`}>
        <CardContent className="space-y-6 pt-6">
          {/* Dark Mode Toggle */}
          <div className="flex justify-end">
            <Button variant="outline" size="sm" onClick={handleToggleDarkMode} className={`${state.darkMode ? "border-gray-600 text-gray-300 hover:bg-gray-800" : "border-gray-300 text-gray-700 hover:bg-gray-100"}`}>
              {state.darkMode ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </Button>
          </div>
          {/* Add Player Section */}
          <div className="space-y-3">
            <Label htmlFor="player-name" className={`text-sm font-medium ${state.darkMode ? "text-gray-300" : "text-gray-700"}`}>
              Add Player
            </Label>
            <div className="flex gap-2">
              <Input id="player-name" value={newPlayerName} onChange={(e) => setNewPlayerName(e.target.value)} placeholder="Enter player name" onKeyPress={(e) => e.key === "Enter" && handleAddPlayer()} disabled={state.game.players.length >= state.game.maxPlayers} className="flex-1" />
              <Button onClick={handleAddPlayer} disabled={!newPlayerName.trim() || state.game.players.length >= state.game.maxPlayers || state.game.players.some((player) => player.name.toLowerCase() === newPlayerName.trim().toLowerCase())} className="px-6">
                Add
              </Button>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className={state.darkMode ? "text-gray-400" : "text-muted-foreground"}>
                {state.game.players.length}/{state.game.maxPlayers} players
              </span>
              <Badge
                variant={state.game.players.length >= state.game.minPlayers ? "default" : "secondary"}
                className={`px-4 py-2 text-sm font-medium ${state.game.players.length >= state.game.minPlayers ? "cursor-pointer hover:bg-primary/90" : ""}`}
                onClick={state.game.players.length >= state.game.minPlayers ? handleStartGame : undefined}
              >
                {state.game.players.length >= state.game.minPlayers ? "Start Game" : `${state.game.minPlayers - state.game.players.length} more needed`}
              </Badge>
            </div>
          </div>

          <Separator />

          {/* Players List */}
          <div className="space-y-3">
            <Label className={`text-sm font-medium ${state.darkMode ? "text-gray-300" : "text-gray-700"}`}>Players</Label>
            {state.game.players.length === 0 ? (
              <div className={`text-center py-8 ${state.darkMode ? "text-gray-400" : "text-muted-foreground"}`}>
                <p className="text-sm">No players added yet</p>
              </div>
            ) : (
              <div className="space-y-2">
                {state.game.players.map((player) => (
                  <div key={player.id} className={`flex items-center justify-between p-3 border rounded-lg transition-colors ${state.darkMode ? "bg-gray-800/50 border-gray-600 hover:bg-gray-800" : "bg-gray-50/50 border-gray-200 hover:bg-gray-50"}`}>
                    {editingPlayer?.id === player.id ? (
                      <div className="flex gap-2 flex-1">
                        <Input value={editingPlayer.name} onChange={(e) => setEditingPlayer({ ...editingPlayer, name: e.target.value })} onKeyPress={(e) => e.key === "Enter" && handleUpdatePlayer()} className="flex-1" />
                        <Button size="sm" onClick={handleUpdatePlayer} className="px-3">
                          Save
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => setEditingPlayer(null)} className={`px-3 ${state.darkMode ? "border-gray-600 text-gray-300 hover:bg-gray-800" : ""}`}>
                          Cancel
                        </Button>
                      </div>
                    ) : (
                      <>
                        <div className="flex items-center gap-2 flex-1">
                          <span className={`font-medium ${state.darkMode ? "text-gray-200" : ""}`}>{player.name}</span>
                          {player.isHost && (
                            <Badge variant="default" className="text-xs">
                              Host
                            </Badge>
                          )}
                        </div>
                        <div className="flex gap-1">
                          <Button size="sm" variant="outline" onClick={() => setEditingPlayer({ id: player.id, name: player.name })} className={`px-3 ${state.darkMode ? "border-gray-600 text-gray-300 hover:bg-gray-800" : ""}`}>
                            Edit
                          </Button>
                          <Button size="sm" variant="destructive" onClick={() => handleRemovePlayer(player.id)} className="px-3">
                            Remove
                          </Button>
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
