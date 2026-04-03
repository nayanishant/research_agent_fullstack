import { auth } from "@/auth";
import { BrainCircuit } from "lucide-react";
import Link from "next/link";
import UserMenu from "@/components/UserMenu";
import UserSync from "@/components/UserSync";
import AuthProvider from "@/components/AuthProvider";

export default async function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  return (
    <AuthProvider session={session}>
      <div className="flex min-h-screen flex-col bg-zinc-50 font-sans dark:bg-zinc-950" suppressHydrationWarning>
        {session?.user && <UserSync user={session.user} />}
        <header className="sticky top-0 z-50 flex h-14 items-center justify-between border-b border-zinc-200 bg-white/80 px-4 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/80">
          <Link href="/" className="flex items-center gap-2">
            <BrainCircuit className="h-5 w-5 text-blue-600 dark:text-blue-500" />
            <span className="text-sm font-bold tracking-tight text-zinc-900 dark:text-white">
              ResearchAgent
            </span>
          </Link>

          {session?.user && <UserMenu user={session.user} />}
        </header>

        {children}
      </div>
    </AuthProvider>
  );
}
