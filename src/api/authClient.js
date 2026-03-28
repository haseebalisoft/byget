/**
 * POST JSON to API. Uses Vite dev proxy `/api` → backend when VITE_API_URL is unset.
 */
export async function apiPost(path, body) {
    const base = import.meta.env.VITE_API_URL ?? '';
    const url = base ? `${String(base).replace(/\/$/, '')}${path}` : path;

    const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
        const err = new Error(data.message || `Request failed (${res.status})`);
        err.status = res.status;
        throw err;
    }
    return data;
}
