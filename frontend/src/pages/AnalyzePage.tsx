import SearchBar from "../components/SearchBar/SearchBar";

export default function analyzePage(){
    return (
        <div>
            <main className="flex flex-1 flex-col items-center px-6 pt-20">
                <h1 className="text-5xl font-bold">Analayze a Website</h1>

                <p className="mt-4 max-w-2xl text-center text-gray-600">
                  Stay one step ahead of digital threats. Enter a URL below to receive an instant
                  security appraisal and browse with confidence.
                </p>

                <div className="mt-15">
                  <SearchBar />
                </div>

                <p className="mt-4 max-w-2xl text-center text-sm text-gray-500">
                  🔒 URL yang Anda masukkan <b>tidak disimpan</b> dan <b>tidak dikunjungi</b>. Aplikasi
                  hanya membaca teks URL untuk menghitung hasilnya.
                </p>
            </main>
        </div>
    );
}