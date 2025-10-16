import { Outlet, useLocation, useNavigate } from "react-router-dom";
import GooeyNav from "../navigation/GooeyNav";
import RippleGrid from "../effects/RippleGrid";
import { useMemo } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Tutorials", href: "/tutorial" },
  { label: "Profile", href: "/profile" },
  { label: "Chat", href: "/chat" },
];

const AppLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const activeHref = useMemo(() => {
    const match = NAV_ITEMS.find((item) =>
      item.href === "/"
        ? location.pathname === "/"
        : location.pathname.startsWith(item.href),
    );
    return match?.href ?? NAV_ITEMS[0].href;
  }, [location.pathname]);

  return (
    <div className="relative min-h-screen overflow-hidden bg-night-950 text-night-50">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(86,108,243,0.35),_transparent_65%)]" />
        <div className="absolute inset-x-0 top-0 h-[520px] sm:h-[620px]">
          <RippleGrid
            gridColor="#8ad5ff"
            rippleIntensity={0.08}
            gridSize={12}
            gridThickness={24}
            fadeDistance={1.3}
            vignetteStrength={1.8}
            glowIntensity={0.4}
            opacity={0.6}
            gridRotation={-6}
            mouseInteraction
            mouseInteractionRadius={1.4}
          />
        </div>
        <div className="absolute inset-x-0 top-0 h-[520px] sm:h-[620px] bg-gradient-to-b from-night-900/30 via-night-950/60 to-night-950" />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-night-950 via-night-950/80 to-transparent" />
      </div>

      <div className="relative z-10 flex min-h-screen flex-col">
        <header className="container flex flex-wrap items-center justify-between gap-6 py-8">
          <div className="flex items-center gap-3">
            <div className="relative inline-flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl bg-night-900 shadow-[0_0_28px_rgba(104,196,255,0.35)]">
              <span className="relative text-lg font-semibold tracking-widest text-sky-200">Æ</span>
              <span className="absolute inset-0 bg-[conic-gradient(from_120deg,_rgba(97,211,255,0.45),_rgba(232,121,249,0.25),_rgba(255,229,127,0.35),_rgba(97,211,255,0.55))] opacity-70 mix-blend-screen" />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-night-400">Cipherchat Labs</p>
              <p className="text-xl font-semibold text-night-50">Aurora Exchange</p>
            </div>
          </div>
          <div className="flex flex-1 items-center justify-end">
            <GooeyNav items={NAV_ITEMS} activeHref={activeHref} />
          </div>
          <div className="flex items-center gap-3">
            <Button
              onClick={() => navigate("/chat")}
              className={cn(
                "group relative overflow-hidden px-5 py-2 font-semibold text-night-950",
                "bg-gradient-to-r from-sky-300 via-violet-300 to-amber-200",
              )}
            >
              <span className="relative z-10">Launch Secure Session</span>
              <span className="absolute inset-0 bg-gradient-to-r from-sky-400/0 via-white/25 to-amber-200/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </Button>
            <Button
              variant="ghost"
              onClick={() => {
                localStorage.removeItem("isLoggedIn");
                localStorage.removeItem("username");
                navigate("/login");
              }}
              className="text-night-400 hover:text-night-50"
            >
              Logout
            </Button>
          </div>
        </header>
        <main className="container flex-1 pb-20">
          <Outlet />
        </main>
        <footer className="border-t border-night-800/60 bg-night-950/40 backdrop-blur-xl">
          <div className="container flex flex-col gap-3 py-6 text-xs text-night-500 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} Aurora Exchange. Encrypted by design.</p>
            <div className="flex gap-4">
              <a className="transition-colors hover:text-night-100" href="#privacy">
                Privacy
              </a>
              <a className="transition-colors hover:text-night-100" href="#status">
                Status
              </a>
              <a className="transition-colors hover:text-night-100" href="#docs">
                Docs
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default AppLayout;
