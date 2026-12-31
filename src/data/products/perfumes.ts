import { defineProducts } from "./define";

const SIZES = (fifty: number, hundred: number, uplift = 45): [string, number, number][] => [
  ["50 ml", 0, fifty],
  ["100 ml", uplift, hundred],
];

export const PERFUMES = defineProducts(
  {
    categoryId: "cat-perfumes",
    code: "PRF",
    brand: "Maison Verrin",
    editorial: ["silk-gold", "perfume-glass", "silk-bronze", "perfume-hand"],
  },
  [
    { name: "Ashes of Amber", image: "perfume-golden", price: 128, featured: true, badge: "Bestseller", age: 260, sold: 186, variants: SIZES(24, 18), description: "Warm resin, orange blossom and a trace of smoke. It opens brightly, then settles close to the skin for hours.", specs: { Concentration: "Eau de parfum", "Top notes": "Bergamot, orange blossom", "Heart notes": "Labdanum, iris", "Base notes": "Amber, cedar, soft smoke" } },
    { name: "Soie Dorée", image: "perfume-silk", price: 145, featured: true, badge: "Limited", age: 40, sold: 71, variants: SIZES(12, 7, 50), description: "Vanilla without the sugar, wrapped in sandalwood and warm milk. The scent of silk that has been in the sun.", specs: { Concentration: "Eau de parfum", "Top notes": "Pear, pink pepper", "Heart notes": "Jasmine, warm milk", "Base notes": "Sandalwood, vanilla absolute" } },
    { name: "Citrine No. 4", image: "perfume-citrine", price: 98, age: 320, sold: 154, variants: SIZES(30, 21, 35), description: "Sharp lemon peel over vetiver, clean and slightly bitter. A morning scent that lasts past lunch.", specs: { Concentration: "Eau de parfum", "Top notes": "Lemon peel, petitgrain", "Heart notes": "Neroli, ginger", "Base notes": "Vetiver, white musk" } },
    { name: "Midnight Prism", image: "perfume-azure", price: 134, salePrice: 109, age: 150, sold: 83, variants: SIZES(16, 4), description: "Cool violet leaf and black tea on a base of dark woods. Made for late evenings and good coats.", specs: { Concentration: "Eau de parfum", "Top notes": "Violet leaf, juniper", "Heart notes": "Black tea, orris", "Base notes": "Ebony wood, patchouli" } },
    { name: "Rain on Terracotta", image: "perfume-rain", price: 118, featured: true, badge: "New", age: 9, sold: 34, variants: SIZES(28, 19), description: "The moment warm earth meets the first drops of rain. Mineral, green and a little sweet.", specs: { Concentration: "Eau de parfum", "Top notes": "Petrichor accord, fig leaf", "Heart notes": "Clay, geranium", "Base notes": "Oakmoss, tonka" } },
    { name: "Marble Garden", image: "perfume-marble", price: 112, age: 175, sold: 92, variants: SIZES(15, 11, 40), description: "Crushed stems, white tea and cool stone. Quiet enough for the office, distinctive enough to be asked about.", specs: { Concentration: "Eau de parfum", "Top notes": "Green stems, mandarin", "Heart notes": "White tea, lily of the valley", "Base notes": "Mineral musk, birch" } },
    { name: "Petal & Ribbon", image: "perfume-bloom", price: 105, age: 88, sold: 77, variants: SIZES(19, 0, 40), description: "A soft bouquet of peony and freesia, kept fresh by a little pear. Pretty, and not at all shy about it.", specs: { Concentration: "Eau de parfum", "Top notes": "Pear, freesia", "Heart notes": "Peony, rose water", "Base notes": "Cashmere musk" } },
    { name: "Salt & Driftwood", image: "perfume-stone", price: 122, age: 16, sold: 28, badge: "New", variants: SIZES(20, 14), description: "Sea air, pale woods and warm skin. Like a long walk on an empty beach in October.", specs: { Concentration: "Eau de parfum", "Top notes": "Sea salt, grapefruit", "Heart notes": "Driftwood, sage", "Base notes": "Ambergris accord, cedar" } },
    { name: "The Quiet Hour", image: "perfume-sphere", price: 138, featured: true, age: 55, sold: 61, variants: SIZES(17, 12, 48), description: "Chamomile, honey and pale woods for the part of the evening that belongs to you. Finished with a ceramic-white sphere cap.", specs: { Concentration: "Eau de parfum", "Top notes": "Chamomile, bergamot", "Heart notes": "Honey, osmanthus", "Base notes": "Blond woods, benzoin" } },
    { name: "Linen & Honey", image: "perfume-linen", price: 116, salePrice: 95, age: 205, sold: 98, variants: SIZES(22, 16, 40), description: "Beeswax, clean cotton and golden light. Comforting from the first spray.", specs: { Concentration: "Eau de parfum", "Top notes": "Aldehydes, orange", "Heart notes": "Beeswax, mimosa", "Base notes": "Tonka, white amber" } },
    { name: "Clear Intent", image: "perfume-crystal", price: 92, age: 240, sold: 109, variants: SIZES(33, 25, 35), description: "A spare, modern musk with a flash of cardamom. It smells like you, on a very good day.", specs: { Concentration: "Eau de parfum", "Top notes": "Cardamom, aldehydes", "Heart notes": "Iris, clean musk", "Base notes": "Ambroxan, cedar" } },
  ],
);
