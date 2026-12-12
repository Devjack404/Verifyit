import FooterLinks from "./FooterLinks";
import Logo from "../Navbar/Logo";

export default function Footer() {
    return (
        <footer className="border-t border-line bg-bg">
            <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-8 py-8 md:flex-row">
                <Logo />
                <FooterLinks />
                <p className="text-sm text-ink-subtle">© 2026 VerifyIt XAI. Proyek mata kuliah Data Mining.</p>
            </div>
        </footer>
    );
}
