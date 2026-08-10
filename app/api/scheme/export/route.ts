// API-роут для экспорта SVG-схемы в файловую систему проекта (/generated-schemes)
import { NextResponse } from "next/server";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { svg, name } = body as { svg?: string; name?: string };

    if (!svg || !name) {
      return NextResponse.json(
        { error: "Параметры svg и name обязательны" },
        { status: 400 }
      );
    }

    const dir = join(process.cwd(), "generated-schemes");
    await mkdir(dir, { recursive: true });

    const safeName = name.replace(/[^a-zA-Z0-9-_]/g, "_");
    const filename = `${safeName}.svg`;
    const filePath = join(dir, filename);
    await writeFile(filePath, svg, "utf-8");

    return NextResponse.json({ ok: true, filename, path: `/generated-schemes/${filename}` });
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "Ошибка сохранения схемы" },
      { status: 500 }
    );
  }
}