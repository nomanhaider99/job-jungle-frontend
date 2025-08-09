import { InteractiveHoverButton } from "../magicui/interactive-hover-button"
import { Features } from "./features"
import { SuccessStories } from "./success-stories"

const Hero = () => {
  return (
    <div className="w-full flex flex-col gap-5 items-center text-center tracking-tight md:px-24 px-6 py-6 translate-y-20">
        <div className="md:text-[4.5rem] text-[3.2rem] font-semibold leading-none">Explore better opportunities, apply with ease, and land your dream job.</div>
        <div className="text-zinc-700">JobJungle helps you discover the right opportunities, connect with top employers, and grow your career — all in one smart, simple platform.</div>
        <div className="flex justify-center items-center gap-4">
            <InteractiveHoverButton className="bg-zinc-900 text-zinc-50">Explore Our Platform</InteractiveHoverButton>
            <InteractiveHoverButton>Apply For Jobs</InteractiveHoverButton>
        </div>
        {/* <div className="w-full h-10 bg-green-800 rounded-t-2xl blur-[5vw]"></div> */}
        <Features />
        <div className="w-full flex flex-col gap-4 md:px-40 px-6">
            <div className="text-[3rem] tracking-tight font-semibold">Success Stories</div>
            <div className="py-10">
                <SuccessStories />
            </div>
        </div>
    </div>
  )
}

export default Hero