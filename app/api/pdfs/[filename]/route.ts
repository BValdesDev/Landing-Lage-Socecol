import fs from "fs";
import path from "path";
import { NextRequest, NextResponse } from "next/server";

const PDF_DIR = path.join(
  process.cwd(),
  "socecol-content-audit",
  "pdf socecol",
);

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ filename: string }> },
) {
  const { filename } = await params;
  const decodedFilename = decodeURIComponent(filename);

  if (
    decodedFilename.includes("..") ||
    decodedFilename.includes("/") ||
    decodedFilename.includes("\\")
  ) {
    return NextResponse.json({ error: "Nombre de archivo inválido" }, { status: 400 });
  }

  const filePath = path.join(PDF_DIR, decodedFilename);

  if (!fs.existsSync(filePath)) {
    return NextResponse.json({ error: "Archivo no encontrado" }, { status: 404 });
  }

  const fileBuffer = fs.readFileSync(filePath);

  return new NextResponse(fileBuffer, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="${decodedFilename}"`,
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
