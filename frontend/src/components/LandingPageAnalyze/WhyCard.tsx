import { type ReactNode } from "react"
import { BookIcon, ChatIcon, EyeIcon, LockIcon } from "../icons/Icons"

export interface WhyCardProps {
    icon : ReactNode,
    title : string,
    description : string,
}

export const WhyCardData : WhyCardProps[] = [
    {
        icon : <ChatIcon />,
        title : "Mudah dipahami",
        description : "Nama ciri ditulis dengan bahasa sehari-hari, bukan istilah teknis."
    },
    {
        icon : <EyeIcon />,
        title : "Transparan",
        description : "Anda bisa melihat ciri mana yang membuat skor naik atau turun."
    },
    {
        icon : <LockIcon />,
        title : "Menjaga privasi",
        description : "URL tidak disimpan dan websitenya tidak dikunjungi."
    },
    {
        icon : <BookIcon />,
        title : "Edukatif",
        description : "Setiap hasil mengajarkan ciri-ciri URL yang patut dicurigai."
    },
]

// Fakta resmi model (CLAUDE.md bagian 8). Jangan diubah tanpa evaluasi ulang.
const FAKTA = [
    { angka: "235.370", label: "URL di dataset PhiUSIIL" },
    { angka: "11", label: "ciri yang dihitung dari teks URL" },
    { angka: "0,518", label: "F1 phishing (split per domain, rata-rata 5 percobaan)" },
    { angka: "0,427", label: "recall: sekitar 4 dari 10 URL phishing tertangkap" },
]

export default function WhyCard () {
    return (
        <section className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 py-20 lg:grid-cols-2">
            <div>
                <h2 className="text-3xl font-bold text-gray-900">Dibuat agar mudah dipercaya</h2>

                <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {WhyCardData.map((card) => (
                        <div key={card.title} className="rounded-2xl bg-gray-100 p-6">
                            <div className="mb-4 text-blue-800">{card.icon}</div>
                            <h3 className="text-lg font-semibold text-gray-900">{card.title}</h3>
                            <p className="mt-2 leading-relaxed text-gray-600">{card.description}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="rounded-2xl border border-gray-200 p-8">
                <h3 className="text-xl font-semibold text-gray-900">Model dalam angka</h3>
                <dl className="mt-6 grid grid-cols-2 gap-6">
                    {FAKTA.map((f) => (
                        <div key={f.label}>
                            <dt className="text-3xl font-bold text-blue-800">{f.angka}</dt>
                            <dd className="mt-1 text-sm leading-6 text-gray-600">{f.label}</dd>
                        </div>
                    ))}
                </dl>
                <p className="mt-6 text-sm leading-6 text-gray-500">
                    Skor ini sengaja diukur dengan cara yang ketat supaya jujur. Model masih bisa keliru,
                    jadi baca juga bagian keterbatasan di halaman Tentang.
                </p>
            </div>
        </section>
    )
}
