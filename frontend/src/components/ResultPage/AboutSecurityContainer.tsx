import AboutSecurityCard from "./AboutSecurityCard"
import { AlertIcon, BarsIcon, MailAlertIcon } from "../icons/Icons"

const KARTU = [
    {
        icon: <MailAlertIcon className="h-7 w-7" />,
        title: "Apa itu phishing?",
        description: "Penipuan lewat situs tiruan yang meniru bank atau layanan terkenal untuk mencuri kata sandi dan data pribadi.",
    },
    {
        icon: <BarsIcon className="h-7 w-7" />,
        title: "Apa itu SHAP?",
        description: "Metode yang membagi keputusan model menjadi sumbangan tiap ciri, sehingga alasannya bisa dibaca manusia.",
    },
    {
        icon: <AlertIcon className="h-7 w-7" />,
        title: "Kapan model bisa keliru?",
        description: "Situs asli dengan subdomain (misalnya docs.) atau angka di path kadang dinilai lebih mencurigakan.",
    },
];

export default function AboutSecurityContainer() {
    return (
        <div className="grid w-full gap-6 md:grid-cols-3">
            {KARTU.map((k) => (
                <AboutSecurityCard key={k.title} {...k} />
            ))}
        </div>
    )
}
