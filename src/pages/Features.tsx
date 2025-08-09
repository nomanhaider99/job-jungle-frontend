import Footer from "@/components/layouts/Footer"
import Navbar from "@/components/layouts/Navbar"
import { GridPattern } from "@/components/magicui/grid-pattern"
import { Features } from "@/components/ui/features"
import { cn } from "@/lib/utils"

const FeaturesPage = () => {
    return (
        <div className="w-full flex flex-col justify-between">
            <div className="w-full flex flex-col justify-between">
                <Navbar />
                <div
                    className="md:px-20 px-6 py-6 flex flex-col gap-3 translate-y-[50px]"
                >
                    <div className="md:text-[4rem] text-[3rem] font-semibold tracking-tight leading-none">Features We Help With</div>
                    <Features />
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

export default FeaturesPage