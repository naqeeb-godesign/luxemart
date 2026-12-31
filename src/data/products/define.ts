import type { Product, ProductBadge, ProductVariant } from "@/types";

/** Compact authoring format, expanded into full product records. */
export interface ProductDraft {
  name: string;
  /** File name in /public/images/products. */
  image: string;
  price: number;
  salePrice?: number;
  description: string;
  specs: Record<string, string>;
  stock?: number;
  /** [name, price adjustment, stock] */
  variants?: [string, number, number][];
  featured?: boolean;
  badge?: ProductBadge;
  draft?: boolean;
  /** Days before the end of 2026 that the product was listed. */
  age: number;
  sold: number;
  noDetail?: boolean;
}

interface Range {
  categoryId: string;
  code: string;
  brand: string;
  variantLabel?: string;
  /** Lifestyle images in /public/images/editorial, shared across the range. */
  editorial: string[];
}

const slugOf = (name: string) =>
  name.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const LISTED_UNTIL = Date.UTC(2026, 11, 31, 9);

export function defineProducts(range: Range, drafts: ProductDraft[]): Product[] {
  return drafts.map((draft, index) => {
    const number = String(index + 1).padStart(3, "0");
    const sku = `LM-${range.code}-${number}`;
    const id = `prod-${range.code.toLowerCase()}-${number}`;
    const variants: ProductVariant[] = (draft.variants ?? []).map(([name, priceAdjustment, stock], i) => ({
      id: `${id}-v${i + 1}`,
      name,
      sku: `${sku}-${i + 1}`,
      priceAdjustment,
      stock,
    }));
    const lifestyle = [0, 1].map((n) => range.editorial[(index + n) % range.editorial.length]);
    return {
      id,
      name: draft.name,
      slug: slugOf(draft.name),
      sku,
      brand: range.brand,
      categoryId: range.categoryId,
      description: draft.description,
      price: draft.price,
      salePrice: draft.salePrice ?? null,
      images: [
        `/images/products/${draft.image}.jpg`,
        ...(draft.noDetail ? [] : [`/images/products/${draft.image}-detail.jpg`]),
        ...lifestyle.map((name) => `/images/editorial/${name}.jpg`),
      ],
      stock: draft.stock ?? 0,
      variantLabel: range.variantLabel ?? "Size",
      variants,
      specifications: Object.entries(draft.specs).map(([label, value]) => ({ label, value })),
      featured: draft.featured ?? false,
      badge: draft.badge ?? null,
      status: draft.draft ? "draft" : "active",
      seoTitle: draft.name,
      seoDescription: draft.description.split(". ")[0].replace(/\.$/, "") + ".",
      unitsSold: draft.sold,
      createdAt: new Date(LISTED_UNTIL - draft.age * 86_400_000).toISOString(),
    };
  });
}
