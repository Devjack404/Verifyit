import { Link } from "react-router-dom";
import SearchBar from "../SearchBar/SearchBar";

// Penutup beranda: langsung bisa dipakai (search bar), satu aksi utama saja.
export default function CTACard() {
    return (
        <section className="border-t border-line px-6 py-20">
            <div className="mx-auto w-full max-w-2xl text-center">
                <h2 className="text-3xl font-bold text-ink">Ragu dengan sebuah link?</h2>
                <p className="mt-3 text-lg text-ink-muted">Cek dulu sebelum klik. Gratis, tanpa daftar.</p>

                <div className="mt-8 text-left">
                    <SearchBar inputId="url-input-penutup" />
                </div>

                <Link
                    to="/about"
                    className="mt-6 inline-block text-[0.9375rem] font-medium text-accent-text underline-offset-4 hover:underline"
                >
                    Pelajari cara kerjanya
                </Link>
            </div>
        </section>
    )
}
