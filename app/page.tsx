"use client";

import { SessionProvider } from "next-auth/react";
import LoginButton from "@/components/LoginButton";
import InviteCode from "@/components/InviteCode";

export default function Home() {
  return (
    <SessionProvider>
      <div className="min-h-screen bg-gradient-to-b from-pink-100 to-white">
        <div className="container mx-auto py-16 px-4">
          <div className="text-center mb-10">
            <h1 className="text-5xl font-bold text-pink-800 mb-4">
              {process.env.NEXT_PUBLIC_APP_NAME || "Discord Poker Event"}
            </h1>
            <p className="text-pink-600 text-lg">
              Login with your Discord account to receive invite code for poker event
            </p>
          </div>
          
          <div className="flex justify-center mb-8">
            <LoginButton />
          </div>
          
          <InviteCode />
          
          <footer className="mt-16 text-center text-pink-400 text-sm">
            <p>&copy; {new Date().getFullYear()} stepaks development</p>
          </footer>
        </div>
      </div>
    </SessionProvider>
  );
}
