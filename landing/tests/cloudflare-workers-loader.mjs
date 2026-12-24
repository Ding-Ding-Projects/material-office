// Lets the server bundle load under plain Node in tests. The Cloudflare
// runtime module "cloudflare:workers" exists only inside workerd, so the
// test run maps it to a small local stand-in with the same export names.
const STUB_URL = new URL("./cloudflare-workers-stub.mjs", import.meta.url).href;

export async function resolve(specifier, context, nextResolve) {
  if (specifier === "cloudflare:workers") return { url: STUB_URL, shortCircuit: true };
  return nextResolve(specifier, context);
}
