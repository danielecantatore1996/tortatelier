export const cakeCategories = [
  { id: 'compleanno', label: 'Compleanno', pattern: /compleanno|candeline|numero-\d+|palloncini/i },
  { id: 'crostate', label: 'Crostate', pattern: /crostata/i },
  {
    id: 'cake-design',
    label: 'Cake design',
    pattern: /abito|personaggio|cavallo|videogioco|pokemon|fumetti|supereroi|a-cubo|spiaggia|onde|bicicletta|calcio|ballerina|animali|paesaggio|coniglio|tubetto|sfera-dorata|forma-di-lettera/i,
  },
  { id: 'ricorrenze', label: 'Ricorrenze', pattern: /laurea|congratulazioni|mamma|augurale|nataliz|panettone/i },
  { id: 'frutta-fiori', label: 'Frutta e fiori', pattern: /frutta|frutti|fragol|lampon|fiori|fiore/i },
];

export function getCakeSubcategories(path) {
  const categories = cakeCategories
    .filter(({ pattern }) => pattern.test(path))
    .map(({ id }) => id);
  return categories.length ? categories : ['classiche'];
}
