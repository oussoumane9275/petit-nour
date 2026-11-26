// Un autocollant se débloque toutes les 2 étoiles.
export const STARS_PER_STICKER = 2;
export const STICKERS = [
  ["lion", "Alifou le lion"], ["bird", "Piou l'oiseau"], ["cat", "Minou le chat"], ["bear", "L'ours"],
  ["apple", "La pomme"], ["elephant", "L'éléphant"], ["giraffe", "La girafe"], ["ball", "Le ballon"],
  ["panda", "Le panda"], ["banana", "La banane"], ["camel", "Le chameau"], ["dolphin", "Le dauphin"],
  ["car", "La voiture"], ["flower", "La fleur"], ["penguin", "Le pingouin"], ["train", "Le train"],
  ["sheep", "Le mouton"], ["turtle", "La tortue"], ["plane", "L'avion"], ["cow", "La vache"],
  ["tree", "L'arbre"], ["dino", "Le dinosaure"], ["gift", "Le cadeau"], ["moon", "La lune"],
  ["star", "L'étoile"], ["mosque", "La mosquée"], ["kaaba", "La Kaaba"],
].map(([art, label]) => ({ art, label }));
