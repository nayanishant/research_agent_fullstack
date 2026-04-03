"use client";

import React from "react";
import {
  Sparkles,
  Globe,
  Library,
  CheckCircle2,
  Circle,
  Loader2,
  Search,
  ExternalLink,
  Info,
  FileText
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { WorkflowState } from "@/lib/interface/chat.interface";

interface StepItem {
  id: string;
  sio_id: string;
  label: string;
  status: string;
}

interface ChatReportProps {
  submittedQuery: string;
  refactoredQueries: string[];
  steps: StepItem[];
  source: string[];
  streamText: string;
  status: WorkflowState;
  summaryEndRef: React.RefObject<HTMLDivElement | null>;
}

const ChatReport: React.FC<ChatReportProps> = ({
  submittedQuery,
  refactoredQueries,
  steps,
  source,
  streamText,
  status,
  summaryEndRef
}) => {
  return (
    <main className="flex flex-1 flex-col lg:flex-row overflow-hidden bg-white dark:bg-zinc-950">
      {/* Sidebar: Progress & Context */}
      <div className="flex w-full flex-col border-r border-zinc-200 bg-zinc-50/30 lg:w-[320px] lg:shrink-0 xl:w-[380px] dark:border-zinc-800 dark:bg-zinc-950/50">
        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          
          {/* Query Insight Section */}
          <div className="space-y-4">
            <h3 className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
              <Search className="h-3 w-3" />
              Strategic Insight
            </h3>
            <div className="glass-card p-5 space-y-4">
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-tight">Original Intent</span>
                <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-200 leading-tight">{submittedQuery}</p>
              </div>
              
              {refactoredQueries.length > 0 && (
                <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 space-y-2">
                  <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-tight">Refined Strategies</span>
                  <div className="flex flex-wrap gap-1.5">
                    {refactoredQueries.map((q, i) => (
                      <div key={i} className="rounded-md bg-zinc-100 px-2 py-1 text-[11px] font-medium text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800">
                        {q}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Workflow Timeline */}
          <div className="space-y-6">
            <h3 className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
              <Loader2 className="h-3 w-3" />
              Agent Workflow
            </h3>
            <div className="relative space-y-1">
              {/* Vertical Line */}
              <div className="absolute left-[11px] top-2 bottom-6 w-0.5 bg-zinc-200 dark:bg-zinc-800"></div>
              
              {steps.map((step, idx) => (
                <div key={idx} className="relative flex items-center gap-4 py-3 pl-0 group">
                  <div className={`relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-4 border-white dark:border-zinc-950 transition-all ${
                    step.status === "success" ? "bg-green-500" : 
                    step.status === "active" ? "bg-blue-500 animate-pulse" : 
                    "bg-zinc-200 dark:bg-zinc-800"
                  }`}>
                    {step.status === "success" && <CheckCircle2 className="h-3 w-3 text-white" />}
                    {step.status === "active" && <div className="h-1.5 w-1.5 rounded-full bg-white" />}
                  </div>
                  <div className="flex flex-col">
                    <span className={`text-[13px] font-bold tracking-tight ${
                      step.status === "active" ? "text-blue-600 dark:text-blue-400" : 
                      step.status === "success" ? "text-zinc-900 dark:text-white" : 
                      "text-zinc-400 dark:text-zinc-600"
                    }`}>
                      {step.label}
                    </span>
                    {step.status === "active" && (
                      <span className="text-[10px] font-medium text-zinc-400 animate-pulse uppercase tracking-widest">Processing...</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col bg-white dark:bg-zinc-950 relative">
        <div className="flex-1 overflow-y-auto p-4 sm:p-10 lg:p-16">
          <div className="mx-auto max-w-4xl space-y-12">
            
            {/* Header: Report Status */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
                  <FileText className="h-6 w-6 text-white" />
                </div>
                <div>
                   <h2 className="text-xl font-black text-zinc-900 dark:text-white tracking-tight">Research Output</h2>
                   <div className="flex items-center gap-2">
                      <div className={`h-1.5 w-1.5 rounded-full ${status === 'running' ? 'bg-amber-500 animate-pulse' : 'bg-green-500'}`} />
                      <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                        {status === 'running' ? 'Synthesis in progress' : 'Final Document Generated'}
                      </span>
                   </div>
                </div>
              </div>
              
              <div className="hidden sm:flex items-center gap-2 rounded-full glass px-4 py-2 text-xs font-bold text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800">
                <Info className="h-3.5 w-3.5" />
                <span>Citation Ready</span>
              </div>
            </div>

            {/* Evidence/Sources Section */}
            {source.length > 0 && (
              <div className="space-y-4">
                <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-400">
                  <Library className="h-4 w-4" />
                  Primary Evidence Sources
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {source.map((url, i) => {
                    let domain = url;
                    try {
                      domain = new URL(url).hostname.replace("www.", "");
                    } catch (e) {}
                    return (
                      <a
                        key={i}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="glass-card flex items-center gap-3 p-3 hover:-translate-y-0.5"
                      >
                        <div className="h-8 w-8 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center">
                          <Globe className="h-4 w-4 text-zinc-400" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[13px] font-bold text-zinc-800 dark:text-zinc-100 truncate">{domain}</p>
                          <p className="text-[10px] font-bold text-blue-500 flex items-center gap-1">
                            Visit Source <ExternalLink className="h-2 w-2" />
                          </p>
                        </div>
                      </a>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Detailed Summary Rendering */}
            <div className="prose prose-zinc prose-a:text-blue-600 prose-headings:tracking-tight prose-headings:font-black prose-p:text-[1.1rem] prose-p:leading-[1.8] max-w-none dark:prose-invert">
              {streamText ? (
                <div className="animate-in fade-in slide-in-from-bottom-2 duration-1000">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>{streamText}</ReactMarkdown>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="animate-pulse space-y-4">
                    <div className="h-10 w-2/3 rounded-xl bg-zinc-100 dark:bg-zinc-900/50"></div>
                    <div className="h-4 w-full rounded bg-zinc-100 dark:bg-zinc-900/50"></div>
                    <div className="h-4 w-5/6 rounded bg-zinc-100 dark:bg-zinc-900/50"></div>
                    <div className="h-4 w-4/5 rounded bg-zinc-100 dark:bg-zinc-900/50"></div>
                  </div>
                </div>
              )}
              {status === "running" && streamText && (
                <span className="ml-1 inline-block h-5 w-2 animate-pulse rounded-sm bg-blue-500 align-middle"></span>
              )}
              <div ref={summaryEndRef} className="h-20" />
            </div>
          </div>
        </div>
        
        {/* Subtle Background Glow */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 -z-10 w-96 h-96 bg-blue-600/5 rounded-full blur-[100px] pointer-events-none"></div>
      </div>
    </main>
  );
};

export default ChatReport;
