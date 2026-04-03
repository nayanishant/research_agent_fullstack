# 🧠 ResearchAgent UI

A modern, full-stack AI-powered research assistant frontend built with **Next.js 16**, **Tailwind CSS v4**, and **Auth.js (NextAuth v5 Beta)**. The UI is designed to interact with an autonomous research agent backend that scrapes the web, reads academic sources, and synthesizes comprehensive reports in real time.

---

## ✨ Features

### 🔐 Authentication
- **Google-only Sign In / Sign Up** via Auth.js (NextAuth v5 Beta)
- Protected routes — unauthenticated users are redirected to `/login`
- Authenticated users are redirected away from `/login` automatically
- **Logout** redirects to the landing page (`/`)
- User avatar, name displayed in the app navbar

### 🏠 Landing Page (`/`)
- Hero section with gradient headline and CTA buttons
- Features grid: Deep Web Scraping, Academic Focus, Rapid Synthesis
- Security/privacy trust section
- Dynamic navbar — shows **Log in** or **Sign out** based on session state

### 🔑 Login Page (`/login`)
- Single **Sign in with Google** button
- Brand-consistent UI, no username/password fields

### 💬 Research Chat (`/chat`)
- **Query Input** — large textarea with `Enter` to submit, model-agnostic
- **Suggestion Cards** — prefills the input with example research topics
- **Workflow Status Panel** — Live stepper: Refactor → Search → Scrape → Synthesize
- **Query Refinement** — shows original vs. agent-refactored query side-by-side
- **Agent Logs** — collapsible terminal-style log stream
- **Streaming Output Panel** — live skeleton loading, animated blinking cursor, final report view
- **Copy & Download** actions on the final report
- **Socket Status** indicator (Connected / Disconnected)
- **Stop** workflow button during active runs
- **← New Research** quick navigation

---

## 🗂 Project Structure

```
app/
├── (main)/
│   ├── layout.tsx          # Shared layout with navbar + user session
│   └── chat/
│       └── page.tsx        # Full research agent chat interface
├── api/auth/[...nextauth]/
│   └── route.ts            # NextAuth API route handlers
├── login/
│   └── page.tsx            # Google OAuth login page
├── globals.css
├── layout.tsx              # Root HTML layout
└── page.tsx                # Public landing page

components/
├── UserMenu.tsx            # Client-side user avatar + logout button
└── ResponseBox.tsx         # Chat message bubble component

auth.ts                     # Auth.js configuration (Google provider)
proxy.ts                    # Route protection proxy (replaces middleware.ts)
```

---

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Create a `.env.local` file at the project root:

```env
# Generate with: openssl rand -base64 32
AUTH_SECRET="your_secure_random_secret"

# From Google Cloud Console → APIs & Services → Credentials
GOOGLE_CLIENT_ID="your-client-id.apps.googleusercontent.com"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
```

### 3. Set up Google OAuth

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Navigate to **APIs & Services → Credentials**
3. Create an **OAuth 2.0 Client ID** (Web application)
4. Add Authorized JavaScript origins: `http://localhost:3000`
5. Add Authorized redirect URIs: `http://localhost:3000/api/auth/callback/google`
6. Copy the **Client ID** and **Client Secret** into `.env.local`

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔌 Connecting the Backend

The chat page (`/chat`) is ready for real-time backend integration. Look for this placeholder in `app/(main)/chat/page.tsx`:

```ts
const handleSubmit = (e: React.FormEvent) => {
  // ...
  // 👇 Connect your Socket.IO / WebSocket / SSE logic here
};
```

Expected event hooks to wire up:
| Event | Purpose |
|---|---|
| `log` | Append a new log line to the Agent Logs panel |
| `step_update` | Update workflow step status (pending/active/success/failed) |
| `summary_chunk` | Stream a text chunk into the output panel |
| `workflow_done` | Mark status as `"success"` and show final report |
| `workflow_error` | Mark status as `"error"` and show error message |

---

## 🛠 Tech Stack

| Technology | Role |
|---|---|
| Next.js 16 (App Router) | Full-stack React framework |
| Tailwind CSS v4 | Utility-first styling |
| Auth.js (NextAuth v5 Beta) | Google OAuth authentication |
| Lucide React | Icon library |
| TypeScript | Type safety throughout |

---

## 📄 License

MIT
