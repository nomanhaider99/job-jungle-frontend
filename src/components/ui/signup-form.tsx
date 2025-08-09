"use client";

import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MagicCard } from "@/components/magicui/magic-card";
import { useTheme } from "next-themes";
import { NavLink } from "react-router-dom";
import { useForm } from 'react-hook-form';

interface Inputs {
    fullName: string,
    email: string,
    password: string
}

export default function SignupForm() {
    const { theme } = useTheme();
    const { handleSubmit, register } = useForm<Inputs>();

    const submitForm = (data: Inputs) => console.log(data);

    return (
        <Card className="p-0 max-w-lg w-full shadow-none border-none">
            <MagicCard
                gradientColor={theme === "dark" ? "#262626" : "#D9D9D955"}
                className="p-0"
            >
                <form onSubmit={handleSubmit(submitForm)}>
                    <CardHeader className="border-b border-border p-4 [.border-b]:pb-4">
                        <CardTitle className="text-2xl">SignUp</CardTitle>
                        <CardDescription>
                            Enter your credentials to create your account.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="p-4">
                        <div className="grid gap-3">
                            <div className="grid gap-2">
                                <Label htmlFor="email">Full Name</Label>
                                <Input {...register('fullName')} id="fullname" type="text" placeholder="Your Name" />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="email">Email</Label>
                                <Input {...register('email')} id="email" type="email" placeholder="name@example.com" />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="password">Password</Label>
                                <Input {...register('password')} id="password" type="password" placeholder="********" />
                            </div>
                        </div>
                    </CardContent>
                    <CardFooter className="p-4 border-t border-border [.border-t]:pt-4 flex flex-col gap-3">
                        <Button type="submit" className="w-full cursor-pointer">Sign Up</Button>
                        <div>If You Already have created an account? <NavLink to={'/signin'}><span className="font-medium text-green-700 cursor-pointer">Login Here</span></NavLink></div>
                    </CardFooter>
                </form>
            </MagicCard>
        </Card>
    );
}
