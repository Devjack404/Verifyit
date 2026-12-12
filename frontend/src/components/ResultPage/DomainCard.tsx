import { useState } from "react";
import { CheckIcon, CopyIcon } from "../icons/Icons";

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
    const [tersalin, setTersalin] = useState(false);

    const salin = async () => {
        try {
            await navigator.clipboard.writeText(url);
            setTersalin(true);
            setTimeout(() => setTersalin(false), 2000);
        } catch {
            // Browser menolak akses clipboard; abaikan saja
        }
    };

    return (
        <div className="flex w-full flex-wrap items-start justify-between gap-4">
            <div className="min-w-0">
                <h1 className="text-2xl [overflow-wrap:anywhere] font-bold text-ink lg:text-3xl">{ambilHost(url)}</h1>
                {url !== ambilHost(url) && (
                    <p className="mt-1 text-sm text-ink-subtle [overflow-wrap:anywhere]">{url}</p>
                )}
                <p className="mt-1 text-sm text-ink-subtle">Dianalisis: {dateTime}</p>
            </div>

            <button
                type="button"
                onClick={salin}
                className="flex shrink-0 items-center gap-2 rounded-full border border-line px-5 py-2 text-sm text-ink-muted hover:bg-surface-2"
            >
                {tersalin ? <CheckIcon className="h-4 w-4 text-safe" /> : <CopyIcon className="h-4 w-4" />}
                {tersalin ? "URL disalin" : "Salin URL"}
            </button>
        </div>
    )
}
