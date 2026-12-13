export function formatDateTime(iso) {
  const d = new Date(iso);
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function formatMoney(value, currency = "so'm") {
  return `${Number(value).toLocaleString('ru-RU')} ${currency}`;
}

const ICONS = {
  Zaryadlovchi: '🔌',
  Kabel: '🔗',
  Simsiz: '📡',
  "G'ilof": '📱',
  'Himoya oynasi': '🛡️',
};

export const categoryIcon = (category) => ICONS[category] || '📦';
