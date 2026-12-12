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
            "Model membaca 11 ciri dari teks alamat, misalnya panjang domain, tanda strip, dan akhiran domain. Website tidak dibuka sama sekali.",
        icon : <LinkIcon />,
        iconClassName : "bg-surface-2 text-accent-text",
        gridClassName : "md:col-span-3",
    },
    {
        title : "Peluang phishing",
        description :
            "Hasilnya berupa persentase 0 sampai 100%. Jika 50% atau lebih, URL dinilai phishing.",
        icon : <GaugeIcon />,
        iconClassName : "bg-surface-2 text-accent-text",
        gridClassName : "md:col-span-3",
    },
    {
        title : "Alasan yang terlihat",
        description :
            "Grafik SHAP menunjukkan ciri mana yang mendorong hasil ke phishing dan mana yang ke aman.",
        icon : <BarsIcon />,
        iconClassName : "bg-surface-2 text-accent-text",
        gridClassName : "md:col-span-2",
    },
    {
        title : "Saran langkah berikutnya",
        description :
            "Setiap hasil disertai saran singkat tentang apa yang sebaiknya Anda lakukan.",
        icon : <AdviceIcon />,
        iconClassName : "bg-surface-2 text-accent-text",
        gridClassName : "md:col-span-2",
    },
    {
        title : "Terbuka soal keterbatasan",
        description :
            "Halaman Tentang menjelaskan kapan model sering keliru, misalnya untuk subdomain dan URL yang punya path.",
        icon : <BookIcon />,
        iconClassName : "bg-surface-2 text-accent-text",
        gridClassName : "md:col-span-2",
    },
];
