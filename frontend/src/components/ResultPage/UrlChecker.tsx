import SearchBar from "../SearchBar/SearchBar";

export default function UrlChecker (){
    return (
        <div className="flex w-full flex-col gap-6 rounded-2xl bg-gray-200 p-6 lg:flex-row lg:items-center lg:justify-between lg:p-10">
            <div>
                <h2 className="text-2xl font-bold text-gray-900">Cek URL lain</h2>
                <p className="mt-2 text-gray-600">Tempel alamat lain untuk dianalisis.</p>
            </div>

            <div className="w-full lg:max-w-2xl">
                <SearchBar />
            </div>
        </div>
    );
}
