"use client";
import { useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { ui } from "@/lib/ui";
import { prefix, type Lang } from "@/lib/i18n";

type Choice = "granted" | "denied";

const listeners = new Set<() => void>();
let memory: Choice | null = null;

const subscribe = (cb: () => void) => {
    listeners.add(cb);
    return () => listeners.delete(cb);
};
const getSnapshot = () => {
    if (memory) return memory;
    try { return localStorage.getItem("cookie_consent"); } catch { return null; }
};
const getServerSnapshot = () => "pending";

export function CookieBanner() {
    const pathname = usePathname();
    const lang: Lang = pathname === "/de" || pathname.startsWith("/de/") ? "de" : pathname === "/fr" || pathname.startsWith("/fr/") ? "fr" : "en";
    const t = ui[lang].cookie;
    const saved = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
    if (saved !== null) return null;

    const choose = (v: Choice) => {
        memory = v;
        try { localStorage.setItem("cookie_consent", v); } catch {}
        window.gtag?.("consent", "update", { ad_storage: v, ad_user_data: v, ad_personalization: v, analytics_storage: v });
        listeners.forEach((l) => l());
    };

    return (
        <div role="dialog" aria-label={t.aria} className="fixed inset-x-0 bottom-0 z-[60] border-t border-line bg-ink-900/95 p-4 backdrop-blur">
            <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4">
                <p className="max-w-2xl text-sm text-muted">
                    {t.text} <a href={`${prefix(lang)}/privacy`} className="text-gold-300 underline underline-offset-4">{t.link}</a>.
                </p>
                <div className="flex gap-3">
                    <button onClick={() => choose("denied")} className="border border-line px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] hover:border-gold-500">{t.decline}</button>
                    <button onClick={() => choose("granted")} className="bg-gold px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-ink-950">{t.accept}</button>
                </div>
            </div>
        </div>
    );
}