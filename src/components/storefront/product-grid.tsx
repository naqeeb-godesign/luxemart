import { Skeleton } from "@/components/ui/skeleton";
import type { Product } from "@/types";
import { cn } from "@/lib/utils";
import { ProductCard } from "./product-card";

const grid = "grid grid-cols-2 gap-x-4 gap-y-10 lg:gap-x-6 lg:gap-y-14";

export function ProductGrid({ products, className }: { products: Product[]; className?: string }) {
  return (
    <ul className={cn(grid, "lg:grid-cols-4", className)}>
      {products.map((product, i) => <li key={product.id}><ProductCard product={product} priority={i < 2} /></li>)}
    </ul>
  );
}

export function ProductGridSkeleton({ count = 8, className }: { count?: number; className?: string }) {
  return (
    <div aria-busy="true" aria-label="Loading products" className={cn(grid, "lg:grid-cols-4", className)}>
      {Array.from({ length: count }, (_, i) => (
        <div key={i}>
          <Skeleton className="aspect-5/6" />
          <Skeleton className="mt-4 h-5 w-3/4" />
          <Skeleton className="mt-2 h-4 w-1/4" />
        </div>
      ))}
    </div>
  );
}
