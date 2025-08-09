import { CalendarIcon, FileTextIcon } from "@radix-ui/react-icons";
import { BellIcon, Share2Icon } from "lucide-react";

import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { BentoCard, BentoGrid } from "@/components/magicui/bento-grid";
import { Marquee } from "@/components/magicui/marquee";
import { AnimatedBeamRealTimeTracking } from "./animated-beam-demo";
import { GridPattern } from "../magicui/grid-pattern";
import { AnimatedBeamConnection } from "./animated-beam-connection";

const files = [
    {
        name: "Frontend Developer",
        body: "Build and maintain user-facing features using React and Tailwind CSS. Work closely with design and backend teams.",
    },
    {
        name: "Backend Developer",
        body: "Develop scalable APIs and manage databases using Node.js and MongoDB. Ensure high performance and responsiveness.",
    },
    {
        name: "UI/UX Designer",
        body: "Design clean, modern interfaces with a strong focus on user experience. Collaborate with product and engineering teams.",
    },
    {
        name: "Product Manager",
        body: "Lead the product lifecycle from idea to launch. Define roadmap, gather requirements, and coordinate with cross-functional teams.",
    },
    {
        name: "Full Stack Engineer",
        body: "Work on both frontend and backend tasks. Build end-to-end features and ensure seamless integration between systems.",
    },
];


const features = [
    {
        Icon: FileTextIcon,
        name: "Smart Job Matching",
        description: "Get personalized job recommendations based on your skills and interests.",
        href: "#",
        cta: "Learn more",
        className: "col-span-3 lg:col-span-1",
        background: (
            <Marquee
                pauseOnHover
                className="absolute top-10 [--duration:20s] [mask-image:linear-gradient(to_top,transparent_40%,#000_100%)]"
            >
                {files.map((f, idx) => (
                    <figure
                        key={idx}
                        className={cn(
                            "relative w-32 cursor-pointer overflow-hidden rounded-xl border p-4",
                            "border-gray-950/[.1] bg-gray-950/[.01] hover:bg-gray-950/[.05]",
                            "dark:border-gray-50/[.1] dark:bg-gray-50/[.10] dark:hover:bg-gray-50/[.15]",
                            "transform-gpu blur-[1px] transition-all duration-300 ease-out hover:blur-none",
                        )}
                    >
                        <div className="flex flex-row items-center gap-2">
                            <div className="flex flex-col">
                                <figcaption className="text-sm font-medium dark:text-white ">
                                    {f.name}
                                </figcaption>
                            </div>
                        </div>
                        <blockquote className="mt-2 text-xs">{f.body}</blockquote>
                    </figure>
                ))}
            </Marquee>
        ),
    },
    {
        Icon: BellIcon,
        name: "Real-Time Alerts",
        description: "Stay updated with instant notifications for new job posts and application status.",
        href: "#",
        cta: "Learn more",
        className: "col-span-3 lg:col-span-2",
        background: (
            <div className="w-full flex justify-center items-center">
                <AnimatedBeamRealTimeTracking />
                <div className="w-full h-full absolute">
                    <GridPattern
                        width={25}
                        height={25}
                        x={-1}
                        y={-1}
                        className={cn(
                            "[mask-image:linear-gradient(to_bottom_right,white,transparent,transparent)] bg-green-700/20",
                        )}
                    />
                </div>
            </div>
        ),
    },
    {
        Icon: Share2Icon,
        name: "Easy Employer Connection",
        description: "Chat directly with recruiters and build strong professional relationships.",
        href: "#",
        cta: "Learn more",
        className: "col-span-3 lg:col-span-2",
        background: (
            <div className="w-full flex justify-center items-center">
                <AnimatedBeamConnection />
                <div className="w-full h-full absolute">
                    <GridPattern
                        width={25}
                        height={25}
                        x={-1}
                        y={-1}
                        className={cn(
                            "[mask-image:linear-gradient(to_bottom_right,white,transparent,transparent)]",
                        )}
                    />
                </div>
            </div>
        ),
    },
    {
        Icon: CalendarIcon,
        name: "Track Applications",
        description: "Use the built-in calendar to manage deadlines and interviews with ease.",
        className: "col-span-3 lg:col-span-1",
        href: "#",
        cta: "Learn more",
        background: (
            <Calendar
                mode="single"
                selected={new Date(2022, 4, 11, 0, 0, 0)}
                className="absolute right-0 top-10 origin-top scale-75 rounded-md border transition-all duration-300 ease-out [mask-image:linear-gradient(to_top,transparent_40%,#000_100%)] group-hover:scale-90"
            />
        ),
    },
];


export function Features() {
    return (
        <BentoGrid>
            {features.map((feature, idx) => (
                <BentoCard key={idx} {...feature} />
            ))}
        </BentoGrid>
    );
}
