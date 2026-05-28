import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { WorkRow } from "../components/WorkRow";
import { caseStudies, projects } from "../lib/work-data";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: "Work — Harisanker" },
      {
        name: "description",
        content:
          "Selected case studies and projects by Harisanker — product, research, and design work across EV, no-code, and marketplaces.",
      },
      { property: "og:title", content: "Work — Harisanker" },
      {
        property: "og:description",
        content:
          "Selected case studies and projects by Harisanker — product, research, and design.",
      },
    ],
  }),
  component: WorkPage,
});

type Tab = "case-studies" | "projects";

function WorkPage() {
  const [tab, setTab] = useState<Tab>("case-studies");

  return (
    <main className="container-editorial pt-16 pb-24">
      <header>
        <h1
          className="font-display"
          style={{
            fontWeight: 700,
            fontSize: "3rem",
            lineHeight: 1.05,
            color: "#1A1A18",
            letterSpacing: "-0.01em",
          }}
        >
          Work
        </h1>
        <p
          className="mt-4"
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "1rem",
            color: "#7A7368",
            lineHeight: 1.6,
          }}
        >
          A collection of case studies and projects.
        </p>
      </header>

      <div className="mt-10">
        <div className="flex items-center gap-8">
          <TabButton
            active={tab === "case-studies"}
            onClick={() => setTab("case-studies")}
          >
            Case Studies
          </TabButton>
          <TabButton
            active={tab === "projects"}
            onClick={() => setTab("projects")}
          >
            Projects
          </TabButton>
        </div>
        <hr
          className="border-0"
          style={{ borderTop: "1px solid #E0D9CE" }}
        />
      </div>

      <section className="mt-2">
        {tab === "case-studies" && (
          <TabPanel key="case-studies">
            {caseStudies.map((item) => (
              <WorkRow
                key={item.slug}
                title={item.title}
                tags={item.tags}
                description={item.description}
                year={item.year}
                slug={item.externalUrl ? undefined : item.slug}
                externalUrl={item.externalUrl}
                variant="work"
              />
            ))}
          </TabPanel>
        )}
        {tab === "projects" && (
          <TabPanel key="projects">
            {projects.map((item) => (
              <WorkRow
                key={item.slug}
                title={item.title}
                tags={item.tags}
                description={item.description}
                year={item.year}
                status={item.status}
                slug={item.externalUrl ? undefined : item.slug}
                externalUrl={item.externalUrl}
                variant="work"
              />
            ))}
          </TabPanel>
        )}
      </section>
    </main>
  );
}

function TabButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="transition-colors duration-150"
      style={{
        fontFamily: "'DM Sans', sans-serif",
        fontWeight: 500,
        fontSize: 14,
        color: active ? "#1A1A18" : "#7A7368",
        paddingBottom: 10,
        borderBottom: active
          ? "2px solid #C84B31"
          : "2px solid transparent",
        background: "transparent",
        cursor: "pointer",
      }}
      onMouseEnter={(e) => {
        if (!active) e.currentTarget.style.color = "#1A1A18";
      }}
      onMouseLeave={(e) => {
        if (!active) e.currentTarget.style.color = "#7A7368";
      }}
    >
      {children}
    </button>
  );
}

function TabPanel({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        animation: "reveal-up 200ms ease forwards",
        opacity: 0,
        transform: "translateY(6px)",
      }}
    >
      {children}
    </div>
  );
}
