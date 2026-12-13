"use client";
import { useState } from "react";
import { prefix, type Lang } from "@/lib/i18n";
import { ui } from "@/lib/ui";

const field = "w-full border border-line bg-ink-800 px-5 py-4 text-paper placeholder:text-muted focus:border-gold-500";

export function ContactForm({ lang = "en" }: { lang?: Lang }) {
    const t = ui[lang].form;
    const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");
    const [error, setError] = useState("");
    const [consent, setConsent] = useState(false);

    async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (!consent) return;
        setState("sending");
        const data = Object.fromEntries(new FormData(e.currentTarget));
        try {
            const res = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
            const json = await res.json().catch(() => ({} as { ok?: boolean; error?: string }));
            if (!res.ok || !json.ok) throw new Error(lang === "en" ? (json.error ?? t.error) : t.error);
            window.location.assign(`${prefix(lang)}/success`);
        } catch (err) {
            setError(err instanceof Error ? err.message : t.error);
            setState("error");
        }
    }

    if (state === "ok")
        return <p role="status" className="border border-gold-500/50 p-10 font-display text-3xl">{t.ok}</p>;

    return (
        <form onSubmit={onSubmit} className="relative space-y-4 border border-line bg-ink-900 p-8 sm:p-10">
            <h3 className="font-display text-3xl">{t.title}</h3>
            <div><label htmlFor="name" className="sr-only">{t.nameLabel}</label><input id="name" name="name" required autoComplete="name" placeholder={t.namePh} className={field} /></div>
            <div><label htmlFor="phone" className="sr-only">{t.phoneLabel}</label><input id="phone" name="phone" type="tel" required autoComplete="tel" placeholder={t.phonePh} className={field} /></div>
            <div><label htmlFor="message" className="sr-only">{t.messageLabel}</label><textarea id="message" name="message" rows={4} placeholder={t.messagePh} className={field} /></div>
            <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute left-[-9999px]" />
            <label className="flex items-start gap-3 text-sm text-muted">
                <input type="checkbox" name="consent" checked={consent} onChange={(e) => setConsent(e.target.checked)} required className="mt-1 size-4 shrink-0 accent-[#c9a96a]" />
                <span>{t.consent} <a href={`${prefix(lang)}/privacy`} target="_blank" className="text-gold-300 underline underline-offset-4">{t.consentLink}</a></span>
            </label>
            <button disabled={state === "sending" || !consent} className="w-full bg-gold px-7 py-4 text-sm font-semibold uppercase tracking-[0.16em] text-ink-950 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60">
                {state === "sending" ? t.sending : t.send}
            </button>
            {state === "error" && <p role="alert" className="text-sm text-red-300">{error}</p>}
        </form>
    );
}