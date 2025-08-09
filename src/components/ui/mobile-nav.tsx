import { useState } from "react"
import { InteractiveHoverButton } from "../magicui/interactive-hover-button"

const MobileNavbar = () => {
    const [isOpened, setIsOpened] = useState<boolean>(false);
    return (
        <div className="w-full">
            <div className={`flex flex-col gap-4 transition-transform w-full h-auto text-zinc-800`}>
                <div
                    className="flex justify-end"
                    onClick={() => setIsOpened(!isOpened)}
                >
                    {
                        !isOpened ? (
                            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-menu-icon lucide-menu cursor-pointer"><path d="M4 12h16" /><path d="M4 18h16" /><path d="M4 6h16" /></svg>
                        ) : (
                            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-x-icon lucide-x cursor-pointer"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                        )
                    }
                </div>
                {isOpened && (
                    <div className={`${!isOpened ? 'translate-x-[200px]' : 'translate-x-0'} flex flex-col items-start justify-between`}>
                        <div className="text-3xl font-medium">JobJungle</div>
                        <div className="flex flex-col items-center gap-8">
                            <div>Home</div>
                            <div>Features</div>
                            <div>Policies</div>
                            <div>Contact Us</div>
                        </div>
                        <div className="flex flex-col gap-2">
                            <InteractiveHoverButton className="hover:bg-black hover:text-white">Get Started</InteractiveHoverButton>
                            <InteractiveHoverButton className="hover:bg-white hover:text-black bg-zinc-800 text-zinc-100">Login</InteractiveHoverButton>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

export default MobileNavbar