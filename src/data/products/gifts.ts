import { defineProducts } from "./define";

export const GIFTS = defineProducts(
  {
    categoryId: "cat-gifts",
    code: "GFT",
    brand: "Hearth & Hollow",
    variantLabel: "Option",
    editorial: ["home-candle", "home-vases", "home-drape", "gift-light"],
  },
  [
    { name: "Amber Glass Candle", image: "candle-amber", price: 42, featured: true, badge: "Bestseller", age: 225, sold: 207, variants: [["Fig & Cedar", 0, 26], ["Tobacco & Honey", 0, 19]], description: "Coconut and rapeseed wax in heavy amber glass. Burns evenly for about fifty hours, then becomes a very good pencil pot.", specs: { "Burn time": "50 hours", Weight: "220 g", Wax: "Coconut and rapeseed", Wick: "Cotton" } },
    { name: "Frosted Glow Candle", image: "candle-glow", price: 32, age: 100, sold: 116, stock: 33, description: "Frosted glass that turns the whole flame gold. Lightly scented, so it is welcome at the table.", specs: { "Burn time": "35 hours", Weight: "170 g", Wax: "Soy", Scent: "Beeswax and pear" } },
    { name: "Travertine Reed Diffuser", image: "reed-diffuser", price: 55, featured: true, age: 48, sold: 74, stock: 20, description: "Smoked glass, a turned wooden collar and eight natural reeds. Scents a hallway for around three months.", specs: { Size: "200 ml", Lasts: "Around 12 weeks", Scent: "Sandalwood and sage", Reeds: "8, natural rattan" } },
    { name: "Halo Ceramic Vase", image: "vase-ring", price: 64, age: 140, sold: 89, stock: 17, description: "A sculptural ring in unglazed, sand-coloured ceramic. It hardly needs flowers, though one stem is perfect.", specs: { Material: "Matt ceramic", Height: "24 cm", Use: "Dried stems", Colour: "Sand" } },
    { name: "Studio Vessel Trio", image: "vase-trio", price: 148, salePrice: 125, age: 72, sold: 35, stock: 6, description: "Three hand-built vessels, each a slightly different shape. Group them on a shelf and stop there.", specs: { Material: "Textured stoneware", Heights: "18, 20 and 24 cm", Finish: "Unglazed", Made: "By hand" } },
    { name: "Highland Wool Throw", image: "throw", price: 135, featured: true, age: 38, sold: 52, variants: [["Oatmeal", 0, 14], ["Rust", 0, 8], ["Umber", 0, 3]], description: "Thick, soft wool with a hand-knotted fringe. Big enough for two people who like each other.", specs: { Material: "Pure new wool", Size: "140 x 185 cm", Edge: "Knotted fringe", Care: "Dry clean" } },
    { name: "Racing Green Notebook", image: "notebook-green", price: 36, age: 195, sold: 128, stock: 42, description: "Cream pages that take fountain pen without bleeding, bound in deep green leather. Lies flat from the first page.", specs: { Cover: "Bonded leather", Pages: "192, plain", Paper: "100 gsm ivory", Size: "A5" } },
    { name: "Wrap-Tie Leather Journal", image: "journal-wrap", price: 58, age: 158, sold: 69, stock: 18, description: "Oxblood leather that ties closed with a long cord. Refillable, so it can go on for years.", specs: { Cover: "Full-grain leather", Pages: "240, refillable", Paper: "Handmade cotton", Size: "15 x 20 cm" } },
    { name: "Heirloom Jewellery Box", image: "jewellery-box", price: 165, age: 112, sold: 43, stock: 10, featured: true, description: "Quilted chestnut leather, two drawers and a proper lock. Everything has a place, including the odd earring.", specs: { Material: "Leather over wood", Size: "26 x 19 x 18 cm", Lining: "Velvet", Closure: "Lock and key" } },
    { name: "Morning Mug Pair", image: "mug-pair", price: 38, age: 20, sold: 61, badge: "New", stock: 25, description: "Two ivory stoneware mugs, one tall and one short. Nobody has to share.", specs: { Material: "Glazed stoneware", Capacity: "350 ml and 250 ml", Care: "Dishwasher safe", Pieces: "2" } },
    { name: "Walnut Keepsake Box", image: "walnut-box", price: 92, age: 175, sold: 47, stock: 13, description: "Solid walnut with dovetailed corners and a lift-off lid. For watches, letters and things without a name.", specs: { Material: "Solid walnut", Size: "24 x 15 x 10 cm", Finish: "Natural oil", Joinery: "Dovetail" } },
    { name: "Moonstone Speckled Cup", image: "stone-cup", price: 24, age: 6, sold: 12, badge: "Limited", draft: true, stock: 12, description: "A low, speckled cup with a round handle that fits one finger exactly. Thrown in small batches.", specs: { Material: "Speckled stoneware", Capacity: "220 ml", Care: "Hand wash", Made: "Small batch" } },
  ],
);
