import { useEffect, useState } from "react";

const FUNNY_MESSAGES = [
  "Bribing the internet hamsters…",
  "Polishing pixels with a tiny cloth…",
  "Convincing Notion to wake up…",
  "Folding spacetime, please hold…",
  "Asking nicely. Then asking again…",
  "Untangling the wires. All of them…",
  "Catching the link before it runs away…",
  "Negotiating with the loading spinner union…",
];

type Props = {
  label?: string;
  onDone?: () => void;
};

export function LinkLoader({ label, onDone }: Props) {
  const [msg, setMsg] = useState(
    () => FUNNY_MESSAGES[Math.floor(Math.random() * FUNNY_MESSAGES.length)]
  );

  useEffect(() => {
    const t = setInterval(() => {
      setMsg(FUNNY_MESSAGES[Math.floor(Math.random() * FUNNY_MESSAGES.length)]);
    }, 900);
    const done = setTimeout(() => onDone?.(), 1600);
    return () => {
      clearInterval(t);
      clearTimeout(done);
    };
  }, [onDone]);

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-[9999] flex items-center justify-center"
      style={{ backgroundColor: "rgba(245, 240, 232, 0.92)", backdropFilter: "blur(4px)" }}
    >
      <div className="flex flex-col items-center gap-6 px-6 text-center">
        {/* Snail with a rocket */}
        <div className="relative" style={{ width: 180, height: 80 }}>
          <div
            className="absolute bottom-2 left-0"
            style={{
              fontSize: 56,
              animation: "ll-bounce 0.6s ease-in-out infinite alternate",
            }}
          >
            🐌
          </div>
          <div
            className="absolute"
            style={{
              left: 56,
              bottom: 28,
              fontSize: 28,
              transform: "rotate(-20deg)",
              animation: "ll-wiggle 0.35s ease-in-out infinite alternate",
            }}
          >
            🚀
          </div>
          <div
            className="absolute right-0 top-3"
            style={{
              fontSize: 22,
              animation: "ll-spin 1.2s linear infinite",
            }}
          >
            ✨
          </div>
        </div>

        <div className="flex flex-col items-center gap-2">
          <p
            className="font-display"
            style={{
              fontStyle: "italic",
              fontSize: "1.2rem",
              color: "#1A1A18",
              maxWidth: 360,
              lineHeight: 1.3,
            }}
            key={msg}
          >
            {msg}
          </p>
          {label && (
            <p
              className="label-mono"
              style={{ fontSize: 11, color: "#7A7368", letterSpacing: "0.1em" }}
            >
              Opening · {label}
            </p>
          )}
        </div>

        <div
          style={{
            width: 200,
            height: 3,
            backgroundColor: "#E0D9CE",
            borderRadius: 999,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: "40%",
              height: "100%",
              backgroundColor: "#C84B31",
              animation: "ll-slide 1.1s ease-in-out infinite",
            }}
          />
        </div>
      </div>

      <style>{`
        @keyframes ll-bounce {
          from { transform: translateY(0) }
          to   { transform: translateY(-8px) }
        }
        @keyframes ll-wiggle {
          from { transform: rotate(-25deg) translateY(0) }
          to   { transform: rotate(-10deg) translateY(-4px) }
        }
        @keyframes ll-spin {
          from { transform: rotate(0deg) }
          to   { transform: rotate(360deg) }
        }
        @keyframes ll-slide {
          0%   { transform: translateX(-100%) }
          100% { transform: translateX(350%) }
        }
      `}</style>
    </div>
  );
}
