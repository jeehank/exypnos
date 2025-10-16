import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export type AnimatedMessageAuthor = {
  name: string;
  role: "user" | "partner";
  accent: string;
  avatar: string;
};

export interface AnimatedMessageProps {
  text: string;
  author: AnimatedMessageAuthor;
  delay?: number;
  speed?: number;
  bubbleClassName?: string;
}

const defaultSpeed = 28;

const TypingIndicator = ({ accent }: { accent: string }) => (
  <span className="flex items-center gap-1">
    {[0, 1, 2].map((index) => (
      <motion.span
        key={index}
        className="h-1.5 w-1.5 rounded-full"
        style={{ background: accent }}
        animate={{
          opacity: [0.3, 1, 0.3],
          scale: [0.8, 1.1, 0.8],
        }}
        transition={{
          repeat: Infinity,
          duration: 0.9,
          delay: index * 0.15,
          ease: "easeInOut",
        }}
      />
    ))}
  </span>
);

const AnimatedMessage: React.FC<AnimatedMessageProps> = ({
  author,
  text,
  delay = 0,
  speed = defaultSpeed,
  bubbleClassName,
}) => {
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(true);
  const animationRef = useRef<number>();
  const timeoutRef = useRef<number>();
  const indexRef = useRef(0);

  const characters = useMemo(() => Array.from(text), [text]);

  useEffect(() => {
    const typeCharacter = () => {
      setDisplayedText((prev) => prev + characters[indexRef.current]);
      indexRef.current += 1;
      if (indexRef.current >= characters.length) {
        setIsTyping(false);
        return;
      }
      animationRef.current = window.setTimeout(typeCharacter, speed);
    };

    timeoutRef.current = window.setTimeout(() => {
      if (characters.length === 0) {
        setIsTyping(false);
        return;
      }
      animationRef.current = window.setTimeout(typeCharacter, speed);
    }, delay);

    return () => {
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }
      if (animationRef.current) {
        window.clearTimeout(animationRef.current);
      }
    };
  }, [characters, delay, speed]);

  const isUser = author.role === "user";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={cn("flex w-full gap-3", isUser ? "justify-end" : "justify-start")}
    >
      {!isUser && (
        <div className="relative h-9 w-9 overflow-hidden rounded-full border border-night-800/60 bg-night-900/70">
          <img src={author.avatar} alt={author.name} className="h-full w-full object-cover" />
          <span className="absolute inset-0 bg-night-950/30 mix-blend-screen" />
        </div>
      )}
      <div
        className={cn(
          "relative max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed",
          isUser
            ? "bg-gradient-to-r from-sky-300/80 to-emerald-300/80 text-night-950 shadow-[0_14px_40px_rgba(115,222,255,0.28)]"
            : "bg-night-900/80 text-night-50 backdrop-blur",
          bubbleClassName,
        )}
        style={{ boxShadow: isUser ? undefined : "0 18px 30px rgba(10,18,40,0.45)" }}
      >
        <AnimatePresence initial={false}>
          {isTyping ? (
            <motion.span
              key="typing"
              className="inline-flex items-center gap-2 text-xs font-medium"
              initial={{ opacity: 0.3 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
            >
              <TypingIndicator accent={author.accent} />
              <span className="tracking-wide text-night-300">typing…</span>
            </motion.span>
          ) : (
            <motion.span
              key="text"
              initial={{ opacity: 0, filter: "blur(3px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              {displayedText}
            </motion.span>
          )}
        </AnimatePresence>
      </div>
      {isUser && (
        <div className="relative h-9 w-9 overflow-hidden rounded-full border border-night-800/60 bg-night-900/70">
          <img src={author.avatar} alt={author.name} className="h-full w-full object-cover" />
          <span className="absolute inset-0 bg-night-950/30 mix-blend-screen" />
        </div>
      )}
    </motion.div>
  );
};

export default AnimatedMessage;
