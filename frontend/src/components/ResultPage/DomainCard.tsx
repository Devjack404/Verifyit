import ShieldIcon from "../icons/ShieldIcon"

interface DomaincardProps{
    url : string;
    dateTime : string;
}

function ambilHost(url : string){
    try {
        return new URL(url.includes("//") ? url : "https://" + url).hostname;
    } catch {
        return url;
    }
}

export default function DomainCard ({url, dateTime} : DomaincardProps){
    return (
        <div className="flex w-full items-start justify-between bg-gray-50 ">
            {/* Left */}
            <div>
                <h2 className="text-3xl font-bold">{ambilHost(url)}</h2>

                <p className="mt-2 text-sm text-gray-500">Analysis Date : {dateTime}</p> 
            </div>

            {/* Right */}
            <div className="flex gap-3">
                <button className="rounded-full flex gap-2 border px-7 py-3 text-sm hover:bg-gray-100">
                    <ShieldIcon />
                    Share
                </button>           

                <button className="rounded-full flex gap-2 border px-7 py-3 text-sm hover:bg-gray-100">
                    <ShieldIcon />
                    Copy Link
                </button>
            </div>
            
        </div>
    )
}