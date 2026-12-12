import { useState } from "react";
import { CheckIcon, CopyIcon } from "../icons/Icons";

interface DomaincardProps{
    url : string;
    dateTime : string;
}

export function ambilHost(url : string){
    try {
        return new URL(url.includes("//") ? url : "https://" + url).hostname;
    } catch {
        return url;
    }
}

// Nama domain, URL lengkap, waktu analisis, dan tombol salin kecil (ikon saja).
export default function DomainCard ({url, dateTime} : DomaincardProps){
    const [tersalin, setTersalin] = useState(false);
    const host = ambilHost(url);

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
        <div className="min-w-0">
            <div className="flex items-center gap-1">
                <p className="min-w-0 text-lg font-semibold text-ink [overflow-wrap:anywhere]">{host}</p>
                <button
                    type="button"
                    onClick={salin}
                    aria-label={tersalin ? "URL disalin" : "Salin URL"}
                    title={tersalin ? "URL disalin" : "Salin URL"}
                    className="shrink-0 rounded-md p-1.5 text-ink-subtle hover:bg-surface-2 hover:text-ink"
                >
                    {tersalin ? <CheckIcon className="h-4 w-4 text-safe" /> : <CopyIcon className="h-4 w-4" />}
                </button>
                <span className="sr-only" aria-live="polite">{tersalin ? "URL disalin" : ""}</span>
            </div>
            {url !== host && (
                <p className="text-sm text-ink-subtle [overflow-wrap:anywhere]">{url}</p>
            )}
            <p className="text-sm text-ink-subtle">Dianalisis: {dateTime}</p>
        </div>
    )
}
