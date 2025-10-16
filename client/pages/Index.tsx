import AnimatedMessage from "@/components/chat/AnimatedMessage";
import FlowingMenu from "@/components/chat/FlowingMenu";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const conversation = [
  {
    id: 1,
    text: "Handshake complete. Establishing post-quantum tunnel.",
    delay: 100,
    author: {
      name: "Nova – Endpoint",
      role: "partner" as const,
      accent: "linear-gradient(90deg,#7b9bff,#8ffff7)",
      avatar: "https://images.unsplash.com/photo-1520986606214-8b456906c813?auto=format&fit=facearea&w=120&q=80",
    },
  },
  {
    id: 2,
    text: "Session key generated. Rotating automatically after every message.",
    delay: 1500,
    author: {
      name: "Aria – You",
      role: "user" as const,
      accent: "linear-gradient(90deg,#6ef7d4,#a6b3ff)",
      avatar: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=facearea&w=120&q=80",
    },
  },
  {
    id: 3,
    text: "Payload wrapped with AES-256 GCM + XChaCha handshake. Delivery in 28ms.",
    delay: 2800,
    author: {
      name: "Nova – Endpoint",
      role: "partner" as const,
      accent: "linear-gradient(90deg,#c991ff,#7fd6ff)",
      avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=facearea&w=120&q=80",
    },
  },
  {
    id: 4,
    text: "Decrypt-on-view enabled. Message will self-revoke after 90 seconds idle.",
    delay: 4300,
    author: {
      name: "Aria – You",
      role: "user" as const,
      accent: "linear-gradient(90deg,#fdd87b,#6ed1ff)",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=facearea&w=120&q=80",
    },
  },
];

const menuItems = [
  {
    link: "#",
    text: "Mojave",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
  },
  {
    link: "#",
    text: "Sonoma",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80",
  },
  {
    link: "#",
    text: "Monterey",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
  },
  {
    link: "#",
    text: "Sequoia",
    image: "https://images.unsplash.com/photo-1498050108023-93490c13a5fa?auto=format&fit=crop&w=800&q=80",
  },
];

const featureCards = [
  {
    title: "Quantum-safe messaging",
    description:
      "Post-quantum handshakes with elliptic fallback, making brute-force interception economically impossible.",
    icon: "🔐",
  },
  {
    title: "Zero plaintext retention",
    description:
      "The server never touches decipherable payloads. Messages self-delete on transfer completion.",
    icon: "🧨",
  },
  {
    title: "Session key rotation",
    description:
      "New symmetric keys regenerate after each message to prevent replay and ciphertext analysis.",
    icon: "♻️",
  },
  {
    title: "Decrypt-on-view",
    description:
      "Messages only unlock client-side when the recipient opens the thread, preserving privacy on device.",
    icon: "👁️",
  },
];

const steps = [
  {
    step: "01",
    title: "Exchange public keys",
    body: "Every session begins with randomised public key generation and encrypted exchange between peers.",
  },
  {
    step: "02",
    title: "Derive shared secret",
    body: "Clients derive a shared session key locally, never exposing the private key beyond the device.",
  },
  {
    step: "03",
    title: "Deliver encrypted payload",
    body: "Messages are wrapped with AES-256 GCM, streamed to the server as ciphertext, then purged instantly.",
  },
];

const Index = () => {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col gap-20 py-12">
      <section className="grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <div className="flex flex-col gap-8">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex max-w-xl flex-col gap-6"
          >
            <span className="inline-flex items-center gap-2 self-start rounded-full border border-night-700 bg-night-900/60 px-4 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-night-300">
              <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-sky-300 to-emerald-300" />
              end-to-end encrypted
            </span>
            <h1 className="text-4xl font-semibold leading-tight text-night-50 sm:text-5xl lg:text-6xl">
              Chat without compromise. <span className="text-gradient">Encrypted from the first syllable.</span>
            </h1>
            <p className="text-lg text-night-300">
              Aurora Exchange is your zero-trust messaging layer. Every message is encrypted on device, accelerated by
              lattice-safe cryptography, and delivered in milliseconds—no plaintext ever leaves your hardware.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-sky-400 via-indigo-300 to-emerald-300 px-6 py-3 text-sm font-semibold text-night-950 shadow-[0_24px_48px_rgba(105,210,255,0.35)]"
                onClick={() => navigate("/chat")}
              >
                <span className="relative z-10">Start encrypted chat</span>
                <motion.span
                  className="absolute inset-0"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 0.6 }}
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                  style={{ background: "linear-gradient(120deg,rgba(255,255,255,0),rgba(255,255,255,0.35),rgba(255,255,255,0))" }}
                />
              </button>
              <button className="inline-flex items-center gap-2 rounded-full border border-night-700/70 px-6 py-3 text-sm font-semibold text-night-200 transition hover:border-night-500 hover:text-night-50">
                View encryption key
                <span className="text-night-400">⌘K</span>
              </button>
            </div>
          </motion.div>
          <div className="grid grid-cols-2 gap-5 lg:max-w-lg">
            {["0 plaintext on servers", "28ms median delivery", "All devices verified", "SOC 2 Type II"]
              .map((stat) => (
                <div
                  key={stat}
                  className="rounded-2xl border border-night-800/60 bg-night-900/60 p-5 text-sm text-night-200 shadow-[0_18px_32px_rgba(7,10,23,0.45)]"
                >
                  {stat}
                </div>
              ))}
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
          className="relative flex flex-col gap-6 rounded-[30px] border border-night-700/60 bg-night-900/60 p-6 backdrop-blur-xl shadow-[0_32px_68px_rgba(5,9,20,0.65)]"
        >
          <header className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.45em] text-night-500">Quantum channel</p>
              <p className="text-lg font-semibold text-night-100">Aria × Nova</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-300" />
              <span className="text-xs text-night-400">Live</span>
            </div>
          </header>
          <div className="grid gap-4">
            {conversation.map((message) => (
              <AnimatedMessage key={message.id} {...message} />
            ))}
          </div>
          <div className="mt-4 grid gap-3 rounded-2xl border border-night-800/80 bg-night-950/60 p-4 text-xs text-night-400">
            <div className="flex items-center justify-between">
              <span>Session fingerprint</span>
              <span className="font-mono text-[11px] uppercase tracking-widest text-sky-300">4f:7a:2c:ef:9b:11</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Next key rotation</span>
              <span className="font-mono text-[11px] uppercase tracking-widest text-night-200">00:00:12</span>
            </div>
          </div>
        </motion.div>
      </section>

      <section className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <div className="rounded-[32px] border border-night-800/60 bg-night-900/50 p-8 backdrop-blur-xl shadow-[0_24px_50px_rgba(7,12,24,0.6)]">
          <h2 className="text-2xl font-semibold text-night-50">Encrypted rooms in motion</h2>
          <p className="mt-3 max-w-xl text-night-300">
            Flow between conversations without ever exposing your key material. Each workspace threads its own rotating
            secret, visualised as soon as you hover.
          </p>
          <div className="mt-8">
            <FlowingMenu items={menuItems} />
          </div>
        </div>
        <div className="grid gap-4">
          {featureCards.map((card) => (
            <div
              key={card.title}
              className="rounded-3xl border border-night-800/50 bg-night-950/50 p-6 backdrop-blur-xl shadow-[0_22px_45px_rgba(6,10,22,0.55)]"
            >
              <span className="text-2xl">{card.icon}</span>
              <h3 className="mt-4 text-lg font-semibold text-night-50">{card.title}</h3>
              <p className="mt-2 text-sm text-night-300">{card.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-[36px] border border-night-800/60 bg-night-900/50 p-10 backdrop-blur-xl shadow-[0_28px_60px_rgba(5,9,20,0.58)]">
        <div className="grid gap-10 lg:grid-cols-3">
          {steps.map((item) => (
            <div
              key={item.step}
              className="relative flex flex-col gap-4 rounded-3xl border border-night-800/40 bg-night-950/60 p-6 text-night-200"
            >
              <span className="text-sm font-semibold uppercase tracking-[0.35em] text-night-500">
                {item.step}
              </span>
              <h3 className="text-xl font-semibold text-night-50">{item.title}</h3>
              <p className="text-sm text-night-300">{item.body}</p>
              <span className="pointer-events-none absolute -left-8 top-6 h-20 w-20 rounded-full bg-gradient-to-br from-sky-300/20 to-purple-400/10 blur-3xl" />
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-6 rounded-[32px] border border-night-800/60 bg-night-900/60 p-10 text-center backdrop-blur-xl shadow-[0_26px_60px_rgba(4,8,18,0.62)]">
        <span className="mx-auto inline-flex rounded-full border border-night-700/70 bg-night-950/60 px-4 py-1 text-xs font-semibold uppercase tracking-[0.45em] text-night-400">
          ready to deploy
        </span>
        <h2 className="text-3xl font-semibold text-night-50 sm:text-4xl">
          Bring encrypted messaging to your entire organisation in days, not months.
        </h2>
        <p className="mx-auto max-w-2xl text-night-300">
          Integrate Aurora Exchange with your identity stack, automate key lifecycle events, and unlock the fastest way to
          private collaboration.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <button className="rounded-full bg-night-100 px-6 py-3 text-sm font-semibold text-night-900 transition hover:bg-white">
            Talk to crypto engineers
          </button>
          <button className="rounded-full border border-night-700/80 px-6 py-3 text-sm font-semibold text-night-200 transition hover:border-night-500 hover:text-night-50">
            Review security whitepaper
          </button>
        </div>
      </section>
    </div>
  );
};

export default Index;
