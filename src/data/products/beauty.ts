import { defineProducts } from "./define";

export const BEAUTY = defineProducts(
  {
    categoryId: "cat-beauty",
    code: "BTY",
    brand: "Fenwood Apothecary",
    editorial: ["serum-pour", "serum-hand", "serum-pampas", "skincare-stone"],
  },
  [
    { name: "Overnight Repair Serum", image: "serum-amber", price: 58, featured: true, badge: "Bestseller", age: 235, sold: 214, variants: [["30 ml", 0, 32], ["50 ml", 24, 18]], description: "A light, oil-rich serum for the hours when skin does its own housekeeping. Three drops are plenty.", specs: { "Skin type": "Dry to normal", Key: "Squalane, bakuchiol", Use: "Evening", Scent: "Unscented" } },
    { name: "Porcelain Brightening Serum", image: "serum-white", noDetail: true, price: 64, age: 26, sold: 49, badge: "New", featured: true, stock: 29, description: "Stabilised vitamin C in a milky, quick-drying base. Wear it under sunscreen each morning.", specs: { "Skin type": "All", Key: "Vitamin C, niacinamide", Size: "30 ml", Use: "Morning" } },
    { name: "Clear Water Hydrating Essence", image: "serum-glass", price: 46, age: 135, sold: 88, stock: 35, description: "Layers of hyaluronic acid in water, and very little else. Press into damp skin before cream.", specs: { "Skin type": "All, including sensitive", Key: "Hyaluronic acid, glycerin", Size: "50 ml", Use: "Morning and evening" } },
    { name: "Stone Cream Moisturiser", image: "cream-stone", price: 52, featured: true, age: 185, sold: 163, variants: [["50 ml", 0, 27], ["100 ml", 28, 14]], description: "A dense, whipped cream that melts on contact and leaves no shine. Good on faces, better on wind-chapped ones.", specs: { "Skin type": "Dry to combination", Key: "Ceramides, shea butter", Use: "Morning and evening", Scent: "Unscented" } },
    { name: "Satin Lipstick in Rosewood", image: "lipstick-nude", price: 28, age: 90, sold: 145, stock: 48, description: "A soft pink-brown that looks like your lips after good news. Satin finish, comfortable for hours.", specs: { Finish: "Satin", Key: "Jojoba oil, vitamin E", Weight: "3.5 g", Scent: "Light vanilla" } },
    { name: "Velvet Hand Cream", image: "hand-cream", price: 22, salePrice: 17, age: 215, sold: 192, stock: 60, description: "Sinks in fast enough to type straight after. Keep one by the sink and one in your coat.", specs: { "Skin type": "All", Key: "Almond oil, allantoin", Size: "75 ml", Scent: "Fig and cedar" } },
    { name: "Artist Brush Collection", image: "brush-set", price: 85, age: 120, sold: 57, stock: 15, description: "Twelve soft synthetic brushes for face, eyes and brows. Weighted handles, no shedding.", specs: { Pieces: "12", Bristles: "Vegan synthetic", Handles: "Lacquered birch", Care: "Wash monthly with mild soap" } },
    { name: "Pure Milk Soap, Set of Four", image: "soap-white", price: 26, age: 165, sold: 121, stock: 44, description: "Dense, creamy bars made with goat's milk and cured for six weeks. Gentle enough for the whole house.", specs: { Weight: "4 x 100 g", Key: "Goat's milk, oat", Scent: "Unscented", Cured: "Six weeks" } },
    { name: "Botanical Soap Trio", image: "soap-botanical", price: 24, age: 78, sold: 96, stock: 0, description: "Clay, rose and charcoal, each poured with dried petals and cut by hand. Slices vary slightly.", specs: { Weight: "3 x 95 g", Key: "Kaolin, rosehip, charcoal", Scent: "Garden herbs", Cut: "By hand" } },
    { name: "Cashmere Body Lotion", image: "body-lotion", price: 34, age: 58, sold: 82, stock: 38, description: "A light lotion with a slow, soft scent of clean laundry and warm skin. The pump works to the last drop.", specs: { "Skin type": "All", Key: "Cocoa butter, aloe", Size: "300 ml", Scent: "Cashmere musk" } },
    { name: "Golden Face Oil", image: "face-oil", price: 48, age: 14, sold: 37, badge: "New", stock: 4, description: "Cold-pressed rosehip and marula in a pretty glass bottle. Warm between your palms, then press in.", specs: { "Skin type": "Dry to normal", Key: "Rosehip, marula", Size: "30 ml", Use: "Evening" } },
  ],
);
