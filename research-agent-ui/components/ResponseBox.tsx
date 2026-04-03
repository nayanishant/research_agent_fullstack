import { Response } from "@/lib/interface/response-box.interface";
import { User, Sparkles, AlertCircle } from "lucide-react";

export default function ResponseBox({ role, content, error }: Response) {
  if (error) {
    return (
      <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50/50 p-4 text-sm text-red-700 shadow-sm dark:border-red-900/50 dark:bg-red-950/20 dark:text-red-400">
        <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-red-500 dark:text-red-400" />
        <div className="leading-relaxed">{error}</div>
      </div>
    );
  }

  const isUser = role === "user";

  return (
    <div className={`flex w-full gap-4 ${isUser ? "flex-row-reverse" : "flex-row"} mb-6`}>
      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border shadow-sm ${
          isUser
            ? "border-blue-200 bg-blue-50 text-blue-600 dark:border-blue-900/50 dark:bg-blue-950/50 dark:text-blue-400"
            : "border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400"
        }`}
      >
        {isUser ? <User className="h-5 w-5" /> : <Sparkles className="h-5 w-5 text-blue-500" />}
      </div>
      
      <div
        className={`max-w-[85%] sm:max-w-[75%] rounded-2xl px-5 py-3.5 text-base leading-relaxed shadow-sm ${
          isUser
            ? "bg-blue-600 text-white rounded-tr-sm dark:bg-blue-600"
            : "border border-zinc-200 bg-white text-zinc-900 rounded-tl-sm dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
        }`}
      >
        {content}
      </div>
    </div>
  );
}
