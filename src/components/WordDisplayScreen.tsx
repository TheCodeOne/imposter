"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useGame } from "@/contexts/GameContext";
import { useState } from "react";

export function WordDisplayScreen() {
  const { state, dispatch, isHydrated } = useGame();
  const currentPlayer = state.game.players[state.currentPlayerIndex];
  const allPlayersSeen = state.game.players.every((p) => p.hasSeenWord);

  const [isDragging, setIsDragging] = useState(false);
  const [dragStartY, setDragStartY] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [wasSeen, setWasSeen] = useState(false);
  const [wordRevealed, setWordRevealed] = useState(false);
  const [imposterRevealed, setImposterRevealed] = useState(false);

  const handleNextPlayer = () => {
    if (currentPlayer) {
      dispatch({ type: "MARK_PLAYER_SEEN", payload: currentPlayer.id });
    }
    dispatch({ type: "NEXT_PLAYER" });
    setWasSeen(false); // Reset for next player
  };

  const handleResetGame = () => {
    dispatch({ type: "RESET_GAME" });
    setWasSeen(false);
    setWordRevealed(false);
    setImposterRevealed(false);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    setDragStartY(e.touches[0].clientY);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const currentY = e.touches[0].clientY;
    const offset = dragStartY - currentY;
    const newOffset = Math.max(0, Math.min(offset, 120));
    setDragOffset(newOffset);
    if (newOffset > 60) {
      setWasSeen(true);
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
    setDragOffset(0); // Always slide back down
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStartY(e.clientY);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const offset = dragStartY - e.clientY;
    const newOffset = Math.max(0, Math.min(offset, 120));
    setDragOffset(newOffset);
    if (newOffset > 60) {
      setWasSeen(true);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    setDragOffset(0); // Always slide back down
  };

  if (!isHydrated) {
    return (
      <div className="w-full max-w-md h-screen flex items-center justify-center">
        <Card className="h-[400px] w-full shadow-lg border-0 overflow-hidden">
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

  if (!currentPlayer || allPlayersSeen) {
    return (
      <div className="w-full max-w-md h-screen">
        <Card className={`h-[calc(100vh-2rem)] shadow-lg border-0 overflow-y-auto ${state.darkMode ? "bg-gray-900/80 backdrop-blur-sm text-white" : "bg-white/80 backdrop-blur-sm"}`}>
          <CardHeader className="text-center pb-2">
            <CardTitle className={`text-xl font-semibold ${state.darkMode ? "text-gray-200" : "text-gray-700"}`}>Have fun playing!</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-4">
              <p className={`text-sm mb-6 ${state.darkMode ? "text-gray-400" : "text-muted-foreground"}`}>The word was:</p>
              {wordRevealed ? (
                <div className={`rounded-lg p-4 mb-6 ${state.darkMode ? "bg-gray-800" : "bg-gray-100"}`}>
                  <p className={`text-2xl font-bold select-none ${state.darkMode ? "text-gray-200" : "text-gray-700"}`} style={{ userSelect: "none" }}>
                    {state.game.currentWord}
                  </p>
                </div>
              ) : (
                <div className={`rounded-lg p-4 mb-6 ${state.darkMode ? "bg-gray-800" : "bg-gray-100"}`}>
                  <p className={`text-2xl font-bold select-none ${state.darkMode ? "text-gray-500" : "text-gray-400"}`} style={{ userSelect: "none" }}>
                    ••••••••
                  </p>
                </div>
              )}
              <div className="mb-6">
                {!wordRevealed ? (
                  <Button variant="outline" size="sm" onClick={() => setWordRevealed(true)} className={`text-xs ${state.darkMode ? "border-gray-600 text-gray-300 hover:bg-gray-800" : ""}`}>
                    Reveal Word
                  </Button>
                ) : (
                  <Button variant="outline" size="sm" onClick={() => setWordRevealed(false)} className={`text-xs ${state.darkMode ? "border-gray-600 text-gray-300 hover:bg-gray-800" : ""}`}>
                    Hide Word
                  </Button>
                )}
              </div>

              <p className={`text-sm mb-6 ${state.darkMode ? "text-gray-400" : "text-muted-foreground"}`}>The imposter was:</p>
              {imposterRevealed ? (
                <div className={`rounded-lg p-4 mb-6 ${state.darkMode ? "bg-gray-800" : "bg-gray-100"}`}>
                  <p className="text-2xl font-bold text-red-500 select-none" style={{ userSelect: "none" }}>
                    {state.game.players.find((p) => p.isImposter)?.name || "Unknown"}
                  </p>
                </div>
              ) : (
                <div className={`rounded-lg p-4 mb-6 ${state.darkMode ? "bg-gray-800" : "bg-gray-100"}`}>
                  <p className={`text-2xl font-bold select-none ${state.darkMode ? "text-gray-500" : "text-gray-400"}`} style={{ userSelect: "none" }}>
                    ••••••••
                  </p>
                </div>
              )}
              <div className="mb-6">
                {!imposterRevealed ? (
                  <Button variant="outline" size="sm" onClick={() => setImposterRevealed(true)} className={`text-xs ${state.darkMode ? "border-gray-600 text-gray-300 hover:bg-gray-800" : ""}`}>
                    Reveal Imposter
                  </Button>
                ) : (
                  <Button variant="outline" size="sm" onClick={() => setImposterRevealed(false)} className={`text-xs ${state.darkMode ? "border-gray-600 text-gray-300 hover:bg-gray-800" : ""}`}>
                    Hide Imposter
                  </Button>
                )}
              </div>

              <p className={`text-sm ${state.darkMode ? "text-gray-400" : "text-muted-foreground"}`}>All players have seen their information</p>
            </div>
            <Button className="w-full h-12 text-lg font-semibold" onClick={handleResetGame} size="lg">
              New Game
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="relative w-full max-w-md h-screen">
      {/* Main Content */}
      <div className="h-full pb-24 pt-4">
        <Card className={`h-[calc(100vh-8rem)] shadow-lg border-0 overflow-hidden relative ${state.darkMode ? "bg-gray-900/80 backdrop-blur-sm text-white" : "bg-white/80 backdrop-blur-sm"}`}>
          {/* Cover */}
          <div
            className={`absolute inset-0 border-2 rounded-xl shadow-lg flex flex-col items-center justify-center cursor-grab active:cursor-grabbing z-10 ${state.darkMode ? "bg-gray-800 border-gray-600" : "bg-white border-gray-300"}`}
            style={{
              transform: `translateY(-${dragOffset}px)`,
              backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(0,0,0,0.02) 10px, rgba(0,0,0,0.02) 20px)`,
            }}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          >
            {/* Player Name */}
            <div className="text-center mb-8">
              <p className={`text-2xl font-bold mb-2 ${state.darkMode ? "text-gray-200" : "text-gray-800"}`}>{currentPlayer.name}</p>
            </div>

            {/* Drag Emoji */}
            <div className="text-center">
              <div className="text-4xl">👆</div>
            </div>
          </div>

          <CardContent className="space-y-6 flex flex-col h-full">
            {/* Spacer to push content to bottom */}
            <div className="flex-1 mb-8"></div>

            {/* Word or Imposter Display - Now at bottom */}
            <div className="text-center">{currentPlayer.isImposter ? <p className="text-4xl font-bold text-red-500">You are the imposter</p> : <p className="text-4xl font-bold text-green-500">{state.game.currentWord}</p>}</div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Navigation Bar */}
      <div className={`fixed bottom-0 left-0 right-0 backdrop-blur-sm border-t p-4 ${state.darkMode ? "bg-gray-900/90 border-gray-700" : "bg-white/90 border-gray-200"}`}>
        <div className="container mx-auto max-w-md">
          <div className="flex items-center justify-between">
            {/* New Game Button */}
            <div>
              <Button variant="outline" size="sm" onClick={handleResetGame} className="text-xs">
                New Game
              </Button>
            </div>

            {/* Progress */}
            <div className="flex-1 mx-4">
              <div className="flex items-center justify-between mb-2">
                <span className={`text-sm font-medium ${state.darkMode ? "text-gray-300" : "text-gray-700"}`}>Progress</span>
                <Badge variant="outline" className={`text-xs ${state.darkMode ? "border-gray-600 text-gray-300" : ""}`}>
                  {state.game.players.filter((p) => p.hasSeenWord).length}/{state.game.players.length} seen
                </Badge>
              </div>
              <div className="flex gap-1">
                {state.game.players.map((player, index) => (
                  <div
                    key={player.id}
                    className={`flex-1 h-2 rounded-full transition-all duration-300 ${
                      index === state.currentPlayerIndex
                        ? "bg-yellow-500 shadow-sm" // Current player's turn
                        : player.hasSeenWord
                        ? "bg-green-500" // Player has seen their card
                        : "bg-gray-300" // Player hasn't had their turn yet
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Next Button */}
            <div>
              <Button variant="outline" size="sm" onClick={handleNextPlayer} className="text-xs" disabled={!wasSeen}>
                Next
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
