import { InteractiveHoverButton } from "@/components/magicui/interactive-hover-button";
import MobileNavbar from "../ui/mobile-nav";
import { NavLink } from "react-router";

const Navbar = () => {
    return (
        <div className="w-full fixed bg-zinc-50/60 border-[1px] border-zinc-200/35 z-10 flex justify-between items-center py-4 md:px-20 px-6">
            <div className="flex items-center gap-16">
                <NavLink to={'/'}><div className="text-3xl font-medium">JobJungle</div></NavLink>
                <div className="md:flex hidden items-center gap-8">
                    <a href="/">Home</a>
                    <a href="/features">Features</a>
                    <a href="/contact">Contact Us</a>
                    <a href="/dashboard">Dashboard</a>
                </div>
            </div>
            <div className="md:flex hidden items-center gap-3">
                <NavLink to={'/signup'}><InteractiveHoverButton className="hover:bg-black hover:text-white">Get Started</InteractiveHoverButton></NavLink>
                <NavLink to={'/signin'}><InteractiveHoverButton className="hover:bg-white  hover:text-black bg-zinc-800 text-zinc-100">Login</InteractiveHoverButton></NavLink>
            </div>
            <div className="md:hidden block">
                <MobileNavbar />
            </div>
        </div>
    )
}

export default Navbar