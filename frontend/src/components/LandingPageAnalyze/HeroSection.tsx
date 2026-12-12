import SearchBar from "../SearchBar/SearchBar"
import HeroIllustration from "./HeroIllustration"

export default function HeroSection () {
    return (
        <section className="bg-gray-50 px-6 py-14 lg:py-20">
            <div className="mx-auto flex max-w-6xl flex-col items-center gap-12 lg:flex-row">

                <div className="flex-1">
                    <h1 className="text-4xl font-bold leading-tight text-gray-900 lg:text-5xl">
                        Cek URL phishing, lengkap dengan alasannya
                    </h1>
                    <p className="mt-5 max-w-xl text-lg leading-8 text-gray-600">
                        VerifyIt XAI menebak apakah sebuah URL phishing dari teks alamatnya saja, lalu
                        menunjukkan ciri mana yang membuat model curiga.
                    </p>

                    <div className="mt-8">
                        <SearchBar />
                    </div>
                    <p className="mt-3 text-sm text-gray-500">
                        URL tidak disimpan dan websitenya tidak dibuka.
                    </p>
                </div>

                <div className="w-full max-w-md flex-1">
                    <HeroIllustration />
                </div>
            </div>
       </section>
  )
}
