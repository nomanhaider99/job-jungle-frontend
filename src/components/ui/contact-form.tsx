import { InteractiveHoverButton } from "../magicui/interactive-hover-button"
import { Checkbox } from "./checkbox";
import { Input } from "./input"
import { Label } from "./label"
import { Textarea } from "./textarea";

const ContactForm = () => {
    const jobCategories = [
        "Software Development",
        "Design & Creative",
        "Marketing & Sales",
        "Customer Support",
        "Project Management",
        "Data Science & Analytics"
    ];

    return (
        <div className="w-full flex md:flex-row flex-col justify-between gap-5">
            {/* Left */}
            <div className="md:w-1/2 w-full flex flex-col gap-4">
                <div className="flex flex-col gap-2 tracking-tight">
                    <div className="md:text-[4rem] text-[3rem]">Let's Get In Touch</div>
                    <div className="text-zinc-700">Lorem ipsum dolor sit amet consectetur adipisicing elit. Odio quibusdam voluptate autem cumque accusamus velit!</div>
                </div>
                <div>
                    <div>Or just reach out manually to</div>
                    <div className="text-green-700 font-medium">info@jobjungle.com</div>
                </div>
            </div>
            {/* Right */}
            <div className="md:w-1/2 w-full flex flex-col gap-3">
                {/* Inputs */}
                <div className="w-full flex flex-col gap-3">
                    <div className="w-full flex md:flex-row flex-col justify-between items-center gap-2">
                        {/* Full Name */}
                        <div className="md:w-1/2 w-full flex flex-col gap-1">
                            <Label>Full Name</Label>
                            <Input placeholder="Enter your full name..." />
                        </div>
                        {/* Email Address */}
                        <div className="md:w-1/2 w-full flex flex-col gap-1">
                            <Label>Email Address</Label>
                            <Input
                                placeholder="Enter your email address..."
                                type="email"
                            />
                        </div>
                    </div>
                    <div className="w-full flex md:flex-row flex-col justify-between items-center gap-2">
                        {/* Phone Number */}
                        <div className="md:w-1/2 w-full flex flex-col gap-1">
                            <Label>Phone Number</Label>
                            <Input
                                placeholder="Enter your phone number..."
                                type="tel"
                            />
                        </div>
                        {/* Job Position */}
                        <div className="md:w-1/2 w-full flex flex-col gap-1">
                            <Label>Job Position</Label>
                            <Input
                                placeholder="Enter your job poistion..."
                                type="email"
                            />
                        </div>
                    </div>
                    <div className="flex flex-col gap-1">
                        <Label>Choose Our Services</Label>
                        <div className="grid md:grid-cols-3 grid-cols-1 gap-3">
                            {
                                jobCategories.map((item, index) => (
                                    <div 
                                        key={index}
                                        className="flex items-center gap-2"
                                    >
                                        <div className="cursor-pointer"><Checkbox className="cursor-pointer" /></div>
                                        <div>{item}</div>
                                    </div>
                                ))
                            }
                        </div>
                    </div>
                    <div className="flex flex-col gap-1">
                        <Label>Message</Label>
                        <Textarea className="min-h-[200px]" placeholder="ENter your detailed message here..." />
                    </div>
                </div>
                {/* Button */}
                <div>
                    <InteractiveHoverButton className="md:w-1/2 w-full">Submit Form</InteractiveHoverButton>
                </div>
            </div>
        </div>
    )
}

export default ContactForm