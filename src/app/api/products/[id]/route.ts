import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  const product = await prisma.product.findUnique({
    where: { id: params.id },
  });

  if (!product) return NextResponse.json({ error: "Not found" });

  const imagePath = path.join(
    process.cwd(),
    "public",
    product.image
  );

  if (fs.existsSync(imagePath)) fs.unlinkSync(imagePath);

  await prisma.product.delete({
    where: { id: params.id },
  });

  return NextResponse.json({ success: true });
}