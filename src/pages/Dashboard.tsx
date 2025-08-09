import { GridPattern } from "@/components/magicui/grid-pattern"
import DashboardComponent from "@/components/ui/dashboard-component"
import { cn } from "@/lib/utils"

const Dashboard = () => {
    return (
        <div className="w-full flex flex-col justify-between">
            <DashboardComponent />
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

export default Dashboard