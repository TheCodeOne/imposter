export interface Player {
  id: string;
  name: string;
  isImposter: boolean;
  hasSeenWord: boolean;
  isHost: boolean;
}

export interface GameRoom {
  id: string;
  players: Player[];
  currentWord: string;
  gameState: "setup" | "word_display";
  maxPlayers: number;
  minPlayers: number;
  hostId: string;
}

export interface WordCategory {
  name: string;
  words: string[];
}

export const WORD_CATEGORIES: WordCategory[] = [
  {
    name: "Gegenstände",
    words: ["Laptop", "Regenschirm", "Mikrofon", "Kamera", "Tastatur", "Kopfhörer", "Uhr", "Rucksack", "Korkenzieher", "Schraubenzieher", "Luftballon", "Zauberwürfel", "Karaoke-Mikrofon", "Hula-Hoop", "Jo-Jo", "Fidget-Spinner"],
  },
  {
    name: "Orte",
    words: ["Strand", "Bibliothek", "Restaurant", "Flughafen", "Museum", "Park", "Krankenhaus", "Schule", "Eisbahn", "Bowlingbahn", "Kletterhalle", "Escape-Room", "Karaoke-Bar", "Minigolf", "Trampolinhalle", "Laser-Tag"],
  },
  {
    name: "Essen",
    words: ["Pizza", "Sushi", "Schokolade", "Popcorn", "Hamburger", "Eiscreme", "Pasta", "Salat", "Currywurst", "Döner", "Brezel", "Sauerkraut", "Schnitzel", "Käsespätzle", "Maultaschen", "Kartoffelpuffer"],
  },
  {
    name: "Aktivitäten",
    words: ["Schwimmen", "Kochen", "Tanzen", "Lesen", "Malen", "Singen", "Laufen", "Schlafen", "Jonglieren", "Einradfahren", "Trampolinspringen", "Kartenspielen", "Puzzeln", "Origami", "Beatboxen", "Hula-Hoop"],
  },
  {
    name: "Berufe",
    words: ["Feuerwehrmann", "Polizist", "Arzt", "Lehrer", "Koch", "Künstler", "Musiker", "Ingenieur", "Clown", "Zauberer", "Detektiv", "Pirat", "Astronaut", "Ritter", "Ninja", "Superheld"],
  },
  {
    name: "Fantasiewesen",
    words: ["Einhorn", "Drache", "Fee", "Zauberer", "Riese", "Zwerg", "Troll", "Kobold", "Phönix", "Pegasus", "Zentaur", "Sirene", "Vampir", "Werwolf", "Zombie", "Geist"],
  },
  {
    name: "Technologie",
    words: ["Smartphone", "Tablet", "Computer", "Fernseher", "Kühlschrank", "Waschmaschine", "Mikrowelle", "Toaster", "Roboter", "Drohne", "VR-Brille", "Smartwatch", "Lautsprecher", "Beamer", "Scanner", "Drucker"],
  },
  {
    name: "Sport",
    words: ["Fußball", "Basketball", "Tennis", "Volleyball", "Handball", "Tischtennis", "Badminton", "Golf", "Skifahren", "Snowboarden", "Surfen", "Klettern", "Boxen", "Karate", "Judo", "Yoga"],
  },
];
