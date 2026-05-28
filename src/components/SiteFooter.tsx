import { Mail, Phone } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="mt-32 border-t" style={{ borderColor: "#E0D9CE" }}>
      <div className="container-editorial py-10 text-center">
        <div
          className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2"
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 13,
            color: "#7A7368",
          }}
        >
          <a
            href="mailto:h4risanker@gmail.com"
            className="inline-flex items-center gap-1.5 transition-colors duration-150 hover:text-[#C84B31]"
          >
            <Mail size={14} strokeWidth={1.5} />
            h4risanker@gmail.com
          </a>
          <a
            href="tel:+919895625018"
            className="inline-flex items-center gap-1.5 transition-colors duration-150 hover:text-[#C84B31]"
          >
            <Phone size={14} strokeWidth={1.5} />
            +91 98956 25018
          </a>
        </div>
        <p
          className="label-mono mt-4 text-[12px]"
          style={{ color: "#7A7368" }}
        >
          © 2025 Harisanker. Crafted with intention.
        </p>
      </div>
    </footer>
  );
}
