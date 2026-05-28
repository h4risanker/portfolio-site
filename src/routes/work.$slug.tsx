import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { workItems, getNeighbors } from "../lib/work-data";

export const Route = createFileRoute("/work/$slug")({
  head: ({ params }) => {
    const item = workItems.find((w) => w.slug === params?.slug);
    const title = item ? `${item.title} — Harisanker` : "Work — Harisanker";
    const desc = item?.summary ?? "A case study from Harisanker's portfolio.";
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
      ],
    };
  },
  loader: ({ params }) => {
    const item = workItems.find((w) => w.slug === params.slug);
    if (!item) throw notFound();
    return { item };
  },
  notFoundComponent: () => (
    <main className="container-editorial pt-24 pb-24 text-center">
      <h1 className="font-display text-3xl">Not found</h1>
      <p className="mt-3" style={{ color: "#7A7368" }}>
        That case study doesn&rsquo;t exist.
      </p>
      <Link
        to="/work"
        className="mt-6 inline-block"
        style={{ color: "#C84B31" }}
      >
        ← Back to work
      </Link>
    </main>
  ),
  component: WorkDetail,
});

function ImagePlaceholder() {
  return (
    <div
      className="flex items-center justify-center"
      style={{
        border: "1px dashed #E0D9CE",
        backgroundColor: "#EDE8DF",
        aspectRatio: "16 / 9",
        width: "100%",
        borderRadius: 4,
      }}
    >
      <span
        className="label-mono"
        style={{ fontSize: 12, color: "#7A7368", letterSpacing: "0.1em" }}
      >
        [ Image / Diagram ]
      </span>
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p
      className="label-mono"
      style={{ fontSize: 11, color: "#7A7368", letterSpacing: "0.1em" }}
    >
      {children}
    </p>
  );
}

function WorkDetail() {
  const { slug } = Route.useParams();
  const item = workItems.find((w) => w.slug === slug)!;
  const { prev, next } = getNeighbors(item.slug);

  return (
    <main
      className="mx-auto pt-12 pb-24"
      style={{ maxWidth: 680, paddingLeft: 24, paddingRight: 24 }}
    >
      <Link
        to="/work"
        className="transition-colors duration-150"
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 13,
          color: "#7A7368",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.color = "#C84B31")}
        onMouseLeave={(e) => (e.currentTarget.style.color = "#7A7368")}
      >
        ← Work
      </Link>

      <header className="mt-8">
        <h1
          className="font-display"
          style={{
            fontWeight: 700,
            fontSize: "2.2rem",
            lineHeight: 1.15,
            color: "#1A1A18",
            letterSpacing: "-0.01em",
          }}
        >
          {item.title}
        </h1>
        <p
          className="label-mono mt-4"
          style={{ fontSize: 11, color: "#7A7368" }}
        >
          {item.tags.join(" · ")}
        </p>
        <p
          className="mt-2"
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 13,
            color: "#7A7368",
          }}
        >
          {[item.year, item.status].filter(Boolean).join(" · ")}
        </p>
        <p
          className="mt-6"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontStyle: "italic",
            fontWeight: 400,
            fontSize: "1.05rem",
            color: "#7A7368",
            lineHeight: 1.6,
          }}
        >
          {item.summary}
        </p>
        <hr
          className="mt-8 border-0"
          style={{ borderTop: "1px solid #E0D9CE" }}
        />
      </header>

      {item.pdfUrl && <PdfShowcase url={item.pdfUrl} title={item.title} />}

      <div style={{ marginTop: 80 }}>
        {(item.sections ?? []).map((s: { label: string; body: string }, i: number) => (
          <section
            key={s.label}
            style={{ marginTop: i === 0 ? 0 : 80 }}
          >
            <SectionLabel>{s.label}</SectionLabel>
            <p
              className="mt-4"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "1rem",
                lineHeight: 1.75,
                color: "#1A1A18",
              }}
            >
              {s.body}
            </p>
            {(s.label === "Process" || s.label === "Overview") && (
              <div className="mt-8">
                <ImagePlaceholder />
              </div>
            )}
          </section>
        ))}

        {!item.sections && (
          <section>
            <SectionLabel>Overview</SectionLabel>
            <p
              className="mt-4"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "1rem",
                lineHeight: 1.75,
                color: "#1A1A18",
              }}
            >
              Detailed write-up coming soon.
            </p>
          </section>
        )}
      </div>

      <hr
        className="mt-24 border-0"
        style={{ borderTop: "1px solid #E0D9CE" }}
      />

      <nav className="mt-6 flex items-center justify-between gap-4">
        <div>
          {prev ? (
            <Link
              to="/work/$slug"
              params={{ slug: prev.slug }}
              className="transition-colors duration-150"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 13,
                color: "#7A7368",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#C84B31")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#7A7368")}
            >
              ← Previous
            </Link>
          ) : (
            <span />
          )}
        </div>
        <div>
          {next ? (
            <Link
              to="/work/$slug"
              params={{ slug: next.slug }}
              className="transition-colors duration-150"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 13,
                color: "#7A7368",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#C84B31")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#7A7368")}
            >
              Next →
            </Link>
          ) : (
            <span />
          )}
        </div>
      </nav>

      <div
        className="mt-24 text-center"
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 14,
          color: "#7A7368",
          lineHeight: 1.8,
        }}
      >
        <p>Interested in working together?</p>
        <p className="mt-2">
          <a
            href="mailto:h4risanker@gmail.com"
            style={{ color: "#C84B31" }}
          >
            Get in touch →
          </a>
        </p>
      </div>
    </main>
  );
}

function PdfShowcase({ url, title }: { url: string; title: string }) {
  return (
    <section className="mt-12">
      <div
        className="flex items-center justify-between gap-4 flex-wrap"
        style={{
          padding: "14px 18px",
          backgroundColor: "#EDE8DF",
          border: "1px solid #E0D9CE",
          borderBottom: "none",
          borderTopLeftRadius: 8,
          borderTopRightRadius: 8,
        }}
      >
        <div className="flex items-center gap-3">
          <span
            aria-hidden
            style={{
              display: "inline-flex",
              width: 28,
              height: 28,
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 6,
              backgroundColor: "#C84B31",
              color: "#FAF6EE",
              fontSize: 13,
            }}
          >
            ✦
          </span>
          <div>
            <p
              className="label-mono"
              style={{ fontSize: 10, color: "#7A7368", letterSpacing: "0.12em" }}
            >
              CASE DECK · PDF
            </p>
            <p
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 14,
                color: "#1A1A18",
                marginTop: 2,
              }}
            >
              Flip through the full story
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <a
            href={url}
            target="_blank"
            rel="noreferrer"
            className="label-mono transition-colors"
            style={{
              fontSize: 11,
              color: "#7A7368",
              letterSpacing: "0.1em",
              textDecoration: "none",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#C84B31")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#7A7368")}
          >
            OPEN ↗
          </a>
          <a
            href={url}
            download
            className="label-mono transition-colors"
            style={{
              fontSize: 11,
              color: "#7A7368",
              letterSpacing: "0.1em",
              textDecoration: "none",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#C84B31")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#7A7368")}
          >
            DOWNLOAD ↓
          </a>
        </div>
      </div>
      <div
        style={{
          border: "1px solid #E0D9CE",
          borderBottomLeftRadius: 8,
          borderBottomRightRadius: 8,
          overflow: "hidden",
          backgroundColor: "#1A1A18",
        }}
      >
        <iframe
          src={`${url}#view=FitH&toolbar=1`}
          title={`${title} — PDF preview`}
          style={{
            width: "100%",
            height: "80vh",
            border: "none",
            display: "block",
            backgroundColor: "#1A1A18",
          }}
        />
      </div>
      <p
        className="mt-3 text-center"
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontStyle: "italic",
          fontSize: 12,
          color: "#7A7368",
        }}
      >
        Best viewed full-screen — hit OPEN to pop it out.
      </p>
    </section>
  );
}
