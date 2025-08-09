import Footer from "@/components/layouts/Footer"
import Navbar from "@/components/layouts/Navbar"
import { GridPattern } from "@/components/magicui/grid-pattern"
import ContactForm from "@/components/ui/contact-form"
import { cn } from "@/lib/utils"

const Contact = () => {
    return (
        <div className="w-full h-screen flex flex-col justify-between">
            <div className="w-full h-screen flex flex-col justify-between">
                <Navbar />
                <div
                    className="md:px-20 px-6 py-6 translate-y-[50px]"
                >
                    <ContactForm />
                </div>
                <Footer />
                <div className="absolute flex w-full h-screen size-full items-center justify-center overflow-hidden bg-background p-20 opacity-70 -z-10">
                    <GridPattern
                        width={25}
                        height={25}
                        x={-1}
                        y={-1}
                        className={cn(
                            "[mask-image:linear-gradient(to_bottom_right,white,transparent,transparent)] ",
                        )}
                    />
                </div>
            </div>
        </div>
    )
}

export default Contact