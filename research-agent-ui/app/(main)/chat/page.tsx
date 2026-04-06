"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useSession } from "next-auth/react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { io, Socket } from "socket.io-client";
import useChatAPIActions from "@/hooks/useChatAPIActions";
import useAuthAPIActions from "@/hooks/useAuthAPIActions";
import {
  ArrowRight,
  Sparkles,
  Globe,
  FileText,
  Library,
  Wifi,
  WifiOff,
  ChevronRight,
  AlertCircle,
  Search,
  History,
  Lightbulb,
  Zap,
  Cpu,
  ChevronDown,
} from "lucide-react";
import { WorkflowState } from "@/lib/interface/chat.interface";
import ChatReport from "@/components/ChatReport";

interface LogEntry {
  id: string;
  timestamp: string;
  message: string;
}

export default function Chat() {
  const { data: session } = useSession();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { createChatSession, getUserChats, getChatSession, updateChatSession } =
    useChatAPIActions();
  const { storeUserDetails } = useAuthAPIActions();
  const [query, setQuery] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");
  const [status, setStatus] = useState<WorkflowState>("idle");
  const [error, setError] = useState<string | null>(null);
  const [usageToday, setUsageToday] = useState<number>(0);
  const [dailyLimit, setDailyLimit] = useState<number>(2);
  const [isConnected, setIsConnected] = useState(false);
  const socketRef = useRef<Socket | null>(null);
  const isCompletingRef = useRef(false);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [summary, setSummary] = useState("");
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const [chatHistory, setChatHistory] = useState<any[]>([]);
  const [showAllHistory, setShowAllHistory] = useState(false);
  const logsEndRef = useRef<HTMLDivElement>(null);
  const [refactoredQueries, setRefactoredQueries] = useState<string[]>([]);
  const [source, setSource] = useState<string[]>([]);
  const [streamText, setStreamText] = useState<string>("");
  const summaryEndRef = useRef<HTMLDivElement>(null);
  const [researchMode, setResearchMode] = useState<"quick" | "deep">("quick");
  const [showModeDropdown, setShowModeDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const isClearingRef = useRef(false);

  useEffect(() => {
    socketRef.current = io("https://agent.nayanishant.in");
    // socketRef.current = io("http://localhost:8000");

    socketRef.current.on("connect", () => {
      setIsConnected(false);
    });

    socketRef.current.on("disconnect", () => {
      setIsConnected(false);
    });

    socketRef.current.on("room_joined", (data: any) => {
      setIsConnected(true);
    });

    socketRef.current.on("token_stream", (data: any) => {
      if (
        data.step === "summarize_scraped_data" ||
        data.step === "summarise_qs_scraped_data"
      ) {
        setStreamText((prev) => prev + data.token);
      }
    });

    socketRef.current.on("step_started", (data: any) => {
      setSteps((prev) =>
        prev.map((step) =>
          step.sio_id === data.step ? { ...step, status: "active" } : step,
        ),
      );
    });

    socketRef.current.on("step_completed", (data: any) => {
      if (data?.output?.refactored_query) {
        setRefactoredQueries(data?.output?.refactored_query);
      }

      if (data?.output?.urls) {
        setSource(data?.output?.urls);
      }

      setSteps((prev) =>
        prev.map((step) =>
          step.sio_id === data.step ? { ...step, status: "success" } : step,
        ),
      );

      if (
        data.step === "summarize_scraped_data" ||
        data.step === "summarise_qs_scraped_data"
      ) {
        isCompletingRef.current = true;
        setStatus("success");
      }
    });

    return () => {
      socketRef.current?.disconnect();
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setShowModeDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    console.log("called");
    if (researchMode === "deep") {
      setSteps([
        {
          id: "refactor",
          sio_id: "refactor_result",
          label: "Refactoring Query",
          status: "pending",
        },
        {
          id: "search",
          sio_id: "run_search",
          label: "Searching Web",
          status: "pending",
        },
        {
          id: "scrape",
          sio_id: "merge_scraped_data",
          label: "Collecting Data",
          status: "pending",
        },
        {
          id: "summarize",
          sio_id: "summarize_scraped_data",
          label: "Synthesizing Summary",
          status: "pending",
        },
      ]);
    } else {
      setSteps([
        {
          id: "refactor",
          sio_id: "refactor_result",
          label: "Refactoring Query",
          status: "pending",
        },
        {
          id: "search",
          sio_id: "run_search",
          label: "Searching Web",
          status: "pending",
        },
        {
          id: "summarize",
          sio_id: "summarise_qs_scraped_data",
          label: "Synthesizing Summary",
          status: "pending",
        },
      ]);
    }
  }, [researchMode]);

  useEffect(() => {
    const fetchUserData = async () => {
      if (session?.user?.email && session?.user?.name) {
        try {
          const response = await storeUserDetails({
            email: session.user.email,
            name: session.user.name,
          });
          if (response.user) {
            setUsageToday(response.user.usage_today);
            setDailyLimit(response.user.daily_limit);
          }
        } catch (err) {
          console.error("Failed to fetch user details:", err);
        }
      }
    };

    const fetchHistory = async () => {
      if (session?.user?.email) {
        try {
          const history = await getUserChats(session.user.email);
          setChatHistory(history);
        } catch (err) {
          console.error("Failed to fetch chat history:", err);
        }
      }
    };
    fetchUserData();
    fetchHistory();
  }, [session, storeUserDetails, getUserChats]);

  const handleLoadSession = useCallback(
    async (sessionId: string) => {
      try {
        const sessionData = await getChatSession(sessionId);
        setSubmittedQuery(sessionData.first_user_query);
        const lastAnswer =
          sessionData.chats[sessionData.chats.length - 1]?.answer || "";
        setSummary(lastAnswer);
        setSource(sessionData.sources || []);
        setStreamText(lastAnswer);
        setSteps((prev) =>
          prev.map((step) => ({ ...step, status: "success" })),
        );
        setCurrentSessionId(sessionData.uuid);
        setStatus("success");

        const params = new URLSearchParams(searchParams.toString());
        if (params.get("id") !== sessionId) {
          params.set("id", sessionId);
          router.push(`${pathname}?${params.toString()}`);
        }
      } catch (err) {
        console.error("Failed to load session:", err);
        router.push(pathname);
      }
    },
    [getChatSession, pathname, router, searchParams],
  );

  useEffect(() => {
    const sessionId = searchParams.get("id");
    if (sessionId && status === "idle" && !isClearingRef.current) {
      handleLoadSession(sessionId);
    }
    isClearingRef.current = false;
  }, [searchParams, status, handleLoadSession]);

  useEffect(() => {
    if (currentSessionId && socketRef.current) {
      socketRef.current.emit("join_room", {
        workflow_id: currentSessionId,
      });
    }
  }, [currentSessionId]);

  useEffect(() => {
    const saveSession = async () => {
      if (status === "success" && isCompletingRef.current && currentSessionId) {
        try {
          await updateChatSession(currentSessionId, {
            answer: streamText,
            sources: source,
          });
          isCompletingRef.current = false;

          if (session?.user?.email) {
            const history = await getUserChats(session.user.email);
            setChatHistory(history);
          }
        } catch (err) {
          console.error("Failed to save session:", err);
        }
      }
    };
    saveSession();
  }, [
    status,
    currentSessionId,
    streamText,
    source,
    session?.user?.email,
    updateChatSession,
    getUserChats,
  ]);

  const [steps, setSteps] = useState([
    {
      id: "refactor",
      sio_id: "refactor_result",
      label: "Refactoring Query",
      status: "pending",
    },
    {
      id: "search",
      sio_id: "run_search",
      label: "Searching Web",
      status: "pending",
    },
    {
      id: "summarize",
      sio_id: "summarise_qs_scraped_data",
      label: "Synthesizing Summary",
      status: "pending",
    },
  ]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setSubmittedQuery(query);
    setStatus("running");
    setSummary("");
    setRefactoredQueries([]);

    try {
      if (session?.user?.email) {
        const newSession = await createChatSession({
          user_id: session.user.email,
          query: query,
          mode: researchMode,
          search_type:
            researchMode === "deep" ? "Deep Research" : "Quick Research",
        });
        setCurrentSessionId(newSession.session_id);

        const params = new URLSearchParams(searchParams.toString());
        params.set("id", newSession.session_id);
        router.push(`${pathname}?${params.toString()}`);

        if (researchMode === "deep") {
          setUsageToday((prev) => prev + 1);
        }
      }
    } catch (err: any) {
      const errorMsg = err.message || "Failed to create chat session";
      /* Check if it's a usage limit error */
      if (
        errorMsg.includes("Daily search limit") ||
        err.response?.status === 403
      ) {
        setError(
          "Daily search limit reached. You have used all your Deep Research credits for today.",
        );
      } else {
        setError(errorMsg);
      }
      setStatus("idle");
    }
  };

  const handleNewSearch = () => {
    isClearingRef.current = true;
    setStatus("idle");
    setQuery("");
    setStreamText("");
    setSource([]);
    setRefactoredQueries([]);
    setSteps((prev) => prev.map((s) => ({ ...s, status: "pending" })));
    setCurrentSessionId(null);
    setSubmittedQuery("");
    setSummary("");
    setError(null);
    /* Leave socket room if connected */
    if (socketRef.current && currentSessionId) {
      socketRef.current.emit("leave_room", { workflow_id: currentSessionId });
    }
    router.push(pathname);
  };

  if (status !== "idle") {
    return (
      <div className="flex flex-1 flex-col h-[calc(100vh-56px)] overflow-hidden bg-white dark:bg-zinc-950">
        <div className="flex shrink-0 h-12 items-center justify-between border-b border-zinc-200 glass px-4 backdrop-blur-md dark:border-zinc-800">
          <div className="flex items-center gap-3">
            <button
              onClick={handleNewSearch}
              className="flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-semibold text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-900 dark:hover:text-white transition-all cursor-pointer"
            >
              <ChevronRight className="h-4 w-4 rotate-180" />
              New Research
            </button>
            <div className="h-4 w-px bg-zinc-200 dark:bg-zinc-800"></div>
            <span className="text-sm font-bold text-zinc-800 truncate max-w-37.5 sm:max-w-sm dark:text-zinc-200">
              {submittedQuery}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div
              className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold tracking-tight uppercase border transition-colors ${isConnected ? "bg-green-50 border-green-200 text-green-700 dark:bg-green-950/20 dark:border-green-900/50 dark:text-green-400" : "bg-red-50 border-red-200 text-red-700 dark:bg-red-950/20 dark:border-red-900/50 dark:text-red-400"}`}
            >
              <div
                className={`h-1.5 w-1.5 rounded-full ${isConnected ? "bg-green-500 animate-pulse" : "bg-red-500"}`}
              />
              {isConnected ? "Linked" : "Offline"}
            </div>
          </div>
        </div>

        <ChatReport
          submittedQuery={submittedQuery}
          refactoredQueries={refactoredQueries}
          steps={steps}
          source={source}
          streamText={streamText}
          status={status}
          summaryEndRef={summaryEndRef}
        />
      </div>
    );
  }

  return (
    <main className="flex w-full flex-col h-[calc(100vh-56px)] overflow-y-auto">
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-12 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full">
        {/* Hero Branding */}
        <div className="mb-12 text-center animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50/50 px-4 py-1.5 text-sm font-bold text-blue-600 dark:border-blue-900/30 dark:bg-blue-900/20 dark:text-blue-400">
            <Sparkles className="h-4 w-4" />
            <span className="tracking-tight uppercase text-xs">
              Autonomous Agent v2.0
            </span>
          </div>
          <h1 className="mb-4 text-5xl font-black tracking-tight text-zinc-900 sm:text-6xl md:text-7xl dark:text-white">
            What are we <br />
            <span className="text-gradient">discovering?</span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg font-medium text-zinc-500 dark:text-zinc-400">
            Enter a complex topic and let our agents browse, analyze, and
            synthesize a comprehensive report for you.
          </p>
        </div>

        {/* Search Input Area */}
        <div className="w-full max-w-3xl mb-16 px-2">
          {error && (
            <div className="mb-6 flex items-center gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800 animate-in fade-in zoom-in duration-300 dark:border-red-900/30 dark:bg-red-950/30 dark:text-red-300">
              <AlertCircle className="h-5 w-5 shrink-0 text-red-500" />
              <div className="flex-1">
                <p className="font-bold">Usage limit reached</p>
                <p className="opacity-80">{error}</p>
              </div>
              <button
                onClick={() => setError(null)}
                className="rounded-lg p-1 hover:bg-red-100 dark:hover:bg-red-900/50"
              >
                <ChevronRight className="h-4 w-4 rotate-90" />
              </button>
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="group relative flex flex-col rounded-3xl border border-zinc-200 bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all focus-within:ring-4 focus-within:ring-blue-500/10 focus-within:border-blue-500/50 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] dark:border-zinc-800 dark:bg-zinc-900 dark:shadow-none dark:hover:border-zinc-700"
          >
            <textarea
              name="query"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. Impact of CRISPR on agricultural yield in last 5 years..."
              rows={1}
              className="w-full resize-none bg-transparent px-6 py-6 text-xl font-medium text-zinc-900 placeholder-zinc-400 outline-none dark:text-white dark:placeholder-zinc-500"
              style={{ minHeight: "100px" }}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit(e);
                }
              }}
            />

            <div className="flex items-center justify-between border-t border-zinc-100 px-4 py-3 dark:border-zinc-800/50">
              <div className="flex items-center gap-2">
                <div
                  className={`flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-all ${
                    researchMode === "deep"
                      ? usageToday >= 2
                        ? "bg-red-50 text-red-600 dark:bg-red-950/20 dark:text-red-400"
                        : "bg-blue-50 text-blue-600 dark:bg-blue-950/20 dark:text-blue-400"
                      : "bg-green-50 text-green-600 dark:bg-green-950/20 dark:text-green-400"
                  }`}
                >
                  <div
                    className={`h-2 w-2 rounded-full ${
                      researchMode === "deep"
                        ? usageToday >= 2
                          ? "bg-red-500"
                          : "bg-blue-500 animate-pulse"
                        : "bg-green-500 animate-pulse"
                    }`}
                  />
                  <span>
                    {researchMode === "deep"
                      ? `${usageToday} of 2 Credits Used`
                      : "Unlimited Quick Researches"}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {/* Research Mode Dropdown */}
                <div className="relative" ref={dropdownRef}>
                  <button
                    type="button"
                    onClick={() => setShowModeDropdown(!showModeDropdown)}
                    className="flex h-9 items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3 text-xs font-bold text-zinc-600 transition-all hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800/50 shadow-sm"
                  >
                    {researchMode === "quick" ? (
                      <Zap className="h-3.5 w-3.5 text-amber-500" />
                    ) : (
                      <Cpu className="h-3.5 w-3.5 text-blue-500" />
                    )}
                    <span className="capitalize">{researchMode} Research</span>
                    <ChevronDown
                      className={`h-3 w-3 transition-transform duration-200 ${showModeDropdown ? "rotate-180" : ""}`}
                    />
                  </button>

                  {showModeDropdown && (
                    <div className="absolute bottom-full right-0 mb-2 w-48 overflow-hidden rounded-2xl border border-zinc-200 bg-white p-1.5 shadow-2xl animate-in fade-in slide-in-from-bottom-2 dark:border-zinc-800 dark:bg-zinc-900 glass z-50">
                      <button
                        type="button"
                        onClick={() => {
                          setResearchMode("quick");
                          setShowModeDropdown(false);
                        }}
                        className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-xs font-bold transition-all ${researchMode === "quick" ? "bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-white" : "text-zinc-500 hover:bg-zinc-50 dark:text-zinc-400 dark:hover:bg-zinc-800/50"}`}
                      >
                        <Zap
                          className={`h-4 w-4 ${researchMode === "quick" ? "text-amber-500" : "text-zinc-400"}`}
                        />
                        <div className="flex flex-col">
                          <span>Quick Research</span>
                          <span className="text-[10px] font-medium opacity-60">
                            Fast results, unlimited credits
                          </span>
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setResearchMode("deep");
                          setShowModeDropdown(false);
                        }}
                        className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-xs font-bold transition-all ${researchMode === "deep" ? "bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-white" : "text-zinc-500 hover:bg-zinc-50 dark:text-zinc-400 dark:hover:bg-zinc-800/50"}`}
                      >
                        <Cpu
                          className={`h-4 w-4 ${researchMode === "deep" ? "text-blue-500" : "text-zinc-400"}`}
                        />
                        <div className="flex flex-col">
                          <span>Deep Research</span>
                          <span className="text-[10px] font-medium opacity-60">
                            Advanced analysis, 2 credits limit
                          </span>
                        </div>
                      </button>
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={
                    !query.trim() ||
                    (researchMode === "deep" && usageToday >= 2)
                  }
                  className="flex h-11 px-6 items-center justify-center rounded-full bg-blue-600 text-white text-sm font-bold shadow-lg shadow-blue-500/20 transition-all hover:bg-blue-700 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:hover:translate-y-0 disabled:shadow-none gap-2"
                >
                  <span>Initialize Agent</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </form>

          {/* Quick Suggestions */}
          {/* <div className="mt-8 flex flex-wrap justify-center gap-3 animate-in fade-in duration-1000 delay-300">
            {[
              { label: "Concept", icon: Lightbulb, query: "Explain Quantum Supremacy for a 10 year old" },
              { label: "Market", icon: Globe, query: "Current state of Solid State Battery market 2024" },
              { label: "Tech", icon: Search, query: "Compare Next.js 15 vs Remix features" },
            ].map((item, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setQuery(item.query)}
                className="flex items-center gap-2 cursor-pointer rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-semibold text-zinc-600 transition-all hover:border-blue-500 hover:text-blue-600 hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-400 dark:hover:border-blue-500/50 dark:hover:text-blue-400"
              >
                <item.icon className="h-3.5 w-3.5" />
                {item.label}
              </button>
            ))}
          </div> */}
        </div>

        {/* History Section */}
        {chatHistory.length > 0 && (
          <div className="w-full mt-8 animate-in fade-in duration-1000 delay-500">
            <div className="mb-6 flex items-center justify-between border-b border-zinc-100 pb-4 dark:border-zinc-900">
              <div className="flex items-center gap-2">
                <History className="h-5 w-5 text-zinc-400" />
                <h3 className="text-lg font-bold text-zinc-900 dark:text-white">
                  Recent Artifacts
                </h3>
              </div>
              {chatHistory.length > 3 && (
                <button
                  onClick={() => setShowAllHistory(!showAllHistory)}
                  className="rounded-lg px-3 py-1 text-xs cursor-pointer font-bold text-blue-600 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-900/20 transition-all"
                >
                  {showAllHistory ? "Show Less" : "Explore All"}
                </button>
              )}
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {chatHistory
                .slice(0, showAllHistory ? undefined : 3)
                .map((chat) => (
                  <button
                    key={chat.uuid}
                    onClick={() => handleLoadSession(chat.uuid)}
                    className="glass-card flex flex-col items-start gap-4 p-5 text-left transition-all cursor-pointer"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 dark:bg-blue-950/50">
                      <FileText className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div className="w-full">
                      <p className="line-clamp-2 text-sm font-bold text-zinc-900 dark:text-zinc-100 mb-2 min-h-10">
                        {chat.first_user_query}
                      </p>
                      <div className="flex items-center justify-between mt-auto">
                        <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-tighter">
                          {new Date(chat.created_at).toLocaleDateString(
                            "en-US",
                            { month: "short", day: "numeric" },
                          )}
                        </span>
                        <div className="h-1.5 w-1.5 rounded-full bg-green-500" />
                      </div>
                    </div>
                  </button>
                ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer Branding */}
      <div className="py-8 px-4 text-center border-t border-zinc-100 dark:border-zinc-900">
        <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest">
          ResearchAgent &copy; {new Date().getFullYear()} &bull; Built for
          Scientists & Analysts
        </p>
      </div>
    </main>
  );
}
