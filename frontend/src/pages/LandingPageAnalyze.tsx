import HeroSectionContainer from "../components/LandingPageAnalyze/HeroSectionContainer"
import StepsSectionContainer from "../components/LandingPageAnalyze/StepsSectionContainer";
import WhyContainer from "../components/LandingPageAnalyze/WhyContainer";

// Urutan beranda: hero -> cara kerja -> yang didapat + angka model -> penutup dengan search bar.
// (Bagian "Apa yang dilakukan" digabung ke WhyCard supaya tidak mengulang isi.)
export default function LandingPageAnalyze (){
    return (
        <>
            <HeroSectionContainer />
            <StepsSectionContainer />
            <WhyContainer />
        </>
    );
}
