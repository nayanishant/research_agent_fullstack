"use client";

import { signIn } from "next-auth/react";
import { BrainCircuit, Chrome } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 px-4 font-sans dark:bg-zinc-950 sm:px-6 lg:px-8">
      
      <Link href="/" className="absolute top-8 left-8 flex items-center gap-2 text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors">
        <BrainCircuit className="h-6 w-6 text-blue-600 dark:text-blue-500" />
        <span className="text-xl font-bold tracking-tight">ResearchAgent</span>
      </Link>

      <div className="w-full max-w-md space-y-8 rounded-3xl border border-zinc-200 bg-white p-10 shadow-xl dark:border-zinc-800 dark:bg-zinc-900/50">
        <div className="text-center">
          <h2 className="mt-6 text-3xl font-extrabold text-zinc-900 dark:text-white">
            Welcome back
          </h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Please sign in with your Google account to continue to Research Agent.
          </p>
        </div>

        <div className="mt-8 space-y-6">
          {/* <form
            action={async () => {
              "use server";
              const { signIn } = await import("@/auth");
              await signIn("google", { redirectTo: "/chat" });
            }}
          >
            <button
              type="submit"
              className="group relative flex w-full justify-center rounded-xl bg-white px-4 py-4 text-sm font-semibold text-zinc-900 border border-zinc-300 transition-all hover:bg-zinc-50 hover:shadow-md dark:bg-zinc-950 dark:border-zinc-700 dark:text-white dark:hover:bg-zinc-900 gap-3"
            >
              <Chrome className="h-5 w-5 text-zinc-900 dark:text-white" />
              Sign in with Google
            </button>
          </form> */}
          <button 
          className="group relative flex w-full justify-center rounded-xl bg-white px-4 py-4 text-sm font-semibold text-zinc-900 border border-zinc-300 transition-all hover:bg-zinc-50 hover:shadow-md dark:bg-zinc-950 dark:border-zinc-700 dark:text-white dark:hover:bg-zinc-900 gap-3"
          onClick={() => signIn("google", { callbackUrl: "/chat" })}>
            <Chrome className="h-5 w-5 text-zinc-900 dark:text-white" />
              Sign in with Google
          </button>

          <p className="mt-4 text-center text-xs text-zinc-500 dark:text-zinc-400">
            By signing in, you agree to our Terms of Service and Privacy Policy.
            <br />
            Signups are exclusive to Google at this time.
          </p>
        </div>
      </div>
    </div>
  );
}
