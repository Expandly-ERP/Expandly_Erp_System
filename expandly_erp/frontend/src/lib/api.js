export async function api(method) {
	const res = await fetch(`/api/method/${method}`, { credentials: "same-origin" });
	if (!res.ok) throw new Error(`HTTP ${res.status}`);
	return (await res.json()).message;
}
