import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
// src/pages/api/contact.ts
var contact_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	POST: () => POST,
	prerender: () => false
});
var json = (body, status = 200) => new Response(JSON.stringify(body), {
	status,
	headers: { "content-type": "application/json" }
});
var esc = (s) => s.replace(/[&<>"']/g, (c) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
})[c]);
var GET = () => json({
	ok: false,
	error: "method_not_allowed"
}, 405);
var POST = async ({ request }) => {
	try {
		return await handle(request);
	} catch (err) {
		console.error("[contact] unexpected error:", err instanceof Error ? err.message : err);
		return json({
			ok: false,
			error: "server_error"
		}, 500);
	}
};
async function handle(request) {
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
	const env = (k) => (typeof process !== "undefined" ? process.env[k] : void 0) || Object.assign({
		"ASSETS_PREFIX": void 0,
		"BASE_URL": "/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"SITE": "https://michaelhokkinen.com",
		"SSR": true
	}, { _: "/Users/mac/Developer/michael-intercity/node_modules/.bin/astro" })[k];
	const key = env("RESEND_API_KEY");
	const to = env("CONTACT_TO") || "Michael@hokkinen.com";
	const from = env("CONTACT_FROM") || "Michael Hokkinen <contact@hokkinen.com>";
	if (!key || !to) return json({
		ok: false,
		error: "not_configured"
	}, 503);
	const res = await fetch("https://api.resend.com/emails", {
		method: "POST",
		headers: {
			Authorization: `Bearer ${key}`,
			"content-type": "application/json"
		},
		body: JSON.stringify({
			from,
			to: [to],
			reply_to: email,
			subject: `New message from ${name.replace(/[\r\n]+/g, " ")} (${email})`,
			html: `<p><strong>${esc(name)}</strong><br><a href="mailto:${esc(email)}">${esc(email)}</a><br><small>Language: ${esc(String(data.locale || "en"))}</small></p><hr><p>${esc(message).replace(/\n/g, "<br>")}</p><hr><p><small>Press Reply to answer ${esc(name)} directly.</small></p>`,
			text: `${name} <${email}>\nLanguage: ${String(data.locale || "en")}\n\n${message}\n\n(Press Reply to answer ${name} directly.)`
		})
	});
	if (!res.ok) {
		console.error("[contact] Resend rejected the email:", res.status, (await res.text().catch(() => "")).slice(0, 300));
		return json({
			ok: false,
			error: "send_failed"
		}, 502);
	}
	return json({ ok: true });
}
// \0virtual:astro:page:src/pages/api/contact@_@ts
var page = () => contact_exports;
export { page };
