const Footer = () => {
    return (
        <div className="w-full flex md:flex-row flex-col justify-between md:items-center items-start md:px-20 px-6 py-6 md:gap-0 gap-8 translate-y-[50px] bg-zinc-50 border-[1px] border-zinc-500/10">
            <div className="md:w-[25%] w-full flex flex-col gap-3">
                <div>
                    <div className="text-2xl font-medium">JobJungle</div>
                    <div className="text-zinc-700">Your career partner</div>
                </div>
                <div className="tracking-tight text-zinc-800">Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero beatae deleniti sunt esse, doloremque quam doloribus iure dolore.</div>
                <div className="font-medium">© all rights reserved.</div>
            </div>
            <div className="md:w-[50%] w-full flex md:flex-row flex-col md:justify-between justify-start md:items-center items-start md:px-16 px-0">
                <div className="flex flex-col gap-3">
                    <div>Careers</div>
                    <div className="text-sm font-light">
                        <div>Developers</div>
                        <div>Engineers</div>
                        <div>Technicians</div>
                        <div>Designers</div>
                        <div>Product Managers</div>
                        <div>System Designers</div>
                    </div>
                </div>
                <div className="flex flex-col gap-3">
                    <div>Company</div>
                    <div className="text-sm font-light">
                        <div>About Us</div>
                        <div>Our Team</div>
                        <div>Careers</div>
                        <div>Press</div>
                        <div>Blog</div>
                        <div>Contact</div>
                    </div>
                </div>
                <div className="flex flex-col gap-3">
                    <div>Support</div>
                    <div className="text-sm font-light">
                        <div>Help Center</div>
                        <div>FAQs</div>
                        <div>Community</div>
                        <div>Report an Issue</div>
                        <div>Live Chat</div>
                        <div>Documentation</div>
                    </div>
                </div>
            </div>
            <div className="md:w-[25%] w-full flex flex-col md:items-center items-start gap-3 tracking-tight">
                <div><span className="font-medium">+021 111 222 333 444 56</span></div>
                <div><span className="font-medium">info@jobjungle.com</span></div>
                <div className="flex justify-center items-center gap-6">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-instagram-icon lucide-instagram"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-linkedin-icon lucide-linkedin"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-twitter-icon lucide-twitter"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" /></svg>
                </div>
            </div>
        </div>
    )
}

export default Footer