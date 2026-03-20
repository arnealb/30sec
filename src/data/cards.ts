import type { WordCard } from "@/types/game";

const RAW_CARDS: [string, string, string, string, string][] = [
  // Eten & drinken
  ["stroopwafel", "bitterballen", "oliebollen", "poffertjes", "haring"],
  ["pizza", "pasta", "sushi", "hamburger", "friet"],
  ["aardappel", "wortel", "tomaat", "ui", "knoflook"],
  ["appel", "banaan", "aardbei", "druif", "sinaasappel"],
  ["koffie", "thee", "bier", "wijn", "limonade"],
  ["brood", "kaas", "ham", "chocolade", "roomijs"],
  ["taart", "koek", "snoep", "pudding", "wafel"],
  ["soep", "salade", "biefstuk", "zalm", "rijst"],
  ["champagne", "cocktail", "smoothie", "milkshake", "espresso"],
  ["pannenkoek", "wentelteefje", "croissant", "muffin", "donut"],
  ["avocado", "mango", "ananas", "watermeloen", "kiwi"],
  ["noten", "chips", "popcorn", "drop", "kauwgom"],

  // Dieren
  ["hond", "kat", "konijn", "hamster", "goudvis"],
  ["leeuw", "tijger", "olifant", "giraf", "nijlpaard"],
  ["koe", "varken", "paard", "schaap", "kip"],
  ["dolfijn", "haai", "octopus", "schildpad", "zeehond"],
  ["adelaar", "papegaai", "uil", "flamingo", "pelikaan"],
  ["vlinder", "bij", "lieveheersbeestje", "spin", "mier"],
  ["aap", "beer", "wolf", "vos", "hert"],
  ["krokodil", "slang", "kikker", "hagedis", "schildpad"],
  ["pinguin", "ijsbeer", "walrus", "zeearend", "zeehond"],
  ["eend", "zwaan", "reiger", "mus", "merel"],

  // Sport & bewegen
  ["voetbal", "tennis", "zwemmen", "fietsen", "hardlopen"],
  ["skiën", "snowboarden", "klimmen", "surfen", "duiken"],
  ["lezen", "schilderen", "zingen", "dansen", "tekenen"],
  ["yoga", "pilates", "boksen", "worstelen", "judo"],
  ["schaken", "kaarten", "biljarten", "bowlen", "darten"],
  ["marathon", "sprint", "estafette", "triatlon", "wandeling"],

  // Vervoer
  ["auto", "trein", "bus", "fiets", "vliegtuig"],
  ["boot", "helikopter", "motor", "skateboard", "step"],
  ["taxi", "tram", "metro", "scooter", "vrachtwagen"],
  ["raket", "onderzeeër", "gondel", "gondel", "kabelbaan"],

  // Beroepen
  ["arts", "leraar", "politieagent", "brandweerman", "kok"],
  ["piloot", "astronaut", "architect", "musicus", "acteur"],
  ["bakker", "slager", "visser", "boer", "tuinman"],
  ["rechter", "advocaat", "notaris", "detective", "journalist"],
  ["tandarts", "dierenarts", "apotheker", "verpleger", "chirurg"],
  ["fotograaf", "regisseur", "schrijver", "schilder", "beeldhouwer"],

  // Huis & meubels
  ["tafel", "stoel", "bank", "bed", "kast"],
  ["lamp", "klok", "spiegel", "foto", "vaas"],
  ["badkamer", "keuken", "slaapkamer", "woonkamer", "tuin"],
  ["koelkast", "magnetron", "wasmachine", "stofzuiger", "vaatwasser"],

  // Natuur & weer
  ["zon", "maan", "ster", "wolk", "regenboog"],
  ["regen", "sneeuw", "storm", "hagel", "mist"],
  ["berg", "strand", "bos", "woestijn", "rivier"],
  ["vulkaan", "waterval", "klif", "meer", "jungle"],
  ["zomer", "herfst", "winter", "lente", "seizoen"],
  ["aardbeving", "tornado", "tsunami", "blizzard", "droogte"],

  // Kleding
  ["shirt", "broek", "jurk", "jas", "schoen"],
  ["sjaal", "muts", "handschoen", "sokken", "riem"],
  ["pak", "bikini", "pyjama", "zwembroek", "trui"],
  ["hoed", "zonnebril", "paraplu", "laars", "sandaal"],

  // Technologie
  ["telefoon", "computer", "tablet", "camera", "televisie"],
  ["robot", "drone", "printer", "koptelefoon", "luidspreker"],
  ["toetsenbord", "muis", "scherm", "webcam", "usb"],

  // Plaatsen
  ["supermarkt", "ziekenhuis", "school", "bibliotheek", "museum"],
  ["restaurant", "hotel", "bioscoop", "theater", "sportzaal"],
  ["strand", "pretpark", "dierentuin", "festival", "camping"],
  ["kerk", "kasteel", "toren", "brug", "tunnel"],
  ["Amsterdam", "Rotterdam", "Utrecht", "Den Haag", "Eindhoven"],

  // Feest & vermaak
  ["verjaardag", "bruiloft", "feest", "kerst", "sinterklaas"],
  ["vuurwerk", "confetti", "ballon", "slinger", "masker"],
  ["disco", "karaoke", "barbecue", "picknic", "kampvuur"],
  ["cadeau", "verrassing", "kaars", "feesthoed", "toost"],

  // Muziek
  ["piano", "gitaar", "drums", "viool", "fluit"],
  ["trompet", "saxofoon", "harp", "accordeon", "banjo"],
  ["pop", "rock", "jazz", "klassiek", "hiphop"],
  ["concert", "festival", "studio", "playlist", "microfoon"],

  // Film & tv
  ["film", "serie", "documentaire", "cartoon", "musical"],
  ["superheld", "monster", "robot", "alien", "zombie"],
  ["horror", "komedie", "actie", "romantisch", "thriller"],
  ["acteur", "regisseur", "filmset", "oscar", "trailer"],

  // Sprookjes & fantasy
  ["draak", "heks", "tovenaar", "elf", "reus"],
  ["zeemeermin", "eenhoorn", "fee", "gnoom", "kaboutertje"],
  ["ridder", "prinses", "kasteel", "koningin", "magie"],
  ["heks", "bezem", "ketel", "spreuk", "toverdrankje"],

  // Gevoelens
  ["blij", "verdrietig", "boos", "bang", "verrast"],
  ["verliefd", "jaloers", "trots", "beschaamd", "opgewonden"],
  ["rustig", "gestrest", "moe", "energiek", "nerveus"],

  // Lichaam
  ["oog", "neus", "mond", "oor", "wang"],
  ["hand", "voet", "arm", "been", "schouder"],
  ["haar", "tand", "tong", "knie", "elleboog"],

  // Nederlandse cultuur
  ["windmolen", "tulp", "klompen", "kaas", "Delft"],
  ["Koningsdag", "Elfstedentocht", "stroopwafel", "Sinterklaas", "Keukenhof"],
  ["polder", "dijken", "fietspad", "kroket", "gezelligheid"],

  // Ruimte & wetenschap
  ["planeet", "sterren", "melkweg", "satelliet", "komeet"],
  ["raket", "telescoop", "astronaut", "maanlanding", "buitenruimte"],
  ["microscoop", "laboratorium", "experiment", "ontdekking", "wetenschap"],

  // Sport spelen
  ["voetbalveld", "schaatsbaan", "zwembad", "tennisbaan", "atletiekbaan"],
  ["goud", "zilver", "brons", "olympisch", "kampioen"],
  ["scheidsrechter", "training", "penalty", "goal", "tribune"],

  // Avontuur
  ["schat", "kaart", "kompas", "piraat", "eiland"],
  ["jungle", "ontdekkingsreiziger", "expeditie", "bergklimmer", "avonturier"],
  ["geheim", "mysterie", "raadsel", "aanwijzing", "oplossing"],

  // Kleuren & beschrijvingen
  ["rood", "blauw", "groen", "geel", "paars"],
  ["groot", "klein", "snel", "langzaam", "zwaar"],
  ["warm", "koud", "zacht", "hard", "scherp"],
  ["rond", "vierkant", "driehoekig", "recht", "krom"],

  // Tijden
  ["ochtend", "middag", "avond", "nacht", "zonsopgang"],
  ["gisteren", "vandaag", "morgen", "overmorgen", "eergisteren"],
  ["seconde", "minuut", "uur", "dag", "week"],

  // Vakantie
  ["vliegen", "inpakken", "hotel", "zonnebrand", "souvenirs"],
  ["paspoort", "koffer", "reiskoffer", "luchthaven", "vertrek"],
  ["snorkelen", "parasailing", "wadlopen", "rondvaart", "stadswandeling"],

  // Feestdagen
  ["halloween", "pasen", "pinksteren", "hemelvaart", "carnaval"],
  ["oud-en-nieuw", "kerstavond", "driekoningen", "valentijnsdag", "moederdag"],

  // Speelgoed & spellen
  ["legoblokje", "barbie", "yo-yo", "frisbee", "tol"],
  ["monopoly", "scrabble", "jenga", "twister", "uno"],
  ["voetbaltafel", "raceauto", "puzzel", "bordspel", "kaartspel"],

  // Groente & fruit extra
  ["broccoli", "bloemkool", "asperge", "courgette", "aubergine"],
  ["citroen", "limoen", "grapefruit", "peer", "perzik"],

  // Zee & water
  ["golf", "getij", "rif", "anker", "vuurtoren"],
  ["zeiler", "visser", "duiker", "surfer", "roeier"],

  // Grappige combinaties
  ["snor", "baard", "pruik", "tatoeage", "piercing"],
  ["clown", "goochelaar", "acrobaat", "vuurspuwer", "jongleur"],
  ["karaoke", "limbo", "stoelendans", "blindedoemdoem", "estafette"],
];

export const ALL_CARDS: WordCard[] = RAW_CARDS.map((words, index) => ({
  id: index + 1,
  words,
}));

export function shuffleDeck(cards: WordCard[]): WordCard[] {
  const copy = [...cards];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
