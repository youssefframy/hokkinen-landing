import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
// src/pages/api/contact.ts
var contact_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var json = (body, status = 200) => new Response(JSON.stringify(body), {
	status,
	headers: { "content-type": "application/json" }
});
var POST = async ({ request }) => {
	let data = {};
	try {
		data = (request.headers.get("content-type") || "").includes("json") ? await request.json() : Object.fromEntries(await request.formData());
	} catch {
		return json({
			ok: false,
			error: "bad_request"
		}, 400);
	}
	if (data.website) return json({ ok: true });
	const name = String(data.name || "").trim().slice(0, 120);
	const email = String(data.email || "").trim().slice(0, 200);
	const message = String(data.message || "").trim().slice(0, 5e3);
	if (!name || !message || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return json({
		ok: false,
		error: "invalid"
	}, 422);
	return json({
		ok: false,
		error: "not_configured"
	}, 503);
};
// \0virtual:astro:page:src/pages/api/contact@_@ts
var page = () => contact_exports;
export { page };
