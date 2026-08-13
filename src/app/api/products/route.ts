import { products } from "@/data/db";

export function GET() {
  return Response.json(products);
}
