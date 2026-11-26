export const cakeCategories = [
  { id: 'compleanno', label: 'Compleanno', pattern: /compleanno|candeline|numero-\d+|palloncini|confetti/i },
  { id: 'crostate', label: 'Crostate', pattern: /crostata/i },
  {
    id: 'cake-design',
    label: 'Cake design',
    pattern: /abito|personaggio|cavallo|videogioco|pokemon|harry-potter|fumetti|supereroi|a-cubo|spiaggia|onde|bicicletta|calcio|ballerina|animali|paesaggio|coniglio|tubetto|sfera-dorata|forma-di-lettera|arcobaleno|decorazioni-colorate|dettagli-dorati|campana-di-vetro|riccioli-di-cioccolato|a-tre-piani/i,
  },
  { id: 'ricorrenze', label: 'Ricorrenze', pattern: /laurea|congratulazioni|mamma|augurale|nataliz|panettone|fiocchi|scritta|a-cuore/i },
  { id: 'frutta-fiori', label: 'Frutta e fiori', pattern: /frutta|frutti|fragol|lampon|fior/i },
];

export function getCakeSubcategories(path) {
  const categories = cakeCategories
    .filter(({ pattern }) => pattern.test(path))
    .map(({ id }) => id);
  return categories.length ? categories : ['cake-design'];
}
