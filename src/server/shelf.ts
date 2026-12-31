import "server-only";
import { z } from "zod";
import { SITES } from "@/ui/sites";

const PRODUCTS_URL = `${SITES.store}/api/products`;
const REFRESH_SECONDS = 300;
const PATIENCE = 3000;
const COUNT = 3;

const productsSchema = z.array(
  z.object({
    id: z.string(),
    name: z.string(),
    price: z.string(),
    image: z.string().nullable(),
  }),
);

export type ShelfProduct = z.infer<typeof productsSchema>[number];

/** A few things from the store. The home page just skips them when the store doesn't answer. */
export async function getShelf(): Promise<ShelfProduct[]> {
  try {
    const response = await fetch(PRODUCTS_URL, {
      next: { revalidate: REFRESH_SECONDS },
      signal: AbortSignal.timeout(PATIENCE),
    });

    return productsSchema.parse(await response.json()).slice(0, COUNT);
  } catch {
    return [];
  }
}
