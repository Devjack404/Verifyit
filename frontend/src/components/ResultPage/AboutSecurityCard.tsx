import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { GlowBorder } from "../ui/glowing-effect";

type AboutSecurityCardProps = {
    icon: ReactNode;
    title: string;
    description: string;
};

export default function AboutSecurityCard({ icon, title, description }: AboutSecurityCardProps) {
    return (
        <Link
            to="/about"
            className="group relative flex h-full flex-col rounded-2xl bg-surface p-8 ring-1 ring-line"
        >
            <GlowBorder />
            <div className="text-accent-text">{icon}</div>
            <h3 className="mt-4 text-lg font-semibold text-ink">{title}</h3>
            <p className="mt-2 flex-1 leading-7 text-ink-muted">{description}</p>
            <span className="mt-6 font-medium text-accent-text group-hover:underline">Baca di halaman Tentang</span>
        </Link>
    );
}
