import Link from 'next/link';
import { 
  ArrowRight, 
  BrainCircuit, 
  Globe, 
  BookOpen, 
  Sparkles, 
  Zap, 
  Shield, 
  Search, 
  BarChart3, 
  Cpu
} from 'lucide-react';
import { auth } from '@/auth';

export default async function LandingPage() {
  const session = await auth();

  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 font-sans dark:bg-zinc-950 selection:bg-blue-100 dark:selection:bg-blue-900/30">
      {/* Navigation */}
      <header className="sticky top-0 z-50 glass h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 group">
          <div className="bg-blue-600 p-1.5 rounded-lg group-hover:scale-110 transition-transform">
            <BrainCircuit className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-zinc-900 dark:text-white">ResearchAgent</span>
        </div>
        <div className="flex items-center gap-6">
          <nav className="hidden md:flex items-center gap-6">
            <a href="#features" className="text-sm font-medium text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors">Features</a>
            <a href="#how-it-works" className="text-sm font-medium text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors">Methodology</a>
          </nav>
          <div className="flex items-center gap-4">
            {!session && (
              <Link href="/login" className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white">
                Log in
              </Link>
            )}
            <Link href="/chat" className="rounded-full bg-blue-600 px-5 py-2 text-sm font-semibold text-white transition-all hover:bg-blue-700 hover:shadow-[0_0_20px_rgba(37,99,235,0.3)] active:scale-95">
              {session ? "Go to Dashboard" : "Get Started Free"}
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
          {/* Animated Background Elements */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -z-10 w-full max-w-7xl h-full opacity-30 dark:opacity-20 pointer-events-none">
             <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-400 rounded-full blur-[120px] animate-pulse"></div>
             <div className="absolute bottom-[10%] right-[-5%] w-[35%] h-[35%] bg-indigo-500 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }}></div>
          </div>
          
          <div className="mx-auto max-w-5xl text-center">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/50 px-4 py-1.5 text-sm font-semibold text-blue-600 backdrop-blur-sm dark:border-blue-900/30 dark:bg-blue-900/20 dark:text-blue-400">
              <Sparkles className="h-4 w-4" />
              <span>Version 2.0 is now live</span>
            </div>
            <h1 className="mb-8 text-6xl font-extrabold tracking-tight text-zinc-900 sm:text-7xl md:text-8xl dark:text-white">
              The OS for <br className="hidden lg:inline" />
              <span className="text-gradient">
                Deep Research
              </span>
            </h1>
            <p className="mx-auto max-w-3xl text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed">
              ResearchAgent combines autonomous web browsing, academic database retrieval, and proprietary synthesis models to deliver comprehensive insight reports in seconds.
            </p>
            <div className="mt-12 flex flex-col items-center justify-center gap-5 sm:flex-row">
              <Link href="/chat" className="group flex items-center gap-2 rounded-full bg-blue-600 px-8 py-4 text-lg font-bold text-white transition-all hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-500/20 hover:-translate-y-0.5 active:translate-y-0">
                Start Researching
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
              <a href="#features" className="rounded-full border border-zinc-200 bg-white/50 px-8 py-4 text-lg font-semibold text-zinc-900 backdrop-blur-sm transition-all hover:bg-white hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-white dark:hover:bg-zinc-900">
                How it works
              </a>
            </div>
          </div>
        </section>

        {/* Features Section - Bento Grid */}
        <section id="features" className="py-24 border-t border-zinc-200 bg-white dark:border-zinc-900 dark:bg-zinc-950 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-20">
              <h2 className="text-sm font-bold uppercase tracking-widest text-blue-600 dark:text-blue-500 mb-4">Core Engine</h2>
              <h3 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl dark:text-white">Built for technical depth</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-6 gap-6 h-full">
              {/* Feature 1: Large */}
              <div className="md:col-span-3 glass-card p-10 group">
                <div className="mb-8 bg-blue-100 dark:bg-blue-900/30 h-14 w-14 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Globe className="h-7 w-7 text-blue-600 dark:text-blue-400" />
                </div>
                <h4 className="text-2xl font-bold mb-4 dark:text-white">Autonomous Web Agents</h4>
                <p className="text-zinc-600 dark:text-zinc-400 text-lg">Our agents don't just search; they browse. They can handle dynamic content, navigate infinite scrolls, and click through tabs to find the most relevant data points.</p>
              </div>

              {/* Feature 2: Small */}
              <div className="md:col-span-3 glass-card p-10 group">
                <div className="mb-8 bg-indigo-100 dark:bg-indigo-900/30 h-14 w-14 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <BookOpen className="h-7 w-7 text-indigo-600 dark:text-indigo-400" />
                </div>
                <h4 className="text-2xl font-bold mb-4 dark:text-white">Academic Precision</h4>
                <p className="text-zinc-600 dark:text-zinc-400 text-lg">Direct integration with ArXiv, PubMed, and Semantic Scholar ensures your research is backed by peer-reviewed literature, not just blog posts.</p>
              </div>

              {/* Feature 3: Small */}
              <div className="md:col-span-2 glass-card p-8 group">
                <Zap className="h-8 w-8 text-amber-500 mb-6 group-hover:animate-pulse" />
                <h4 className="text-xl font-bold mb-2 dark:text-white">Instant Synthesis</h4>
                <p className="text-zinc-500 dark:text-zinc-400">Summarize hours of reading into a 5-minute brief.</p>
              </div>

              {/* Feature 4: Small */}
              <div className="md:col-span-2 glass-card p-8 group">
                <Cpu className="h-8 w-8 text-blue-500 mb-6 group-hover:animate-pulse" />
                <h4 className="text-xl font-bold mb-2 dark:text-white">Custom Workflows</h4>
                <p className="text-zinc-500 dark:text-zinc-400">Configure different agents for market info or tech specs.</p>
              </div>

              {/* Feature 5: Small */}
              <div className="md:col-span-2 glass-card p-8 group">
                <Shield className="h-8 w-8 text-green-500 mb-6 group-hover:animate-pulse" />
                <h4 className="text-xl font-bold mb-2 dark:text-white">Private & Secure</h4>
                <p className="text-zinc-500 dark:text-zinc-400">Enterprise-grade encryption for all your research sessions.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Methodology */}
        <section id="how-it-works" className="bg-zinc-950 py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
           <div className="absolute inset-0 bg-blue-600/10 mix-blend-overlay pointer-events-none"></div>
           <div className="mx-auto max-w-4xl text-center relative z-10">
              <h2 className="text-3xl font-bold text-white mb-16">The Research Pipeline</h2>
              <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="flex flex-col items-center gap-4 flex-1">
                  <div className="h-16 w-16 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-blue-500 text-xl font-bold">1</div>
                  <h5 className="text-white font-semibold">Query Expansion</h5>
                  <p className="text-zinc-500 text-sm">We break your prompt into multi-faceted search strategies.</p>
                </div>
                <div className="hidden md:block h-px bg-zinc-800 flex-1 relative">
                  <span className="absolute right-0 -top-2 text-zinc-700">→</span>
                </div>
                <div className="flex flex-col items-center gap-4 flex-1">
                  <div className="h-16 w-16 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-blue-500 text-xl font-bold">2</div>
                  <h5 className="text-white font-semibold">Deep Browsing</h5>
                  <p className="text-zinc-500 text-sm">Agents crawl thousands of pages to extract key evidence.</p>
                </div>
                <div className="hidden md:block h-px bg-zinc-800 flex-1 relative">
                  <span className="absolute right-0 -top-2 text-zinc-700">→</span>
                </div>
                <div className="flex flex-col items-center gap-4 flex-1">
                  <div className="h-16 w-16 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-blue-500 text-xl font-bold">3</div>
                  <h5 className="text-white font-semibold">Contextual Merge</h5>
                  <p className="text-zinc-500 text-sm">Multi-document summarization with exact citations.</p>
                </div>
              </div>
           </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-200 bg-white py-16 px-4 sm:px-6 lg:px-8 dark:border-zinc-900 dark:bg-zinc-950">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="flex flex-col items-center md:items-start gap-4">
              <div className="flex items-center gap-2">
                <div className="bg-blue-600 p-1 rounded-md">
                  <BrainCircuit className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-bold text-zinc-900 dark:text-white">ResearchAgent</span>
              </div>
              <p className="text-zinc-500 dark:text-zinc-400 text-center md:text-left max-w-xs">
                Empowering the next generation of researchers with autonomous intelligence.
              </p>
            </div>
            {/* <div className="grid grid-cols-2 sm:grid-cols-3 gap-12">
              <div className="flex flex-col gap-4">
                <span className="text-sm font-bold text-zinc-900 dark:text-white">Product</span>
                <a href="#" className="text-sm text-zinc-500 hover:text-blue-500 transition-colors">Pricing</a>
                <a href="#" className="text-sm text-zinc-500 hover:text-blue-500 transition-colors">API</a>
                <a href="#" className="text-sm text-zinc-500 hover:text-blue-500 transition-colors">Documentation</a>
              </div>
              <div className="flex flex-col gap-4">
                <span className="text-sm font-bold text-zinc-900 dark:text-white">Company</span>
                <a href="#" className="text-sm text-zinc-500 hover:text-blue-500 transition-colors">About</a>
                <a href="#" className="text-sm text-zinc-500 hover:text-blue-500 transition-colors">Blog</a>
                <a href="#" className="text-sm text-zinc-500 hover:text-blue-500 transition-colors">Careers</a>
              </div>
              <div className="hidden sm:flex flex-col gap-4">
                <span className="text-sm font-bold text-zinc-900 dark:text-white">Legal</span>
                <a href="#" className="text-sm text-zinc-500 hover:text-blue-500 transition-colors">Privacy</a>
                <a href="#" className="text-sm text-zinc-500 hover:text-blue-500 transition-colors">Terms</a>
                <a href="#" className="text-sm text-zinc-500 hover:text-blue-500 transition-colors">Cookies</a>
              </div>
            </div> */}
          </div>
          <div className="mt-16 pt-8 border-t border-zinc-100 dark:border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-zinc-400">
              &copy; {new Date().getFullYear()} ResearchAgent. All rights reserved.
            </p>
            {/* <div className="flex gap-6">
              <a href="#" className="text-zinc-400 hover:text-blue-500 transition-colors"><Globe className="h-4 w-4" /></a>
              <a href="#" className="text-zinc-400 hover:text-blue-500 transition-colors"><Zap className="h-4 w-4" /></a>
              <a href="#" className="text-zinc-400 hover:text-blue-500 transition-colors"><Shield className="h-4 w-4" /></a>
            </div> */}
          </div>
        </div>
      </footer>
    </div>
  );
}
