// Нумератор боксов: раскладка боксов по сетке с учётом габаритов (length/width)
// и генерация SVG-схемы.
import type { Box, BoxStatus } from "@/types";

export interface PlacedBox {
  box: Box;
  x: number; // px
  y: number; // px
  width: number; // px
  height: number; // px
}

export const STATUS_COLORS: Record<BoxStatus, { fill: string; stroke: string; text: string }> = {
  available: { fill: "#dcfce7", stroke: "#16a34a", text: "#14532d" },
  reserved: { fill: "#dbeafe", stroke: "#2563eb", text: "#1e3a8a" },
  rented: { fill: "#e0e7ff", stroke: "#4f46e5", text: "#312e81" },
  guest_visit: { fill: "#f3e8ff", stroke: "#9333ea", text: "#581c87" },
  exit: { fill: "#fef3c7", stroke: "#d97706", text: "#78350f" },
  overdue: { fill: "#fee2e2", stroke: "#dc2626", text: "#7f1d1d" },
  blocked: { fill: "#e5e7eb", stroke: "#4b5563", text: "#111827" },
  unavailable: { fill: "#f1f5f9", stroke: "#94a3b8", text: "#475569" },
};

const PADDING = 40;
const GAP = 20;
const SCALE = 40;

export function layoutBoxes(boxes: Box[]): { placed: PlacedBox[]; width: number; height: number } {
  if (boxes.length === 0) {
    return { placed: [], width: 200, height: 200 };
  }

  const maxWidthMeters = Math.max(...boxes.map((b) => parseFloat(b.width) || 1));
  const maxWidthPx = Math.max(40, maxWidthMeters * SCALE);

  let x = PADDING;
  let y = PADDING;
  let rowHeight = 0;
  const placed: PlacedBox[] = [];

  for (const box of boxes) {
    const wM = parseFloat(box.width) || 1;
    const lM = parseFloat(box.length) || 1;
    const wPx = Math.max(24, wM * SCALE);
    const lPx = Math.max(24, lM * SCALE);

    if (x + wPx > maxWidthPx + PADDING + maxWidthPx && placed.length > 0) {
      x = PADDING;
      y += rowHeight + GAP;
      rowHeight = 0;
    }

    placed.push({ box, x, y, width: wPx, height: lPx });
    x += wPx + GAP;
    rowHeight = Math.max(rowHeight, lPx);
  }

  const width = Math.max(PADDING * 2 + maxWidthPx, x);
  const height = y + rowHeight + PADDING;

  return { placed, width, height };
}

const STATUS_LABELS: Record<BoxStatus, string> = {
  available: "Свободен",
  reserved: "Забронирован",
  rented: "Арендован",
  guest_visit: "Гостевой визит",
  exit: "Выезд",
  overdue: "Просрочен",
  blocked: "Заблокирован",
  unavailable: "Недоступен",
};

function escapeXml(str: string): string {
  return str.replace(/[&<>]/g, (c) => {
    if (c === "&") return "&";
    if (c === "<") return "<";
    return ">";
  });
}

export function buildSchemeSvg(
  boxes: Box[],
  title: string,
  { showLegend = true } = {}
): string {
  const { placed, width, height } = layoutBoxes(boxes);
  const legendHeight = showLegend ? 60 : 0;
  const totalHeight = height + legendHeight;

  const parts: string[] = [];
  parts.push(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${totalHeight}" viewBox="0 0 ${width} ${totalHeight}" font-family="system-ui, sans-serif">`
  );
  parts.push(`<rect x="0" y="0" width="${width}" height="${totalHeight}" fill="#ffffff" />`);
  parts.push(
    `<text x="${PADDING}" y="24" font-size="16" font-weight="600" fill="#0f172a">${escapeXml(title)}</text>`
  );

  for (const p of placed) {
    const color = STATUS_COLORS[p.box.status];
    const label = p.box.number;
    const sub = p.box.name;
    const subY = p.height / 2 + 14;
    parts.push(
      `<g data-box-id="${p.box.id}" transform="translate(${p.x}, ${p.y})">` +
        `<rect x="0" y="0" width="${p.width}" height="${p.height}" rx="4" fill="${color.fill}" stroke="${color.stroke}" stroke-width="2" />` +
        `<text x="${p.width / 2}" y="${p.height / 2 - 2}" text-anchor="middle" font-size="12" font-weight="700" fill="${color.text}">${escapeXml(label)}</text>` +
        (p.height > 34
          ? `<text x="${p.width / 2}" y="${subY}" text-anchor="middle" font-size="9" fill="${color.text}">${escapeXml(sub)}</text>`
          : "") +
        `</g>`
    );
  }

  if (showLegend) {
    const entries = Object.entries(STATUS_COLORS) as [BoxStatus, (typeof STATUS_COLORS)[BoxStatus]][];
    const legendY = height + 20;
    let lx = PADDING;
    parts.push(
      `<text x="${PADDING}" y="${legendY - 8}" font-size="11" font-weight="600" fill="#475569">Легенда</text>`
    );
    for (const [status, color] of entries) {
      const label = STATUS_LABELS[status];
      parts.push(
        `<rect x="${lx}" y="${legendY}" width="12" height="12" rx="2" fill="${color.fill}" stroke="${color.stroke}" stroke-width="1.5" />` +
          `<text x="${lx + 18}" y="${legendY + 10}" font-size="10" fill="#334155">${label}</text>`
      );
      lx += 18 + 8 + label.length * 6.5 + 16;
    }
  }

  parts.push(`</svg>`);
  return parts.join("\n");
}