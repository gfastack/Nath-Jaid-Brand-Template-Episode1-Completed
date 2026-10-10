// Local, device-only bag. No checkout, accounts, or inventory — see AGENT.md scope.
const KEY = 'nj-bag';
const MAX_QTY = 10;
export const BAG_EVENT = 'bag:change';

export interface BagLine {
  slug: string;
  qty: number;
}

export function readBag(): BagLine[] {
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (l): l is BagLine => typeof l?.slug === 'string' && Number.isInteger(l?.qty) && l.qty > 0,
    );
  } catch {
    return [];
  }
}

function writeBag(lines: BagLine[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(lines));
  } catch {
    // Storage unavailable (private mode, blocked). The bag stays empty.
  }
  document.dispatchEvent(new CustomEvent(BAG_EVENT));
}

export function addToBag(slug: string, qty = 1) {
  const lines = readBag();
  const line = lines.find((l) => l.slug === slug);
  if (line) line.qty = Math.min(MAX_QTY, line.qty + qty);
  else lines.push({ slug, qty: Math.min(MAX_QTY, qty) });
  writeBag(lines);
}

export function setQty(slug: string, qty: number) {
  const lines = readBag()
    .map((l) => (l.slug === slug ? { ...l, qty: Math.min(MAX_QTY, qty) } : l))
    .filter((l) => l.qty > 0);
  writeBag(lines);
}

export const bagCount = () => readBag().reduce((sum, l) => sum + l.qty, 0);
export { MAX_QTY };

export function syncBagBadges() {
  const count = bagCount();
  document.querySelectorAll<HTMLElement>('[data-bag-count]').forEach((el) => {
    el.textContent = count ? String(count) : '';
  });
  document.querySelectorAll<HTMLElement>('[data-bag-link]').forEach((el) => {
    el.setAttribute('aria-label', count ? `Bag, ${count} ${count === 1 ? 'item' : 'items'}` : 'Bag, empty');
  });
}
