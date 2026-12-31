import Link from "next/link";
import { Goods } from "./Goods";

interface ProductTileProps {
  product: { name: string; price: string; image: string | null };
  href: string;
}

export function ProductTile({ product, href }: ProductTileProps) {
  return (
    <Link className="product" href={href}>
      <Goods name={product.name} image={product.image} />
      <span>{product.name}</span>
      <span>{product.price}</span>
    </Link>
  );
}
