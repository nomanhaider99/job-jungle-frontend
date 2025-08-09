import { GridPattern } from "@/components/magicui/grid-pattern"
import SigninForm from "@/components/ui/signin-form"
import { cn } from "@/lib/utils"

const Signin = () => {
  return (
    <div className="w-full h-screen flex justify-center items-center md:px-0 px-6">
        <SigninForm />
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

export default Signin