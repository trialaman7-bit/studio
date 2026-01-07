'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth, useFirestore, useUser } from "@/firebase";
import { initiateEmailSignIn, initiateGoogleSignIn } from "@/firebase/non-blocking-login";
import { setDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { doc } from "firebase/firestore";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import Image from 'next/image';
import Link from "next/link";

const GoogleIcon = () => (
    <svg className="mr-2 h-4 w-4" viewBox="0 0 48 48">
        <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039L38.802 12.66A19.953 19.953 0 0 0 24 4C12.955 4 4 12.955 4 24s8.955 20 20 20s20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z" />
        <path fill="#FF3D00" d="m6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039L38.802 12.66A19.953 19.953 0 0 0 24 4C16.318 4 9.656 8.337 6.306 14.691z" />
        <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A11.91 11.91 0 0 1 24 36c-6.627 0-12-5.373-12-12h-8c0 11.045 8.955 20 20 20z" />
        <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571l6.19 5.238C42.043 36.152 44 30.65 44 24c0-1.341-.138-2.65-.389-3.917z" />
    </svg>
);

export default function LoginPage() {
    const router = useRouter();
    const auth = useAuth();
    const firestore = useFirestore();
    const { user, isUserLoading } = useUser();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    
    // This effect runs when the user's auth state changes.
    useEffect(() => {
        if (!isUserLoading && user && firestore) {
            // User is logged in.
            // 1. Save user data to Firestore. This is an "upsert" operation.
            const userRef = doc(firestore, "users", user.uid);
            const userData = {
                id: user.uid,
                email: user.email,
                firstName: user.displayName?.split(' ')[0] ?? '',
                lastName: user.displayName?.split(' ')[1] ?? '',
                // Add other fields as needed, potentially from a fuller profile form
            };
            // Use non-blocking write. We don't need to wait for this to finish
            // before redirecting the user.
            setDocumentNonBlocking(userRef, userData, { merge: true });

            // 2. Redirect to the dashboard.
            router.push('/dashboard');
        }
    }, [user, isUserLoading, router, firestore]);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (auth) {
            initiateEmailSignIn(auth, email, password);
        }
    };

    const handleGoogleSignIn = () => {
        if (auth) {
            initiateGoogleSignIn(auth);
        }
    }

    // While the initial user state is being determined OR if a user object exists
    // (which means a redirect is imminent), show a loader. This prevents a "flash"
    // of the login form.
    if (isUserLoading || user) {
        return <div className="flex items-center justify-center min-h-[calc(100vh-8rem)]">Loading...</div>;
    }
    
    // Only show the login form if we're done loading and there is no user.
    return (
        <div className="flex items-center justify-center min-h-[calc(100vh-8rem)] bg-background p-4">
            <Card className="w-full max-w-sm">
                <CardHeader className="text-center">
                    <div className="flex justify-center mb-4">
                        <Image src="/martlogo.png" alt="ShahdolMart Logo" width={576} height={288} className="object-contain h-72" />
                    </div>
                    <CardTitle className="font-headline text-3xl">Welcome Back</CardTitle>
                    <CardDescription>Log in to access your ShahdolMart dashboard</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                    <form onSubmit={handleLogin}>
                        <div className="grid w-full items-center gap-4">
                            <div className="flex flex-col space-y-1.5">
                                <Label htmlFor="email">Email</Label>
                                <Input id="email" type="email" placeholder="you@example.com" required value={email} onChange={(e) => setEmail(e.target.value)} />
                            </div>
                            <div className="flex flex-col space-y-1.5">
                                <Label htmlFor="password">Password</Label>
                                <Input id="password" type="password" placeholder="••••••••" required value={password} onChange={(e) => setPassword(e.target.value)} />
                            </div>
                            <Button className="w-full" type="submit">Login</Button>
                        </div>
                    </form>
                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-background px-2 text-muted-foreground">
                                Or continue with
                            </span>
                        </div>
                    </div>
                    <Button variant="outline" className="w-full" onClick={handleGoogleSignIn}>
                        <GoogleIcon />
                        Google
                    </Button>
                </CardContent>
                <CardFooter className="flex flex-col gap-4">
                    <p className="text-xs text-center text-muted-foreground">
                        Don&apos;t have an account?{' '}
                        <Link href="#" className="underline font-medium hover:text-primary">
                            Sign up
                        </Link>
                    </p>
                </CardFooter>
            </Card>
        </div>
    );
}
