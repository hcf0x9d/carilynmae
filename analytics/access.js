import { createRemoteJWKSet, jwtVerify } from "jose";

let keys;
export async function authorized(request, env) {
  const { ACCESS_TEAM, ACCESS_AUD, ACCESS_EMAIL } = env;
  const token = request.headers.get("Cf-Access-Jwt-Assertion");
  if (!token || !ACCESS_AUD || !ACCESS_EMAIL || !/^[a-z0-9-]+$/.test(ACCESS_TEAM || "")) return false;
  const issuer = "https://" + ACCESS_TEAM + ".cloudflareaccess.com";
  try {
    keys ??= createRemoteJWKSet(new URL(issuer + "/cdn-cgi/access/certs"));
    const { payload } = await jwtVerify(token, keys, {
      issuer, audience: ACCESS_AUD, algorithms: ["RS256"], requiredClaims: ["exp", "email"]
    });
    return payload.type === "app" && payload.email.toLowerCase() === ACCESS_EMAIL.toLowerCase();
  } catch {
    return false;
  }
}
