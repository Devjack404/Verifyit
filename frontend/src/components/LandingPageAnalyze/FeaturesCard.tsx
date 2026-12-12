import type { FeatureProps } from "./features.data";
import { GlowBorder } from "../ui/glowing-effect";

interface FeatureCardProps {
    feature : FeatureProps;
}

export default function FeaturesCard({
    feature,
}: FeatureCardProps) {
    return (
        <article 
            className={`relative rounded-2xl border border-line bg-surface p-6 ${feature.gridClassName}`}>
            <GlowBorder />

            <div 
                className={`mb-4 flex h-10 w-10 items-center justify-center rounded-xl ${feature.iconClassName}`}
            >
                {feature.icon}
            </div>

            <h3 className={`mb-3 text-xl font-semibold`}>
                {feature.title}
            </h3>

            <p className={`text-sm leading-6 text-ink-muted`}>
                {feature.description}
            </p>
        </article>
    );
}