import { defineProducts } from "./define";

const BELT = (stock: number[]): [string, number, number][] =>
  ["32 in", "34 in", "36 in", "38 in"].map((size, i) => [size, 0, stock[i]]);

export const ACCESSORIES = defineProducts(
  {
    categoryId: "cat-accessories",
    code: "ACC",
    brand: "Thorne & Vale",
    editorial: ["leather", "bag-model", "belt-model"],
  },
  [
    { name: "Ashby Satchel", image: "bag-satchel", price: 385, featured: true, age: 85, sold: 47, stock: 12, description: "A structured satchel in heather-grey grained leather. Two working buckles, one internal pocket and room for a tablet.", specs: { Material: "Full-grain cow leather", Dimensions: "30 x 23 x 11 cm", Lining: "Cotton twill", Strap: "Detachable, adjustable" } },
    { name: "Farrow Tote", image: "bag-tote", price: 295, featured: true, badge: "Bestseller", age: 270, sold: 126, stock: 21, description: "Waxed leather that marks, softens and gets better. Big enough for a laptop, a jumper and whatever the day brings.", specs: { Material: "Waxed full-grain leather", Dimensions: "36 x 38 x 12 cm", Lining: "Unlined", Handles: "Riveted, 26 cm drop" } },
    { name: "Beaumont Handbag", image: "bag-handbag", price: 465, age: 145, sold: 39, stock: 9, description: "Polished chestnut leather with rolled handles and buckled straps. Holds its shape on the desk and at the opera.", specs: { Material: "Polished calf leather", Dimensions: "33 x 25 x 14 cm", Lining: "Suede", Strap: "Detachable" } },
    { name: "Odette Quilted Bag", image: "bag-blush", price: 340, salePrice: 289, age: 105, sold: 56, stock: 13, description: "Quilted blush leather and a drop-shaped clasp. It carries the essentials and most of the attention.", specs: { Material: "Quilted lambskin", Dimensions: "24 x 19 x 11 cm", Hardware: "Pale gold tone", Strap: "Detachable" } },
    { name: "Peacock Envelope Bag", image: "bag-teal", price: 355, age: 28, sold: 18, badge: "New", stock: 8, description: "Deep teal leather with a push-lock front. The colour does the work, so the shape stays simple.", specs: { Material: "Grained calf leather", Dimensions: "29 x 20 x 8 cm", Closure: "Push lock", Lining: "Microsuede" } },
    { name: "Traveller Messenger", image: "bag-messenger", price: 325, age: 200, sold: 68, stock: 5, description: "Distressed leather, padded shoulder strap and pockets where you would want them. Built for trains and long walks.", specs: { Material: "Distressed buffalo leather", Dimensions: "38 x 28 x 12 cm", Laptop: "Up to 14 inch", Closure: "Magnetic buckles" } },
    { name: "Browline Sunglasses", image: "sunglasses-club", price: 145, age: 155, sold: 91, stock: 24, description: "A strong browline and graduated grey lenses. Flattering on almost everyone, which is rarer than it sounds.", specs: { Frame: "Acetate and steel", Lens: "Graduated grey, UV400", "Lens width": "51 mm", Includes: "Hard case and cloth" } },
    { name: "Blush Cat-Eye Sunglasses", image: "sunglasses-blush", price: 158, age: 32, sold: 36, badge: "New", featured: true, stock: 16, description: "Milky blush acetate with fine gold arms. A softer cat-eye for people who avoid cat-eyes.", specs: { Frame: "Acetate and gold tone steel", Lens: "Graduated brown, UV400", "Lens width": "55 mm", Includes: "Hard case and cloth" } },
    { name: "Saddle-Stitched Card Holder", image: "card-holder", price: 68, age: 180, sold: 137, stock: 40, description: "One folded piece of tan leather, stitched by hand. Six cards, a few notes and no bulk.", specs: { Material: "Vegetable-tanned leather", Dimensions: "10 x 7 cm", Capacity: "6 cards", Stitching: "Hand-sewn linen thread" } },
    { name: "Bexley Bifold Wallet", image: "wallet", price: 95, salePrice: 78, age: 250, sold: 118, stock: 27, description: "A slim bifold in burnished brown. Eight card slots and a full-length note pocket.", specs: { Material: "Burnished calf leather", Dimensions: "11 x 9 cm", Capacity: "8 cards and notes", Security: "RFID lining" } },
    { name: "Hand-Braided Belt", image: "belt-braided", price: 110, age: 115, sold: 63, variants: BELT([7, 10, 8, 3]), description: "Woven from narrow strips of leather, so it fastens exactly where you need it.", specs: { Material: "Braided calf leather", Width: "32 mm", Buckle: "Brushed steel", Colour: "Dark chestnut" } },
    { name: "Foundry Leather Belt", image: "belt-classic", price: 89, age: 290, sold: 104, variants: BELT([12, 14, 9, 11]), description: "Thick bridle leather with a solid roller buckle. Buy one and stop thinking about belts.", specs: { Material: "Bridle leather, 4 mm", Width: "38 mm", Buckle: "Solid steel roller", Colour: "Aged brown" } },
    { name: "Chauffeur Leather Gloves", image: "gloves", price: 125, age: 45, sold: 42, variants: [["S", 0, 6], ["M", 0, 9], ["L", 0, 1]], description: "Close-fitting black leather with decorative stitching across the back. Lined with silk for cold mornings.", specs: { Material: "Hairsheep nappa leather", Lining: "Silk", Cuff: "Short, elasticated", Colour: "Black" } },
    { name: "Aldous Wool Fedora", image: "fedora", price: 135, age: 68, sold: 31, variants: [["57 cm", 0, 7], ["59 cm", 0, 5]], description: "Pale dove felt with a wide, flat brim. It keeps its line, even after a commute.", specs: { Material: "Wool felt", Brim: "8.5 cm", Band: "Tonal grosgrain", Colour: "Dove" } },
  ],
);
