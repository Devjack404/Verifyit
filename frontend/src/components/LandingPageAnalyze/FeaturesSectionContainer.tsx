import { features } from "./features.data";
import FeaturesCard from "./FeaturesCard";

export default function FeaturesSectionContainer () {
    return (
        <section className="bg-white py-20">
            <div className="mx-auto max-w-6xl px-6">
                <h2 className="mb-12 text-center text-3xl font-bold text-gray-900">
                    Apa yang dilakukan VerifyIt XAI
                </h2>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-6">
                    {features.map((feature) => (
                        <FeaturesCard key={feature.title} feature={feature} />
                    ))}
                </div>
            </div>
        </section>
   )
}
