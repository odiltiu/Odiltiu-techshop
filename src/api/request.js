const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:7777/api';

export async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
      body: options.body ? JSON.stringify(options.body) : undefined,
    });
  } catch {
    throw new Error("Serverga ulanib bo'lmadi. Server ishlayotganini tekshiring.");
  }

  const data = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(data?.message || `Xatolik: ${response.status}`);
  }
  return data;
}
