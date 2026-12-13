"use client";
import { useEffect } from "react";
import { adsSendTo } from "@/lib/ads";

export function AdsConversion() {
    useEffect(() => {
        const sendTo = adsSendTo("lead");
        if (!sendTo) return;
        try {
            if (sessionStorage.getItem("ads_conv_sent")) return;
            window.gtag?.("event", "conversion", { send_to: sendTo });
            sessionStorage.setItem("ads_conv_sent", "1");
        } catch {}
    }, []);
    return null;
}
