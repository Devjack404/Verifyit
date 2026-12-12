import type { ReactNode } from "react";
import { AdviceIcon, BarsIcon, BookIcon, GaugeIcon, LinkIcon } from "../icons/Icons";

export interface FeatureProps {
    title : string;
    description : string;
    icon : ReactNode;
    iconClassName : string;
    gridClassName : string;
}

// Isi disesuaikan dengan kemampuan model yang sebenarnya (lihat CLAUDE.md bagian 8).
export const features : FeatureProps[] =  [
    {
        title : "Cukup dari teks URL",
        description :
            "Model membaca 11 ciri dari teks alamat. Website tidak dibuka.",
        icon : <LinkIcon />,
        iconClassName : "bg-surface-2 text-accent-text",
        gridClassName : "md:col-span-3",
    },
    {
        title : "Peluang phishing",
        description :
            "Skor 0–100%. Mulai 50%, URL dinilai phishing.",
        icon : <GaugeIcon />,
        iconClassName : "bg-surface-2 text-accent-text",
        gridClassName : "md:col-span-3",
    },
    {
        title : "Alasan yang terlihat",
        description :
            "Grafik SHAP menunjukkan ciri yang paling berpengaruh.",
        icon : <BarsIcon />,
        iconClassName : "bg-surface-2 text-accent-text",
        gridClassName : "md:col-span-2",
    },
    {
        title : "Saran langkah berikutnya",
        description :
            "Tiap hasil disertai saran singkat.",
        icon : <AdviceIcon />,
        iconClassName : "bg-surface-2 text-accent-text",
        gridClassName : "md:col-span-2",
    },
    {
        title : "Terbuka soal keterbatasan",
        description :
            "Kapan model sering keliru dijelaskan di halaman Tentang.",
        icon : <BookIcon />,
        iconClassName : "bg-surface-2 text-accent-text",
        gridClassName : "md:col-span-2",
    },
];
