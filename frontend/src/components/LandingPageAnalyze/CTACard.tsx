import { Link } from "react-router-dom";

export default function CTACard() {
    return (
        <section className="px-6 pb-20">
            <div className="mx-auto w-full max-w-5xl rounded-3xl bg-accent px-6 py-12 text-center">
                <h2 className="text-3xl font-bold text-white lg:text-4xl">Ragu dengan sebuah link?</h2>
                <p className="mx-auto mt-3 max-w-2xl text-white">
                    Periksa dulu sebelum mengklik. Gratis, tanpa daftar, dan hasilnya disertai alasan.
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                    <Link to="/analyze" className="rounded-2xl bg-surface px-6 py-3 font-semibold text-accent-text hover:bg-surface-2">
                        Analisis URL
                    </Link>
                    <Link to="/about" className="rounded-2xl border border-white/70 px-6 py-3 text-white hover:bg-white/10">
                        Pelajari cara kerjanya
                    </Link>
                </div>
            </div>
        </section>
    )
}
