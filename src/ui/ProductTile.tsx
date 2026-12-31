import Link from "next/link";
import { Goods } from "./Goods";

export function ProductTile({ name, href }: { name: string; href: string }) {
  return (
    <Link className="product" href={href}>
      <Goods name={name} />
      <span>{name}</span>
    </Link>
  );
}
