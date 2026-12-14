import { XIcon } from "../icons/Icons";

type ClearButtonProps = {
    onClick: () => void;
}

export default function ClearButton ({onClick}: ClearButtonProps) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-label="Hapus URL"
            title="Hapus URL"
            className="shrink-0 rounded-full p-2 text-ink-subtle hover:bg-surface-2 hover:text-ink"
        >
            <XIcon className="h-4 w-4" />
        </button>
    );
}
