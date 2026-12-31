import type { Product } from "@/types";
import { ACCESSORIES } from "./accessories";
import { BEAUTY } from "./beauty";
import { GIFTS } from "./gifts";
import { JEWELLERY } from "./jewellery";
import { PERFUMES } from "./perfumes";
import { WATCHES } from "./watches";

export const SEED_PRODUCTS: Product[] = [
  ...JEWELLERY,
  ...PERFUMES,
  ...WATCHES,
  ...ACCESSORIES,
  ...BEAUTY,
  ...GIFTS,
];
