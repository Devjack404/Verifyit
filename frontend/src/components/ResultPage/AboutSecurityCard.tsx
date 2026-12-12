import type { ReactNode } from "react";
import { Link } from "react-router-dom";

type AboutSecurityCardProps = {
    icon: ReactNode;
    title: string;
    description: string;
};

export default function AboutSecurityCard({ icon, title, description }: AboutSecurityCardProps) {
    return (
        <Link
            to="/about"
            className="group flex h-full flex-col rounded-2xl bg-white p-8 shadow-sm ring-1 ring-gray-200 hover:ring-blue-700"
        >
            <div className="text-blue-800">{icon}</div>
            <h3 className="mt-4 text-lg font-semibold text-gray-900">{title}</h3>
            <p className="mt-2 flex-1 leading-7 text-gray-600">{description}</p>
            <span className="mt-6 font-medium text-blue-800 group-hover:underline">Baca di halaman Tentang</span>
        </Link>
    );
}
