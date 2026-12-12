import Logo from "./Logo";
import NavActions from "./NavbarActions";
import NavLinks from "./NavLinks";



export default function Navbar(){
    return (
        <nav className="sticky top-0 z-50 border-b border-line bg-bg/90 backdrop-blur">
            <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-8">
                <Logo />

                <div className="flex items-center gap-6 sm:gap-10">
                    <NavLinks />
                    <NavActions />
                </div>
            </div>
        </nav>
    );
}



