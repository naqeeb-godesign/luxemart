import type { Category } from "@/types";

const editorial = (name: string) => `/images/editorial/${name}.jpg`;

export const SEED_CATEGORIES: Category[] = [
  { id: "cat-jewellery", name: "Jewellery", slug: "jewellery", description: "Rings, pearls and polished gold, chosen to be worn daily and kept for good.", image: editorial("jewellery-ear"), status: "active" },
  { id: "cat-perfumes", name: "Perfumes", slug: "perfumes", description: "Full-size eau de parfum, from bright citrus to slow amber and wood.", image: "/images/products/perfume-silk.jpg", status: "active" },
  { id: "cat-watches", name: "Watches", slug: "watches", description: "Considered dials and honest materials, for the wrist you check all day.", image: editorial("watch-coat"), status: "active" },
  { id: "cat-accessories", name: "Fashion Accessories", slug: "fashion-accessories", description: "Leather goods, eyewear and finishing touches that improve with use.", image: editorial("bag-model"), status: "active" },
  { id: "cat-beauty", name: "Beauty & Personal Care", slug: "beauty-personal-care", description: "Serums, creams and soaps for a calm, unhurried routine.", image: editorial("serum-pour"), status: "active" },
  { id: "cat-gifts", name: "Gifts & Home", slug: "gifts-home", description: "Candlelight, stoneware and small luxuries for the people you like most.", image: editorial("home-candle"), status: "active" },
];
