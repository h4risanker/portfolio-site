import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Dribbble,
  Instagram,
  Linkedin,
  Mail,
  MessageSquare,
  PenLine,
  Phone,
} from "lucide-react";
import profilePhoto from "@/assets/profile.png";



export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Harisanker — Product Manager & Designer" },
      {
        name: "description",
        content:
          "Harisanker is a product manager who thinks like a designer and works like an artist — building products at the intersection of insight, strategy, and craft.",
      },
      {
        property: "og:title",
        content: "Harisanker — Product Manager & Designer",
      },
      {
        property: "og:description",
        content:
          "A product manager who thinks like a designer and works like an artist.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <main className="container-editorial pt-20 pb-24">
      <section className="flex flex-col">
        <div
          className="reveal overflow-hidden rounded-full"
          style={{
            width: 72,
            height: 72,
            border: "1px solid #E0D9CE",
            boxShadow: "0 6px 18px -10px rgba(200, 75, 49, 0.35)",
            animationDelay: "0ms",
          }}
        >
          <img
            src={profilePhoto}
            alt="Harisanker"
            className="h-full w-full"
            style={{ objectFit: "cover", objectPosition: "50% 18%" }}
            draggable={false}
          />
        </div>

        <h1
          className="reveal font-display mt-7 leading-[1.08] tracking-tight text-[2.2rem] md:text-[3.2rem]"
          style={{ animationDelay: "100ms", color: "#1A1A18" }}
        >
          Hi, I’m Harisanker
        </h1>

        <p
          className="reveal mt-6 text-[1rem]"
          style={{
            lineHeight: 1.75,
            color: "#1A1A18",
            animationDelay: "200ms",
          }}
        >
          A product manager who thinks like a designer and works like an artist.
          I build products at the intersection of user insight, strategy, and
          craft — currently focused on health tech, fitness, and AI-driven
          digital ecosystems. I believe good product work, like good art,
          leaves nothing accidental.
        </p>

        <div
          className="reveal mt-8 flex flex-wrap items-center gap-4"
          style={{ animationDelay: "300ms" }}
        >
          <SocialLink
            href="https://medium.com/@h4risanker"
            label="Medium"
          >
            <PenLine size={18} strokeWidth={1.5} />
          </SocialLink>
          <SocialLink
            href="https://dribbble.com/H4risanker"
            label="Dribbble"
          >
            <Dribbble size={18} strokeWidth={1.5} />
          </SocialLink>
          <SocialLink
            href="https://www.linkedin.com/in/h4risanker/"
            label="LinkedIn"
          >
            <Linkedin size={18} strokeWidth={1.5} />
          </SocialLink>
          <SocialLink
            href="https://topmate.io/h4risanker/"
            label="Topmate"
          >
            <MessageSquare size={18} strokeWidth={1.5} />
          </SocialLink>
          <SocialLink
            href="https://www.instagram.com/hari.s4nker"
            label="Instagram"
          >
            <Instagram size={18} strokeWidth={1.5} />
          </SocialLink>
          <SocialLink
            href="mailto:h4risanker@gmail.com"
            label="Email"
          >
            <Mail size={18} strokeWidth={1.5} />
          </SocialLink>
          <SocialLink
            href="tel:+919895625018"
            label="Phone"
          >
            <Phone size={18} strokeWidth={1.5} />
          </SocialLink>
        </div>

        <div
          className="reveal mt-8 flex flex-wrap items-center gap-3"
          style={{ animationDelay: "400ms" }}
        >
          <Link
            to="/work"
            className="inline-flex items-center justify-center font-sans transition-opacity duration-150 hover:opacity-90"
            style={{
              backgroundColor: "#C84B31",
              color: "#FFFFFF",
              fontWeight: 500,
              fontSize: "14px",
              padding: "10px 20px",
              borderRadius: "6px",
            }}
          >
            See My Work
          </Link>
          <a
            href="mailto:h4risanker@gmail.com"
            className="inline-flex items-center justify-center font-sans transition-colors duration-150"
            style={{
              backgroundColor: "transparent",
              color: "#C84B31",
              border: "1px solid #C84B31",
              fontWeight: 500,
              fontSize: "14px",
              padding: "10px 20px",
              borderRadius: "6px",
            }}
          >
            Get In Touch
          </a>
        </div>
      </section>

      <section className="mt-24">
        <p
          className="label-mono"
          style={{
            fontSize: 11,
            color: "#7A7368",
            letterSpacing: "0.1em",
          }}
        >
          Currently Building
        </p>
        <hr
          className="mt-3 border-0"
          style={{ borderTop: "1px solid #E0D9CE" }}
        />
        <p
          className="mt-3"
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 400,
            fontSize: 13,
            color: "#7A7368",
            fontStyle: "italic",
          }}
        >
          Things I'm actively designing and thinking about.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          <BuildingCard
            status="In Development"
            statusBg="#EEEDFE"
            statusColor="#534AB7"
            title="Trayn"
            tagline="Chemistry, but for workouts."
            year="2026 — Present"
            description="A social fitness accountability app designed to help people find compatible workout partners, build recurring gym routines, and stay consistent together through structured scheduling, real-world workout verification, and emotionally engaging duo experiences."
            tags={["Mobile App", "Social Fitness", "Habit Design"]}
          />
          <BuildingCard
            status="Concept in Progress"
            statusBg="#FAEEDA"
            statusColor="#BA7517"
            title="Kerala Running Platform"
            tagline="Built for Kerala's running community."
            year="2026 — Present"
            description="A platform concept for Kerala's growing endurance community — helping runners discover events, access verified leaderboards based on official timing certificates, and build community-driven profiles. Guest users explore freely; registered users unlock personalized recommendations and performance tracking."
            tags={["Running", "Community Platform", "Kerala", "Endurance Sports"]}
          />
        </div>

        <p
          className="mt-5 text-right"
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 400,
            fontSize: 12,
            color: "#7A7368",
            fontStyle: "italic",
          }}
        >
          More coming soon.
        </p>
      </section>

      <div
        className="mt-16 text-center"
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 14,
          color: "#7A7368",
          lineHeight: 1.8,
        }}
      >
        <p>Currently open to product roles and collaborations.</p>
      </div>
    </main>
  );
}

function BuildingCard({
  status,
  statusBg,
  statusColor,
  title,
  tagline,
  year,
  description,
  tags,
}: {
  status: string;
  statusBg: string;
  statusColor: string;
  title: string;
  tagline: string;
  year: string;
  description: string;
  tags: string[];
}) {
  return (
    <div
      className="group relative overflow-hidden transition-all duration-300 ease-out hover:-translate-y-1"
      style={{
        backgroundColor: "#EDE8DF",
        border: "1px solid #E0D9CE",
        borderRadius: 8,
        padding: "20px 22px",
        cursor: "default",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = "#F5F0E8";
        e.currentTarget.style.borderColor = "#C84B31";
        e.currentTarget.style.boxShadow =
          "0 12px 28px -16px rgba(200, 75, 49, 0.35)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = "#EDE8DF";
        e.currentTarget.style.borderColor = "#E0D9CE";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      <span
        aria-hidden="true"
        className="absolute left-0 top-0 h-full w-[3px] origin-top scale-y-0 transition-transform duration-300 ease-out group-hover:scale-y-100"
        style={{ backgroundColor: "#C84B31" }}
      />

      <div className="mb-3 flex items-start justify-between gap-3">
        <span
          className="shrink-0"
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 10,
            textTransform: "uppercase",
            backgroundColor: statusBg,
            color: statusColor,
            padding: "3px 10px",
            borderRadius: 99,
            letterSpacing: "0.05em",
          }}
        >
          {status}
        </span>
      </div>

      <h3
        className="font-display transition-colors duration-300 group-hover:text-[#C84B31]"
        style={{
          fontWeight: 400,
          fontSize: "1.4rem",
          color: "#1A1A18",
          marginBottom: 4,
          lineHeight: 1.2,
        }}
      >
        {title}
      </h3>

      <p
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontWeight: 400,
          fontStyle: "italic",
          fontSize: 13,
          color: "#C84B31",
          marginBottom: 10,
        }}
      >
        {tagline}
      </p>

      <p
        className="label-mono"
        style={{
          fontSize: 11,
          color: "#7A7368",
          marginBottom: 12,
        }}
      >
        {year}
      </p>

      <p
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontWeight: 400,
          fontSize: 13,
          color: "#7A7368",
          lineHeight: 1.7,
        }}
      >
        {description}
      </p>


      <div className="mt-4 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="label-mono"
            style={{
              fontSize: 10,
              textTransform: "uppercase",
              backgroundColor: "#F5F0E8",
              color: "#7A7368",
              padding: "3px 8px",
              borderRadius: 4,
            }}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
      className="transition-colors duration-150"
      style={{ color: "#7A7368" }}
      onMouseEnter={(e) => (e.currentTarget.style.color = "#C84B31")}
      onMouseLeave={(e) => (e.currentTarget.style.color = "#7A7368")}
    >
      {children}
    </a>
  );
}
