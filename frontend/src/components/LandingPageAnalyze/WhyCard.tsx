import { type ReactNode } from "react"
import { BookIcon, ChatIcon, EyeIcon, LockIcon } from "../icons/Icons"
import { GlowBorder } from "../ui/glowing-effect"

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
        <section className="mx-auto max-w-6xl px-6 py-20">
            <h2 className="text-3xl font-bold text-ink">Dibuat agar mudah dipercaya</h2>

            <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
                {/* Kiri: 4 kartu alasan */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {WhyCardData.map((card) => (
                        <div key={card.title} className="relative rounded-2xl border border-line bg-surface p-6">
                            <GlowBorder />
                            <div className="mb-4 text-accent-text">{card.icon}</div>
                            <h3 className="text-lg font-semibold text-ink">{card.title}</h3>
                            <p className="mt-2 leading-relaxed text-ink-muted">{card.description}</p>
                        </div>
                    ))}
                </div>

                {/* Kanan: angka model, tingginya mengikuti kolom kiri */}
                <div className="relative flex flex-col rounded-2xl border border-line bg-surface p-6 sm:p-8">
                    <GlowBorder />
                    <h3 className="text-xl font-semibold text-ink">Model dalam angka</h3>
                    <dl className="mt-6 grid flex-1 grid-cols-2 content-center gap-x-6 gap-y-8">
                        {FAKTA.map((f) => (
                            <div key={f.label}>
                                <dt className="text-3xl font-bold text-accent-text sm:text-4xl">{f.angka}</dt>
                                <dd className="mt-2 text-sm leading-6 text-ink-muted">{f.label}</dd>
                            </div>
                        ))}
                    </dl>
                    <p className="mt-8 border-t border-line pt-5 text-sm leading-6 text-ink-subtle">
                        Skor ini sengaja diukur dengan cara yang ketat supaya jujur. Model masih bisa keliru,
                        jadi baca juga bagian keterbatasan di halaman Tentang.
                    </p>
                </div>
            </div>
        </section>
    )
}
