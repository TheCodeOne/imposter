import { GameRoom, Player, WORD_CATEGORIES } from "@/types/game";

export function generateId(): string {
  return Math.random().toString(36).substr(2, 9);
}

export function selectRandomWord(): string {
  const allWords = WORD_CATEGORIES.flatMap((category) => category.words);
  const randomIndex = Math.floor(Math.random() * allWords.length);
  return allWords[randomIndex];
}

export function selectRandomImposter(players: Player[]): Player[] {
  const updatedPlayers = [...players];
  const randomIndex = Math.floor(Math.random() * updatedPlayers.length);
  updatedPlayers[randomIndex] = { ...updatedPlayers[randomIndex], isImposter: true };
  return updatedPlayers;
}

export function createNewGame(): GameRoom {
  return {
    id: generateId(),
    players: [],
    currentWord: "",
    gameState: "setup",
    maxPlayers: 8,
    minPlayers: 3,
    hostId: "",
  };
}

export function canStartGame(players: Player[]): boolean {
  return players.length >= 3;
}

export function startGame(game: GameRoom): GameRoom {
  const word = selectRandomWord();
  const playersWithImposter = selectRandomImposter(game.players);

  return {
    ...game,
    currentWord: word,
    gameState: "word_display",
    players: playersWithImposter,
  };
}
