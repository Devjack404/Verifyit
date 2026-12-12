import SearchBar from "../SearchBar/SearchBar"
import HeroIllustration from "./HeroIllustration"
import HeroCanvasBackground from "./HeroCanvasBackground"
import { TypewriterEffect } from "../ui/typewriter-effect"

// Judul hero diketik huruf per huruf; kata "alasannya" diberi warna aksen
const JUDUL = [
    { text: "Cek", className: "text-white" },
    { text: "URL", className: "text-white" },
    { text: "phishing,", className: "text-white" },
    { text: "lihat", className: "text-white" },
    { text: "alasannya", className: "text-accent-text" },
]

export default function HeroSection () {
    return (
        <HeroCanvasBackground>
            <div className="mx-auto flex max-w-6xl flex-col gap-12 lg:flex-row lg:items-center px-6 py-16 lg:py-24">

                <div className="w-full min-w-0 flex-1">
                    <h1>
                        {/* Teks lengkap untuk pembaca layar; versi animasi di bawah disembunyikan dari mereka */}
                        <span className="sr-only">Cek URL phishing, lihat alasannya</span>
                        <TypewriterEffect
                            words={JUDUL}
                            className="text-left text-4xl leading-tight lg:text-5xl"
                            cursorClassName="h-8 bg-accent-text align-[-0.15em] lg:h-10"
                        />
                    </h1>
                    <p className="mt-5 max-w-xl text-lg leading-8 text-ink-muted">
                        Tempel URL. Model menilai phishing atau aman, lalu menunjukkan alasannya.
                    </p>

                    <div className="mt-8">
                        <SearchBar />
                    </div>
                    <p className="mt-3 text-sm text-ink-subtle">
                        URL tidak disimpan dan tidak dibuka.
                    </p>
                </div>

                <div className="mx-auto w-full max-w-md flex-1">
                    <HeroIllustration />
                </div>
            </div>
       </HeroCanvasBackground>
  )
}
