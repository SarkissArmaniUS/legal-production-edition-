"use client";
import { useEffect } from "react";
import { adsSendTo, type ConversionKind } from "@/lib/ads";

const kindOf = (href: string): ConversionKind | null => {
    if (href.startsWith("tel:")) return "phone";
    if (/^(viber:|https?:\/\/(t\.me|wa\.me)\/)/.test(href)) return "messenger";
    return null;
};

export function ClickTracking() {
    useEffect(() => {
        const onClick = (e: MouseEvent) => {
            const a = (e.target as Element | null)?.closest?.("a[href]");
            const kind = a ? kindOf(a.getAttribute("href") ?? "") : null;
            const sendTo = kind ? adsSendTo(kind) : null;
            if (!sendTo) return;
            try {
                window.gtag?.("event", "conversion", { send_to: sendTo });
            } catch {}
        };
        document.addEventListener("click", onClick, true);
        return () => document.removeEventListener("click", onClick, true);
    }, []);
    return null;
}
