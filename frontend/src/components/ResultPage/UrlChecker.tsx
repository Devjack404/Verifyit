import SearchBar from "../SearchBar/SearchBar";

export default function UrlChecker (){
    return (
        <div className="flex w-full flex-col gap-6 rounded-2xl border border-line bg-surface p-5 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
                <h2 className="text-2xl font-bold text-ink">Cek URL lain</h2>
                <p className="mt-2 text-ink-muted">Tempel alamat lain untuk dianalisis.</p>
            </div>

            <div className="w-full lg:max-w-2xl">
                <SearchBar inputId="url-input-hasil" />
            </div>
        </div>
    );
}
