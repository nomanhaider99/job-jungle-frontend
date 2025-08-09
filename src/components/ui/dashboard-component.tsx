import { jobs } from "@/assets/data/jobs"
import { InteractiveHoverButton } from "../magicui/interactive-hover-button"
import JobCard from "./Job"

const DashboardComponent = () => {
    return (
        <div className="w-full h-screen flex flex-col items-center gap-3">
            <div className="w-full fixed z-10 h-20 bg-zinc-50/75 border-r-[1px] border-zinc-200/80 flex justify-between items-center p-3">
                <div className="flex items-center gap-4">
                    <div>Find Jobs</div>
                    <div>My Resume</div>
                </div>
                <div className="flex items-center gap-3">
                    <InteractiveHoverButton>Search Jobs</InteractiveHoverButton>
                </div>
            </div>
            <div className="w-full translate-y-[100px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-3">
                {jobs.map((job, index) => (
                    <JobCard key={index} {...job} />
                ))}
            </div>
        </div>
    )
}

export default DashboardComponent