const BASE_URL =
  process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";

export async function getLivres() {
  const response = await fetch(`${BASE_URL}/api/livres`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Impossible de charger le catalogue (${response.status})`);
  }

  return response.json();
}

export async function getLivre(id) {
  const response = await fetch(`${BASE_URL}/api/livres/${id}`, {
    cache: "no-store",
  });

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`Impossible de charger le livre (${response.status})`);
  }

  return response.json();
}
