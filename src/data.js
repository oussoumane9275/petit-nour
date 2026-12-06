// Chaque lettre : nom prononcé, mot exemple (avec voyelles), image (emoji) et sens en français pour le parent.
// Les fichiers audio facultatifs se déposent dans public/audio/lettres/<id>.mp3 et public/audio/mots/<id>.mp3 ;
// sans fichier, la voix du téléphone lit le texte.
export const LETTERS = [
  { id: "alif", letter: "أ", name: "أَلِف", word: "أَسَد", emoji: "🦁", art: "lion", fr: "lion" },
  { id: "ba", letter: "ب", name: "بَاء", word: "بَطَّة", emoji: "🦆", art: "duck", fr: "canard" },
  { id: "ta", letter: "ت", name: "تَاء", word: "تُفَّاحَة", emoji: "🍎", art: "apple", fr: "pomme" },
  { id: "tha", letter: "ث", name: "ثَاء", word: "ثَعْلَب", emoji: "🦊", art: "fox", fr: "renard" },
  { id: "jim", letter: "ج", name: "جِيم", word: "جَمَل", emoji: "🐪", art: "camel", fr: "chameau" },
  { id: "ha", letter: "ح", name: "حَاء", word: "حِصَان", emoji: "🐴", art: "horse", fr: "cheval" },
  { id: "kha", letter: "خ", name: "خَاء", word: "خَرُوف", emoji: "🐑", art: "sheep", fr: "mouton" },
  { id: "dal", letter: "د", name: "دَال", word: "دُبّ", emoji: "🐻", art: "bear", fr: "ours" },
  { id: "dhal", letter: "ذ", name: "ذَال", word: "ذُرَة", emoji: "🌽", art: "corn", fr: "maïs" },
  { id: "ra", letter: "ر", name: "رَاء", word: "رَغِيف", emoji: "🍞", art: "bread", fr: "pain" },
  { id: "zay", letter: "ز", name: "زَاي", word: "زَرَافَة", emoji: "🦒", art: "giraffe", fr: "girafe" },
  { id: "sin", letter: "س", name: "سِين", word: "سَمَكَة", emoji: "🐟", art: "fish", fr: "poisson" },
  { id: "shin", letter: "ش", name: "شِين", word: "شَمْس", emoji: "☀️", art: "sun", fr: "soleil" },
  { id: "sad", letter: "ص", name: "صَاد", word: "صَقْر", emoji: "🦅", art: "falcon", fr: "faucon" },
  { id: "dad", letter: "ض", name: "ضَاد", word: "ضِفْدَع", emoji: "🐸", art: "frog", fr: "grenouille" },
  { id: "ta2", letter: "ط", name: "طَاء", word: "طَائِرَة", emoji: "✈️", art: "plane", fr: "avion" },
  { id: "dha", letter: "ظ", name: "ظَاء", word: "ظَرْف", emoji: "✉️", art: "envelope", fr: "enveloppe" },
  { id: "ayn", letter: "ع", name: "عَيْن", word: "عُصْفُور", emoji: "🐦", art: "bird", fr: "oiseau" },
  { id: "ghayn", letter: "غ", name: "غَيْن", word: "غَيْمَة", emoji: "☁️", art: "cloud", fr: "nuage" },
  { id: "fa", letter: "ف", name: "فَاء", word: "فِيل", emoji: "🐘", art: "elephant", fr: "éléphant" },
  { id: "qaf", letter: "ق", name: "قَاف", word: "قِطَّة", emoji: "🐱", art: "cat", fr: "chat" },
  { id: "kaf", letter: "ك", name: "كَاف", word: "كَلْب", emoji: "🐶", art: "dog", fr: "chien" },
  { id: "lam", letter: "ل", name: "لَام", word: "لَيْمُون", emoji: "🍋", art: "lemon", fr: "citron" },
  { id: "mim", letter: "م", name: "مِيم", word: "مَوْز", emoji: "🍌", art: "banana", fr: "banane" },
  { id: "nun", letter: "ن", name: "نُون", word: "نَحْلَة", emoji: "🐝", art: "bee", fr: "abeille" },
  { id: "ha2", letter: "ه", name: "هَاء", word: "هِلَال", emoji: "🌙", art: "moon", fr: "croissant de lune" },
  { id: "waw", letter: "و", name: "وَاو", word: "وَرْدَة", emoji: "🌹", art: "flower-pink", fr: "rose" },
  { id: "ya", letter: "ي", name: "يَاء", word: "يَد", emoji: "✋", art: "hand-right", fr: "main" },
];

export const INVOCATIONS = [
  { id: "bismillah", ar: "بِسْمِ اللَّه", emoji: "🍽️", art: "apple", fr: "Avant de manger", say: "بِسْمِ اللَّه" },
  { id: "alhamdulillah", ar: "الحَمْدُ لِلَّه", emoji: "😊", art: "heart", fr: "Merci Allah", say: "الحَمْدُ لِلَّه", audio: "audio/alhamdulillah.ogg" },
  { id: "subhanallah", ar: "سُبْحَانَ الله", emoji: "🌟", art: "star-smile", fr: "Allah est parfait", say: "سُبْحَانَ الله", audio: "audio/subhanallah.ogg" },
  { id: "allahu-akbar", ar: "اللهُ أَكْبَر", emoji: "🕌", art: "mosque", fr: "Allah est le plus grand", say: "اللهُ أَكْبَر", audio: "audio/allahu-akbar.ogg" },
  { id: "salam", ar: "السَّلَامُ عَلَيْكُم", emoji: "👋", art: "boy-wave", fr: "Dire bonjour", say: "السَّلَامُ عَلَيْكُم" },
];

export const PALETTE = [
  { bg: "#FFE3DA", fg: "#E2553A" },
  { bg: "#D6F3EE", fg: "#1E9C87" },
  { bg: "#FFF0C2", fg: "#C99100" },
  { bg: "#DCEBFF", fg: "#2F7BE0" },
  { bg: "#E9E0FA", fg: "#7449C9" },
];
