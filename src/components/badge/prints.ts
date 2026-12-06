import { LOGO_PATH } from "@/components/ui/Logo";

/** What is printed on the badge, in the page's language. */
export type BadgeCopy = {
  label: string;
  role: string;
  place: string;
  status: string;
  note: string;
  skills: string[];
};

// The card, in print pixels: a laminated PVC pass, 1 : 1.42, with a slot
// punched near the top for the snap hook. The 3D card is built from the same
// numbers, so the print and the plastic always line up.
export const PRINT_W = 800;
export const PRINT_H = 1136;
export const PRINT_RADIUS = 46;
/** The punched slot: centre height, half width and half height. */
export const SLOT = { y: 68, hw: 117, hh: 21 };

const PRETO = "#042a41";
const GRAFITE = "#004671";
const BRANCO = "#eaffff";
const VERMELHO = "#ff6331";

/** Repeatable randomness, so the grain is the same on every load. */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/** The family behind one of the next/font CSS variables. */
function family(variable: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(variable).trim() || "sans-serif";
}

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function canvas(w = PRINT_W, h = PRINT_H) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return [c, c.getContext("2d")!] as const;
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function logo(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, color: string) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size / 100, size / 100);
  ctx.fillStyle = color;
  ctx.fill(new Path2D(LOGO_PATH));
  ctx.restore();
}

/** The card's outline, minus the slot (transparent, so the print has the hole too). */
function blank(ctx: CanvasRenderingContext2D) {
  roundRect(ctx, 0, 0, PRINT_W, PRINT_H, PRINT_RADIUS);
  ctx.fillStyle = BRANCO;
  ctx.fill();
}
function punch(ctx: CanvasRenderingContext2D) {
  ctx.save();
  ctx.globalCompositeOperation = "destination-out";
  roundRect(ctx, PRINT_W / 2 - SLOT.hw, SLOT.y - SLOT.hh, SLOT.hw * 2, SLOT.hh * 2, SLOT.hh);
  ctx.fill();
  ctx.restore();
}

/**
 * Printed ink is never perfectly even: a fine grain over the whole card,
 * plus a little paper tone, so the white reads as a printed card and not as
 * a screen.
 */
function grain(ctx: CanvasRenderingContext2D, seed: number) {
  const img = ctx.getImageData(0, 0, PRINT_W, PRINT_H);
  const d = img.data;
  const rnd = seeded(seed);
  for (let i = 0; i < d.length; i += 4) {
    if (!d[i + 3]) continue;
    const n = (rnd() - 0.5) * 9;
    d[i] += n;
    d[i + 1] += n;
    d[i + 2] += n;
  }
  ctx.putImageData(img, 0, 0);
}

/**
 * Both sides of the card. Front: the ID, with his photo bleeding edge to
 * edge, the name set like on the site, and whether he is available. Back:
 * the PH mark, what he does and a handwritten line. Both are light, so the
 * card stands out from the navy page whichever way it faces.
 */
export async function drawPrints(copy: BadgeCopy) {
  const display = family("--font-dela-gothic");
  const script = family("--font-great-vibes");
  const label = family("--font-inter");
  const [photo] = await Promise.all([
    loadImage("/hero/pedro-natural.webp"),
    document.fonts.load(`100px ${display}`, "Pedro"),
    document.fonts.load(`100px ${script}`, "Henrique"),
    document.fonts.load(`30px ${label}`, copy.role),
  ]);
  const m = 54;

  // Front
  const [front, f] = canvas();
  blank(f);
  f.save();
  roundRect(f, 0, 0, PRINT_W, PRINT_H, PRINT_RADIUS);
  f.clip();

  logo(f, m, 46, 42, PRETO);
  f.font = `500 25px ${label}`;
  f.fillStyle = "rgba(4, 42, 65, 0.7)";
  f.textAlign = "right";
  f.textBaseline = "middle";
  f.fillText(copy.label, PRINT_W - m, 68);

  // The photo runs to both edges, cropped near the face; a thin orange rule
  // closes it off, like the colour band on a pass.
  const py = 132, ph = 586;
  const scale = Math.max(PRINT_W / photo.width, ph / photo.height);
  const dw = photo.width * scale, dh = photo.height * scale;
  f.save();
  f.beginPath();
  f.rect(0, py, PRINT_W, ph);
  f.clip();
  f.drawImage(photo, (PRINT_W - dw) * 0.5, py + (ph - dh) * 0.2, dw, dh);
  // A touch of ink density towards the bottom of the photo.
  const fade = f.createLinearGradient(0, py + ph * 0.6, 0, py + ph);
  fade.addColorStop(0, "rgba(4, 42, 65, 0)");
  fade.addColorStop(1, "rgba(4, 42, 65, 0.22)");
  f.fillStyle = fade;
  f.fillRect(0, py, PRINT_W, ph);
  f.restore();
  f.fillStyle = VERMELHO;
  f.fillRect(0, py + ph, PRINT_W, 9);

  f.textAlign = "left";
  f.textBaseline = "alphabetic";
  f.fillStyle = PRETO;
  f.font = `400 100px ${display}`;
  f.fillText("Pedro", m - 3, py + ph + 128);
  f.fillStyle = "rgba(4, 42, 65, 0.86)";
  f.font = `400 108px ${script}`;
  f.fillText("Henrique", m + 34, py + ph + 214);

  f.fillStyle = "rgba(4, 42, 65, 0.82)";
  f.font = `500 25px ${label}`;
  f.fillText(copy.role, m, 1036);
  f.fillStyle = "rgba(4, 42, 65, 0.6)";
  f.fillText(copy.place, m, 1072);

  // Availability, as a small printed tag in the corner.
  f.font = `600 24px ${label}`;
  const tw = f.measureText(copy.status).width;
  const tagW = tw + 66, tagH = 50, tagX = PRINT_W - m - tagW, tagY = 1030;
  roundRect(f, tagX, tagY, tagW, tagH, tagH / 2);
  f.strokeStyle = "rgba(4, 42, 65, 0.22)";
  f.lineWidth = 2;
  f.stroke();
  f.fillStyle = VERMELHO;
  f.beginPath();
  f.arc(tagX + 27, tagY + tagH / 2, 8, 0, Math.PI * 2);
  f.fill();
  f.fillStyle = PRETO;
  f.textBaseline = "middle";
  f.fillText(copy.status, tagX + 46, tagY + tagH / 2 + 1);
  f.restore();
  grain(f, 7);
  punch(f);

  // Back
  const [back, b] = canvas();
  blank(b);
  logo(b, (PRINT_W - 300) / 2, 196, 300, GRAFITE);
  b.fillStyle = "rgba(4, 42, 65, 0.16)";
  b.fillRect(m, 640, PRINT_W - m * 2, 2);
  b.font = `500 36px ${label}`;
  b.textBaseline = "middle";
  copy.skills.forEach((s, i) => {
    const y = 716 + i * 68;
    b.fillStyle = VERMELHO;
    b.beginPath();
    b.arc(m + 12, y, 8, 0, Math.PI * 2);
    b.fill();
    b.fillStyle = "rgba(4, 42, 65, 0.88)";
    b.fillText(s, m + 42, y);
  });
  // Written by hand, a little crooked.
  b.save();
  b.translate(m - 4, 1040);
  b.rotate(-0.05);
  b.fillStyle = PRETO;
  b.textBaseline = "alphabetic";
  b.font = `400 98px ${script}`;
  b.fillText(copy.note, 0, 0);
  b.restore();
  grain(b, 11);
  punch(b);

  return { front, back };
}

/** Webbing: a twill weave. `height` is drawn as brightness for the bump map. */
function weave(ctx: CanvasRenderingContext2D, w: number, h: number, height: boolean) {
  ctx.fillStyle = height ? "#808080" : GRAFITE;
  ctx.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 3) {
    const shift = ((y / 3) % 4) * 2;
    for (let x = -8; x < w; x += 8) {
      ctx.fillStyle = height ? "rgba(255, 255, 255, 0.55)" : "rgba(234, 255, 255, 0.07)";
      ctx.fillRect(x + shift, y, 4, 2);
      ctx.fillStyle = height ? "rgba(0, 0, 0, 0.5)" : "rgba(0, 0, 0, 0.16)";
      ctx.fillRect(x + shift + 4, y + 2, 4, 1);
    }
  }
  // Thicker woven selvedge on both edges.
  ctx.fillStyle = height ? "rgba(255, 255, 255, 0.5)" : "rgba(234, 255, 255, 0.07)";
  ctx.fillRect(0, 0, 9, h);
  ctx.fillRect(w - 9, 0, 9, h);
  ctx.fillStyle = height ? "rgba(0, 0, 0, 0.6)" : "rgba(0, 0, 0, 0.22)";
  ctx.fillRect(9, 0, 2, h);
  ctx.fillRect(w - 11, 0, 2, h);
}

/** The lanyard: navy webbing with his name printed along it, plus its relief. */
export function drawStrap() {
  const font = `600 44px ${family("--font-inter")}`;
  const text = "pedro henrique  ·  portfólio  ·  ";
  const [color, c] = canvas(128, 16);
  c.font = font;
  // A whole number of repeats (and of weave rows), so it tiles without a seam.
  const w = Math.ceil(c.measureText(text).width / 12) * 12;
  const h = w * Math.max(1, Math.round(1024 / w));
  color.height = h;
  const [bump, bc] = canvas(128, h);
  weave(c, 128, h, false);
  weave(bc, 128, h, true);
  for (const [ctx, fill] of [
    [c, "rgba(234, 255, 255, 0.72)"],
    // The print fills the weave a little: slightly raised and smoother.
    [bc, "rgba(170, 170, 170, 0.55)"],
  ] as const) {
    ctx.save();
    ctx.translate(64, 0);
    ctx.rotate(Math.PI / 2);
    ctx.font = font;
    ctx.fillStyle = fill;
    ctx.textBaseline = "middle";
    for (let y = 0; y < h; y += w) ctx.fillText(text, y, 0, w);
    ctx.restore();
  }
  return { color, bump, repeat: h / 128 };
}

/** The soft shadow the card throws on the page behind it. */
export function drawShadow() {
  const [shadow, ctx] = canvas(256, 320);
  // Drawn off-canvas, so only the blurred shadow of the shape lands on it.
  ctx.shadowColor = "rgba(0, 0, 0, 0.8)";
  ctx.shadowBlur = 20;
  ctx.shadowOffsetX = 1000;
  ctx.fillStyle = "#000";
  roundRect(ctx, 58 - 1000, 62, 140, 199, 10);
  ctx.fill();
  return shadow;
}
