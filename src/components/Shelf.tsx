import { type ShelfProduct } from "@/server/shelf";
import { ProductTile } from "@/ui/ProductTile";
import { SITES } from "@/ui/sites";

export function Shelf({ products }: { products: ShelfProduct[] }) {
  if (products.length === 0) {
    return null;
  }

  return (
    <section className="band">
      <h2 className="title">Wear it to your 8:30</h2>
      <div className="grid three shelf">
        {products.map((product) => (
          <ProductTile
            key={product.id}
            name={product.name}
            href={`${SITES.store}/product/${product.id}`}
          />
        ))}
      </div>
    </section>
  );
}
