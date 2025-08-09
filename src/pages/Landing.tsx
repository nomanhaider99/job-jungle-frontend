import { GridPattern } from "@/components/magicui/grid-pattern"
import Navbar from "../components/layouts/Navbar"
import { cn } from "@/lib/utils"
import Hero from "@/components/ui/Hero"
import Footer from "@/components/layouts/Footer"

const Landing = () => {
  return (
    <div className="w-full flex flex-col justify-between">
      <Navbar />
      <Hero />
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
  )
}

export default Landing