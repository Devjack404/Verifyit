import AboutSecurityCard from "./AboutSecurityCard"
import { AlertIcon, BarsIcon, MailAlertIcon } from "../icons/Icons"

const KARTU = [
    {
        icon: <MailAlertIcon className="h-7 w-7" />,
        title: "Apa itu phishing?",
        description: "Situs tiruan yang mencuri kata sandi atau data pribadi.",
    },
    {
        icon: <BarsIcon className="h-7 w-7" />,
        title: "Apa itu SHAP?",
        description: "Cara membaca sumbangan tiap ciri pada keputusan model.",
    },
    {
        icon: <AlertIcon className="h-7 w-7" />,
        title: "Kapan model bisa keliru?",
        description: "Subdomain atau angka di path bisa membuat situs asli tampak curiga.",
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
