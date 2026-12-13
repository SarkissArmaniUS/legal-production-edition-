const id = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;
const labels = {
    lead: process.env.NEXT_PUBLIC_ADS_LEAD_LABEL,
    phone: process.env.NEXT_PUBLIC_ADS_PHONE_LABEL,
    messenger: process.env.NEXT_PUBLIC_ADS_MESSENGER_LABEL,
} as const;

export type ConversionKind = keyof typeof labels;

export function adsSendTo(kind: ConversionKind): string | null {
    const label = labels[kind];
    return id && label ? `${id}/${label}` : null;
}
