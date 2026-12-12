import SearchBar from "../SearchBar/SearchBar"
import HeroIllustration from "./HeroIllustration"
import HeroCanvasBackground from "./HeroCanvasBackground"

export default function HeroSection () {
    return (
        <HeroCanvasBackground>
            <div className="mx-auto flex max-w-6xl flex-col gap-12 lg:flex-row lg:items-center px-6 py-16 lg:py-24">

                <div className="w-full min-w-0 flex-1">
                    <h1 className="text-4xl font-bold leading-tight text-white lg:text-5xl">
                        Cek URL phishing, lengkap dengan alasannya
                    </h1>
                    <p className="mt-5 max-w-xl text-lg leading-8 text-ink-muted">
                        VerifyIt XAI menebak apakah sebuah URL phishing dari teks alamatnya saja, lalu
                        menunjukkan ciri mana yang membuat model curiga.
                    </p>

                    <div className="mt-8">
                        <SearchBar />
                    </div>
                    <p className="mt-3 text-sm text-ink-subtle">
                        URL tidak disimpan dan websitenya tidak dibuka.
                    </p>
                </div>

                <div className="mx-auto w-full max-w-md flex-1">
                    <HeroIllustration />
                </div>
            </div>
       </HeroCanvasBackground>
  )
}
