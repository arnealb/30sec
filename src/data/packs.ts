import type { CardPack, WordCard } from "@/types/game";
import { ALL_CARDS } from "@/data/cards";

// ─── Helper ────────────────────────────────────────────────────────────────

let _nextId = 10000;
function card(words: [string, string, string, string, string]): WordCard {
  return { id: _nextId++, words };
}

// ─── Vlaamse versie ────────────────────────────────────────────────────────

const FLEMISH_CARDS: WordCard[] = [
  card(["frieten", "wafels", "speculaas", "chocolade", "Duvel"]),
  card(["Brugge", "Gent", "Antwerpen", "Kortrijk", "Leuven"]),
  card(["Rode Duivels", "Club Brugge", "Anderlecht", "AA Gent", "Genk"]),
  card(["De Mol", "Familie", "Thuis", "Blind Getrouwd", "Down the Road"]),
  card(["Wout van Aert", "Remco Evenepoel", "Tom Boonen", "Eddy Merckx", "Philippe Gilbert"]),
  card(["jenever", "Rodenbach", "Orval", "Westmalle", "Brugse Zot"]),
  card(["ambetant", "seffens", "content", "proper", "kluchtig"]),
  card(["allez", "schoon", "dikke merci", "goe bezig", "da's goed"]),
  card(["Gentse Feesten", "Pukkelpop", "Rock Werchter", "Sfinks", "Crammerock"]),
  card(["Manneken Pis", "Atomium", "Gravensteen", "Belforten", "Rubens"]),
  card(["stoofvlees", "waterzooi", "vol-au-vent", "bloedworst", "konijn"]),
  card(["kot", "studentenbuurt", "kraantjeswater", "cantus", "resto"]),
  card(["cuberdons", "neuzekes", "pralines", "babeluttes", "speculoos"]),
  card(["Ronde van Vlaanderen", "Gent-Wevelgem", "kasseien", "Koppenberg", "Muur"]),
  card(["trammelant", "afzien", "droogstoppel", "fantastisch", "zalig"]),
  card(["Jeroen Meus", "Gert Verhulst", "James Cooke", "Axel Daeseleire", "Jan Decleir"]),
  card(["chiro", "scouts", "fanfare", "harmonie", "kermis"]),
  card(["Oostende", "De Panne", "Knokke", "Blankenberge", "Zeebrugge"]),
  card(["Gravensteen", "Belfort", "Patershol", "Vrijdagmarkt", "Korenmarkt"]),
  card(["West-Vlaams", "Oost-Vlaams", "Antwerps", "Limburgs", "Brusselees"]),
  card(["dienen", "gaan liggen", "stappen", "boemelen", "op stap"]),
  card(["vlaamse leeuw", "guldensporenslag", "tricolore", "lieveheersbeestje", "vlaanderen"]),
  card(["Nathalie Meskens", "Stany Crets", "Veerle Baetens", "Jan Paternoster", "Ilse De Graef"]),
  card(["diamant", "mode", "haven", "Rubenshuis", "Diamantbuurt"]),
  card(["tramhalte", "Lijn", "velo", "deelfietsen", "Citymover"]),
  card(["Plopsaland", "Bobbejaanland", "Walibi", "Bellewaerde", "Technopolis"]),
  card(["bier", "friet", "mossel", "garnaalkroket", "tomaat crevette"]),
  card(["Dina Tersago", "Jens Dendoncker", "Kat Kerkhofs", "Sven Nys", "Tine Embrechts"]),
  card(["Sporza", "Canvas", "Eén", "VTM", "Play4"]),
  card(["polderland", "Kempen", "Ardennen", "Hageland", "Meetjesland"]),
];

// ─── Kinderversie ──────────────────────────────────────────────────────────

const KIDS_CARDS: WordCard[] = [
  card(["hond", "kat", "vis", "vogel", "konijn"]),
  card(["rood", "blauw", "groen", "geel", "paars"]),
  card(["appel", "banaan", "aardbei", "peer", "druif"]),
  card(["mama", "papa", "opa", "oma", "baby"]),
  card(["bal", "pop", "auto", "blokken", "puzzel"]),
  card(["zon", "maan", "ster", "wolk", "regenboog"]),
  card(["tafel", "stoel", "bed", "kast", "lamp"]),
  card(["brood", "melk", "koek", "snoep", "chips"]),
  card(["trein", "bus", "fiets", "vliegtuig", "boot"]),
  card(["lopen", "springen", "zwemmen", "dansen", "zingen"]),
  card(["groot", "klein", "snel", "langzaam", "zwaar"]),
  card(["blij", "verdrietig", "boos", "bang", "moe"]),
  card(["school", "speeltuin", "zwembad", "park", "bibliotheek"]),
  card(["leeuw", "olifant", "giraf", "aap", "zebra"]),
  card(["pizza", "friet", "soep", "rijst", "spaghetti"]),
  card(["gitaar", "piano", "drums", "fluit", "trompet"]),
  card(["sneeuw", "regen", "wind", "hagel", "bliksem"]),
  card(["konijn", "eend", "kip", "geit", "schaap"]),
  card(["fiets", "step", "skateboard", "scooter", "auto"]),
  card(["lezen", "tekenen", "schilderen", "bouwen", "knutselen"]),
  card(["winter", "zomer", "lente", "herfst", "seizoen"]),
  card(["sint", "piet", "kerst", "paashaas", "kerstman"]),
  card(["ballon", "feest", "taart", "kaars", "cadeau"]),
  card(["kikker", "slak", "vlinder", "lieveheersbeestje", "rups"]),
  card(["vlieger", "zeepbel", "zandbak", "schommel", "glijbaan"]),
  card(["ridder", "prinses", "draak", "kasteel", "tovenaar"]),
  card(["ijsje", "lolly", "waterijs", "softijs", "ijssalon"]),
  card(["toilet", "douche", "tandenborstel", "zeep", "handdoek"]),
  card(["maandag", "dinsdag", "woensdag", "donderdag", "vrijdag"]),
  card(["rood kruis", "dokter", "pleister", "spuit", "thermometer"]),
];

// ─── Moeilijk ──────────────────────────────────────────────────────────────

const HARD_CARDS: WordCard[] = [
  card(["democratie", "inflatie", "rechtvaardigheid", "bewustzijn", "paradox"]),
  card(["ironie", "sarcasme", "empathie", "nostalgie", "melancholie"]),
  card(["architectuur", "renaissance", "barok", "gotiek", "impressionisme"]),
  card(["ecosysteem", "biodiversiteit", "klimaatverandering", "duurzaamheid", "uitstoot"]),
  card(["algoritme", "kunstmatige intelligentie", "blockchain", "cybersecurity", "cloudopslag"]),
  card(["gastronomie", "sommelier", "terroir", "vintage", "degustatie"]),
  card(["choreografie", "improvisatie", "regie", "scenario", "decor"]),
  card(["filosofie", "ethiek", "metafysica", "epistemologie", "dialectiek"]),
  card(["symfonieorkest", "dirigent", "solist", "partituur", "première"]),
  card(["kwantummechanica", "deeltjesversneller", "atoomkern", "neutrino", "fusie"]),
  card(["inflatie", "deflatie", "monetaire unie", "rentetarief", "obligatie"]),
  card(["metabolisme", "fotosynthese", "chromosoom", "DNA", "proteïne"]),
  card(["parallax", "horizon", "meridaan", "equinox", "zonnewind"]),
  card(["nihilisme", "existentialisme", "surrealisme", "dadaïsme", "futurisme"]),
  card(["archeologie", "paleontologie", "antropologie", "etnografie", "numismatiek"]),
  card(["tectonica", "erosie", "sediment", "lithosfeer", "seismologie"]),
  card(["onomatopee", "alliteratie", "metafoor", "personificatie", "hyperbool"]),
  card(["referendum", "parlementarisme", "grondwet", "amnestie", "censuur"]),
  card(["fermentatie", "distillatie", "osmose", "katalysator", "isotoop"]),
  card(["renaissance", "Verlichting", "Romantiek", "Modernisme", "Postmodernisme"]),
  card(["logaritme", "differentiaalrekening", "integraal", "prime getal", "matrix"]),
  card(["labyrint", "palindroom", "anagram", "cryptogram", "rebus"]),
  card(["archipel", "fjord", "atol", "schiereiland", "delta"]),
  card(["monopolie", "oligarchie", "protectionisme", "mercantilisme", "autarkie"]),
  card(["synaps", "cortex", "hippocampus", "serotonine", "dopamine"]),
  card(["oxymoron", "eufemisme", "pleonasme", "tautologie", "litotes"]),
  card(["contrapunt", "harmonie", "dissonantie", "akkoord", "modulatie"]),
  card(["guerrilla", "embargo", "propaganda", "hegemonie", "capitulatie"]),
  card(["proletariaat", "bourgeoisie", "anarchisme", "communisme", "libertarisme"]),
  card(["palindroom", "cryptografie", "steganografie", "cypher", "encryptie"]),
];

// ─── Exports ───────────────────────────────────────────────────────────────

export const BUILT_IN_PACKS: CardPack[] = [
  {
    id: "standaard",
    name: "Standaard",
    emoji: "🎮",
    description: "Algemene Nederlandse woorden voor iedereen",
    cards: ALL_CARDS,
  },
  {
    id: "vlaams",
    name: "Vlaams",
    emoji: "🦁",
    description: "Vlaamse cultuur, dialectwoorden & bekende namen",
    cards: FLEMISH_CARDS,
  },
  {
    id: "kinderen",
    name: "Kinderen",
    emoji: "🧒",
    description: "Makkelijke woorden voor de jongste spelers",
    cards: KIDS_CARDS,
  },
  {
    id: "moeilijk",
    name: "Moeilijk",
    emoji: "🧠",
    description: "Abstracte en complexe woorden voor de échte uitdaging",
    cards: HARD_CARDS,
  },
];

export const CUSTOM_PACKS_KEY = "30sec-custom-packs";

export function loadCustomPacks(): CardPack[] {
  try {
    const stored = localStorage.getItem(CUSTOM_PACKS_KEY);
    if (!stored) return [];
    return JSON.parse(stored) as CardPack[];
  } catch {
    return [];
  }
}

export function saveCustomPacks(packs: CardPack[]): void {
  localStorage.setItem(CUSTOM_PACKS_KEY, JSON.stringify(packs));
}

export function buildDeck(packs: CardPack[]): WordCard[] {
  return packs.flatMap((p) => p.cards);
}
