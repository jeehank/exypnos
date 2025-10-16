import { motion } from "framer-motion";

const lessons = [
  {
    title: "Lesson 1 · Secure handshakes",
    duration: "12 min",
    summary: "Generate asymmetric key pairs, exchange them safely, and issue trust attestations.",
    points: ["Generate Curve25519 & Kyber hybrid keys", "Distribute public keys without trusted servers", "Validate fingerprints with multi-channel verification"],
  },
  {
    title: "Lesson 2 · Dynamic session keys",
    duration: "16 min",
    summary: "Build a double-ratchet that refreshes session keys after every delivery.",
    points: ["Derive shared secrets with X3DH", "Rotate symmetric keys for every message", "Persist forward secrecy across reconnects"],
  },
  {
    title: "Lesson 3 · Decrypt-on-view",
    duration: "11 min",
    summary: "Design inboxes that never store plaintext until the user opens the chat window.",
    points: ["Encrypt payload envelopes with AES-GCM", "Ship sealed blobs through the relay", "Unlock only with biometric confirmation"],
  },
];

const workshops = [
  {
    label: "Workshop",
    title: "Implement AES-256 with rotation hooks",
    description: "Hands-on coding session wiring per-message rotation and metadata sealing.",
  },
  {
    label: "Lab",
    title: "Integrate secure media transfer",
    description: "Stream encrypted images and files with ephemeral object storage tokens.",
  },
  {
    label: "Clinic",
    title: "Threat modelling checklist",
    description: "Audit your architecture against replay, MITM, and correlation attacks.",
  },
];

const timeline = [
  {
    badge: "Phase 1",
    headline: "Bootstrap trust",
    body: "Establish identity keys, share fingerprints, and lock down your discovery mechanism before sending data.",
  },
  {
    badge: "Phase 2",
    headline: "Encrypt + rotate",
    body: "Implement message envelopes that derive fresh symmetric keys after every acknowledgement.",
  },
  {
    badge: "Phase 3",
    headline: "Self-destruct logic",
    body: "Configure auto-revocation policies so ciphertext disappears when all participants confirm delivery.",
  },
  {
    badge: "Phase 4",
    headline: "Device sync",
    body: "Sync secrets only through verified devices, using QR-based out-of-band trust ceremony.",
  },
];

const Tutorial = () => {
  return (
    <div className="flex flex-col gap-16 py-12">
      <section className="grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="rounded-[32px] border border-night-800/60 bg-night-900/50 p-10 backdrop-blur-xl shadow-[0_26px_60px_rgba(6,10,21,0.55)]"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-night-700/70 bg-night-950/60 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.45em] text-night-400">
            curriculum
          </span>
          <h1 className="mt-6 text-4xl font-semibold text-night-50 sm:text-5xl">
            Master end-to-end encryption from the first handshake to message revocation.
          </h1>
          <p className="mt-4 max-w-2xl text-night-300">
            Our guided tutorial walks users through the entire E2EE lifecycle: public key exchange, secure session key
            derivation, rotating encryption, and decrypt-on-view interactions. Each lesson includes interactive sandboxes,
            architecture diagrams, and downloadable blueprints for your stack.
          </p>
          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {lessons.map((lesson) => (
              <div key={lesson.title} className="rounded-3xl border border-night-800/60 bg-night-950/60 p-6">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-night-400">
                  <span>{lesson.duration}</span>
                  <span>Deep dive</span>
                </div>
                <h2 className="mt-4 text-lg font-semibold text-night-50">{lesson.title}</h2>
                <p className="mt-3 text-sm text-night-300">{lesson.summary}</p>
                <ul className="mt-4 flex flex-col gap-2 text-xs text-night-400">
                  {lesson.points.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <span className="mt-[2px] h-1.5 w-1.5 rounded-full bg-gradient-to-r from-sky-300 to-purple-300" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>
        <div className="flex h-full flex-col justify-between gap-6">
          <div className="rounded-[28px] border border-night-800/60 bg-night-900/50 p-8 backdrop-blur-xl shadow-[0_22px_50px_rgba(5,9,18,0.6)]">
            <p className="text-xs uppercase tracking-[0.4em] text-night-500">Key exchange visualiser</p>
            <p className="mt-4 text-lg font-semibold text-night-50">
              Watch public keys collide to form fresh session secrets in realtime.
            </p>
            <div className="mt-6 h-48 rounded-2xl border border-night-700/60 bg-gradient-to-br from-night-950 via-night-900 to-night-950 p-4">
              <div className="flex h-full items-center justify-center rounded-xl border border-dashed border-night-700/80 text-center text-sm text-night-500">
                Interactive visualiser launches in the embedded playground—rotate devices, trigger attacks, and observe
                defences.
              </div>
            </div>
          </div>
          <div className="rounded-[28px] border border-night-800/60 bg-night-900/50 p-8 backdrop-blur-xl shadow-[0_22px_50px_rgba(5,9,18,0.6)]">
            <p className="text-xs uppercase tracking-[0.4em] text-night-500">Resources</p>
            <div className="mt-4 grid gap-4 text-sm text-night-300">
              <a className="group flex items-center justify-between rounded-2xl border border-night-800/60 px-4 py-3 hover:border-night-600 hover:text-night-50" href="#">
                <span>📜 Rotating session key reference implementation</span>
                <span className="text-night-500 transition group-hover:text-night-200">→</span>
              </a>
              <a className="group flex items-center justify-between rounded-2xl border border-night-800/60 px-4 py-3 hover:border-night-600 hover:text-night-50" href="#">
                <span>🧪 Test harness for decrypt-on-view flows</span>
                <span className="text-night-500 transition group-hover:text-night-200">→</span>
              </a>
              <a className="group flex items-center justify-between rounded-2xl border border-night-800/60 px-4 py-3 hover:border-night-600 hover:text-night-50" href="#">
                <span>🔐 Architecture checklist for secure relays</span>
                <span className="text-night-500 transition group-hover:text-night-200">→</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-[36px] border border-night-800/60 bg-night-900/50 p-10 backdrop-blur-xl shadow-[0_28px_60px_rgba(4,8,18,0.6)]">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <div className="flex flex-col gap-6">
            <h2 className="text-3xl font-semibold text-night-50">Guided encryption journey</h2>
            <p className="text-night-300">
              Each chapter concludes with secure coding labs. Pair these with architecture diagrams that show you exactly where
              to position storage, transports, and relay enforcement.
            </p>
            <div className="grid gap-5 sm:grid-cols-3">
              {workshops.map((workshop) => (
                <div
                  key={workshop.title}
                  className="rounded-3xl border border-night-800/60 bg-night-950/50 p-5 text-sm text-night-300"
                >
                  <span className="text-xs font-semibold uppercase tracking-[0.35em] text-night-500">
                    {workshop.label}
                  </span>
                  <h3 className="mt-4 text-night-50">{workshop.title}</h3>
                  <p className="mt-3 text-night-400">{workshop.description}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[28px] border border-night-800/60 bg-night-950/50 p-8 text-sm text-night-300">
            <h3 className="text-lg font-semibold text-night-50">Shipping checklist</h3>
            <ol className="mt-4 space-y-4">
              {timeline.map((item) => (
                <li key={item.badge} className="relative border-l border-night-700/60 pl-5">
                  <span className="absolute -left-[11px] top-1 h-2.5 w-2.5 rounded-full bg-gradient-to-r from-sky-300 to-purple-400" />
                  <span className="text-xs uppercase tracking-[0.35em] text-night-500">{item.badge}</span>
                  <p className="mt-2 text-base font-semibold text-night-50">{item.headline}</p>
                  <p className="text-night-300">{item.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Tutorial;
