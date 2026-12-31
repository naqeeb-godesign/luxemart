import { defineProducts } from "./define";

export const WATCHES = defineProducts(
  {
    categoryId: "cat-watches",
    code: "WCH",
    brand: "Calder & Finch",
    variantLabel: "Strap",
    editorial: ["watch-coat", "watch-knit", "watch-drive"],
  },
  [
    { name: "Blanc 38", image: "watch-blanc", price: 245, featured: true, badge: "Bestseller", age: 280, sold: 143, variants: [["Taupe leather", 0, 16], ["Black leather", 0, 11]], description: "A white dial, slim markers and nothing else to argue with. The case is thin enough to vanish under a shirt cuff.", specs: { Case: "38 mm, rose gold tone steel", Movement: "Japanese quartz", Glass: "Sapphire crystal", "Water resistance": "3 ATM" } },
    { name: "Nocturne Slim", image: "watch-nocturne", price: 285, age: 170, sold: 87, stock: 15, description: "A pale dial on a long black strap, drawn with as few lines as possible. Good at dinner and better at the theatre.", specs: { Case: "36 mm, polished steel", Movement: "Swiss quartz", Glass: "Sapphire crystal", Strap: "Black calf leather" } },
    { name: "Soleil Mesh", image: "watch-soleil", price: 265, age: 70, sold: 54, badge: "New", variants: [["Gold mesh", 0, 9], ["Brown leather", -15, 12]], description: "A sun-brushed champagne dial that shifts with the light. Slim, warm and easy to wear all summer.", specs: { Case: "36 mm, gold tone steel", Movement: "Japanese quartz", Glass: "Hardened mineral", "Water resistance": "3 ATM" } },
    { name: "Atelier Skeleton", image: "watch-skeleton", price: 1250, featured: true, badge: "Limited", age: 35, sold: 17, stock: 4, description: "The dial is cut away so you can watch the movement at work. A brushed octagonal case keeps the drama in check.", specs: { Case: "42 mm, brushed steel", Movement: "Self-winding automatic", "Power reserve": "42 hours", Strap: "Black rubber" } },
    { name: "Sovereign Gold", image: "watch-gold", price: 595, featured: true, age: 125, sold: 62, stock: 8, description: "One colour, head to toe. The sunray dial and linked bracelet are finished in the same warm gold tone.", specs: { Case: "40 mm, gold tone steel", Movement: "Swiss quartz", Glass: "Sapphire crystal", Bracelet: "Solid link, butterfly clasp" } },
    { name: "Octavia Rose", image: "watch-rose", price: 720, salePrice: 610, age: 98, sold: 41, stock: 10, description: "A frosted eight-sided bezel around a deep charcoal dial. It looks like jewellery and keeps proper time.", specs: { Case: "37 mm, rose gold tone steel", Movement: "Swiss quartz", Glass: "Sapphire crystal", "Water resistance": "5 ATM" } },
    { name: "Heritage Numeral", image: "watch-heritage", price: 340, age: 310, sold: 95, stock: 19, description: "Applied gold numerals on a dark dial, with a crocodile-embossed strap. Your grandfather would approve.", specs: { Case: "41 mm, gold tone steel", Movement: "Hand-wound mechanical", Glass: "Domed mineral", Strap: "Embossed brown leather" } },
    { name: "Wren Field Watch", image: "watch-velvet", price: 225, salePrice: 185, age: 220, sold: 78, stock: 2, description: "A clean white dial on a chestnut strap that softens within a week. Made for weekends that involve some mud.", specs: { Case: "36 mm, brushed steel", Movement: "Japanese quartz", Glass: "Hardened mineral", "Water resistance": "5 ATM" } },
    { name: "Celestine Chronograph", image: "watch-crystal", price: 680, age: 65, sold: 33, stock: 7, description: "Three sub-dials, silver on silver, inside a bezel of set stones. Bright, precise and completely unapologetic.", specs: { Case: "38 mm, polished steel", Movement: "Swiss quartz chronograph", Bezel: "Set crystals", "Water resistance": "5 ATM" } },
    { name: "Cocoa Pavé Chronograph", image: "watch-cocoa", price: 740, age: 21, sold: 14, badge: "New", stock: 6, description: "A chocolate dial and matching bracelet with a stone-set bezel. Unusual, warm and very hard to take off.", specs: { Case: "39 mm, cocoa plated steel", Movement: "Swiss quartz chronograph", Bezel: "Set crystals", "Water resistance": "5 ATM" } },
  ],
);
