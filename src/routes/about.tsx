import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Harisanker" },
      {
        name: "description",
        content:
          "About Harisanker — a product manager who approaches every problem like a craft.",
      },
      { property: "og:title", content: "About — Harisanker" },
      {
        property: "og:description",
        content:
          "Product manager, designer, artist. Bio, skills, interests, and experience.",
      },
    ],
  }),
  component: AboutPage,
});

const skills = [
  "Product Management",
  "UX Research",
  "Data Analysis",
  "Go-to-Market",
  "Design Thinking",
  "User Research",
  "Business Development",
  "Product Design",
  "Gen AI",
];

const interests = [
  "Illustration",
  "Fitness",
  "Sculpting",
  "Cooking",
  "Movie Recommendations",
  "Content Creation",
];

const experience = [
  {
    role: "Product Manager",
    company: "Furo.fit",
    location: "Bangalore, India",
    href: "https://furo.fit" as string | undefined,
    year: "Mar 2025 – Present",
    body: "Currently building at furo.fit — a health and fitness platform. I own end-to-end product execution here: scoping features, running sprints, working with design and engineering, and shipping. Most of what I've learned about moving fast without breaking things happened in this role.",
  },
  {
    role: "Product Management Associate",
    company: "Knometrix Technologies",
    location: "Bangalore, India",
    href: undefined,
    year: "Nov 2022 – Nov 2024",
    body: "My first real product role. I worked across 10+ client products doing user research, writing specs, building wireframes, and figuring out what it actually means to ship something people use. I learned that good product work is mostly listening, a little writing, and a lot of iteration.",
  },
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p
      className="label-mono"
      style={{
        fontSize: 11,
        color: "#7A7368",
        letterSpacing: "0.1em",
      }}
    >
      {children}
    </p>
  );
}

function TagPill({ children }: { children: React.ReactNode }) {
  return (
    <span
      style={{
        backgroundColor: "#EDE8DF",
        color: "#1A1A18",
        fontFamily: "'DM Sans', sans-serif",
        fontWeight: 400,
        fontSize: 13,
        padding: "5px 12px",
        borderRadius: 4,
        display: "inline-block",
      }}
    >
      {children}
    </span>
  );
}

function AboutPage() {
  return (
    <main className="container-editorial pt-16 pb-24">
      <header>
        <h1
          className="font-display"
          style={{
            fontWeight: 700,
            fontSize: "2.8rem",
            lineHeight: 1.05,
            color: "#1A1A18",
            letterSpacing: "-0.01em",
          }}
        >
          Harisanker
        </h1>
        <p
          className="mt-3"
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "1rem",
            color: "#7A7368",
          }}
        >
          Product Manager · Designer · Artist
        </p>
        <hr
          className="mt-8 border-0"
          style={{ borderTop: "1px solid #E0D9CE" }}
        />
      </header>

      <section className="mt-10">
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "1rem",
            lineHeight: 1.75,
            color: "#1A1A18",
            marginBottom: 20,
          }}
        >
          I'm in my mid-20s, figuring things out and building things while I do. I got into product management because I was always the person asking why — why does this feel broken, why isn't anyone talking to the user, why are we building this at all. I think in systems, work best when I'm close to the problem, and I have a hard time shipping something I wouldn't use myself.
        </p>
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "1rem",
            lineHeight: 1.75,
            color: "#1A1A18",
            marginBottom: 20,
          }}
        >
          Outside work I'm deep into endurance training (trying) with a goal of completing an Ironman before I hit 30. When I'm not training, I'm watching films I can't stop thinking about, cooking something I definitely improvised, or going down some random rabbit hole.
        </p>
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "1rem",
            lineHeight: 1.75,
            color: "#1A1A18",
          }}
        >
          I want to build things that outlive my time here — proof that I showed up, paid attention, and gave a damn.
        </p>
      </section>

      <section className="mt-20">
        <SectionLabel>Skills</SectionLabel>
        <div className="mt-4 flex flex-wrap gap-2">
          {skills.map((s) => (
            <TagPill key={s}>{s}</TagPill>
          ))}
        </div>
      </section>

      <section className="mt-20">
        <SectionLabel>Interests</SectionLabel>
        <div className="mt-4 flex flex-wrap gap-2">
          {interests.map((s) => (
            <TagPill key={s}>{s}</TagPill>
          ))}
        </div>
      </section>

      <section className="mt-20">
        <SectionLabel>Experience</SectionLabel>
        <div className="mt-4">
          {experience.map((e) => (
            <div
              key={e.role + e.company}
              style={{
                padding: "24px 0",
                borderBottom: "1px solid #E0D9CE",
              }}
            >
              <div className="flex items-start justify-between gap-6">
                <div className="min-w-0 flex-1">
                  <p
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontWeight: 500,
                      fontSize: 14,
                      color: "#1A1A18",
                    }}
                  >
                    {e.role}
                  </p>
                  {e.href ? (
                    <a
                      href={e.href}
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontWeight: 400,
                        fontSize: 14,
                        color: "#C84B31",
                      }}
                    >
                      {e.company}
                    </a>
                  ) : (
                    <span
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontWeight: 400,
                        fontSize: 14,
                        color: "#C84B31",
                      }}
                    >
                      {e.company}
                    </span>
                  )}
                </div>
                <span
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: 13,
                    color: "#7A7368",
                    flexShrink: 0,
                    paddingTop: 2,
                  }}
                >
                  {e.location} · {e.year}
                </span>
              </div>
              <p
                className="mt-3"
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 14,
                  color: "#7A7368",
                  lineHeight: 1.75,
                }}
              >
                {e.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section
        className="mt-20"
        style={{ textAlign: "center" }}
      >
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 400,
            fontSize: 13,
            fontStyle: "italic",
            color: "#7A7368",
          }}
        >
          If something here resonated — or you just want to talk fitness, film, or product — say hi.
        </p>
        <a
          href="mailto:h4risanker@gmail.com"
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 500,
            fontSize: 13,
            color: "#C84B31",
            textDecoration: "none",
            display: "inline-block",
            marginTop: 8,
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.textDecoration = "underline";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.textDecoration = "none";
          }}
        >
          → h4risanker@gmail.com
        </a>
      </section>
    </main>
  );
}
