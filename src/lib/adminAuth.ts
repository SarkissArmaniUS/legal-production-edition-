import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { createRemoteJWKSet, jwtVerify } from "jose";

export type AdminUser = { email: string };

let jwks: ReturnType<typeof createRemoteJWKSet> | undefined;

export async function getAdmin(): Promise<AdminUser | null> {
    // local dev only; never set in production
    if (process.env.ADMIN_DEV_BYPASS === "true") return { email: "dev@local" };

    const team = process.env.CF_ACCESS_TEAM_DOMAIN;
    const aud = process.env.CF_ACCESS_AUD;
    if (!team || !aud) return null;

    const token = (await headers()).get("cf-access-jwt-assertion");
    if (!token) return null;

    try {
        jwks ??= createRemoteJWKSet(new URL(`${team}/cdn-cgi/access/certs`));
        const { payload } = await jwtVerify(token, jwks, { issuer: team, audience: aud });
        const email = typeof payload.email === "string" ? payload.email.toLowerCase() : null;
        if (!email) return null;

        const allowed = (process.env.ADMIN_EMAILS ?? "").toLowerCase().split(",").map((s) => s.trim()).filter(Boolean);
        if (allowed.length && !allowed.includes(email)) return null;
        return { email };
    } catch {
        return null;
    }
}

export async function requireAdmin(): Promise<AdminUser> {
    const admin = await getAdmin();
    if (!admin) notFound();
    return admin;
}