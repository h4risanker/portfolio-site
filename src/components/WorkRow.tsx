import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { LinkLoader } from "./LinkLoader";

export type WorkRowData = {
  title: string;
  tags: string[];
  description: string;
  year: string;
  /** If provided, links to /work/$slug. */
  slug?: string;
  href?: string;
  /** If provided, intercepts click with a loader and opens in a new tab. */
  externalUrl?: string;
  status?: "Live" | "Failed" | "Sunset";
};

type Props = WorkRowData & {
  /** Visual size variant: 'home' for compact home list, 'work' for the /work page rows. */
  variant?: "home" | "work";
  showBullet?: boolean;
};

export function WorkRow({
  title,
  tags,
  description,
  year,
  slug,
  href,
  externalUrl,
  status,
  variant = "home",
  showBullet = false,
}: Props) {
  const [hover, setHover] = useState(false);
  const [loading, setLoading] = useState(false);

  const titleSize = variant === "home" ? "1.1rem" : "1.15rem";
  const padding = variant === "home" ? "20px 0" : "24px 0";

  const titleStyle: React.CSSProperties = {
    fontFamily: "'Playfair Display', serif",
    fontWeight: 400,
    fontSize: titleSize,
    lineHeight: 1.25,
    color: hover ? "#C84B31" : "#1A1A18",
    transition: "color 150ms ease, transform 150ms ease",
    transform: hover && variant === "work" ? "translateY(-2px)" : "translateY(0)",
    display: "inline-block",
  };

  const rowInner = (
    <div
      className="flex items-start justify-between gap-6"
      style={{
        padding,
        borderBottom: "1px solid #E0D9CE",
        cursor: "pointer",
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div className="flex items-start gap-3 min-w-0 flex-1">
        {showBullet && (
          <span
            aria-hidden="true"
            style={{
              display: "inline-block",
              width: 6,
              height: 6,
              borderRadius: 9999,
              backgroundColor: "#C84B31",
              marginTop: 10,
              flexShrink: 0,
            }}
          />
        )}
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 style={titleStyle}>{title}</h3>
            {status && (
              <StatusBadge status={status} />
            )}
          </div>
          <p
            className="label-mono mt-2"
            style={{ fontSize: 11, color: "#7A7368" }}
          >
            {tags.join(" · ")}
          </p>
          <p
            className="mt-2"
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 13,
              color: "#7A7368",
              lineHeight: 1.6,
            }}
          >
            {description}
          </p>
        </div>
      </div>
      <span
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 13,
          color: "#7A7368",
          flexShrink: 0,
          paddingTop: 4,
        }}
      >
        {year}
      </span>
    </div>
  );

  if (externalUrl) {
    return (
      <>
        <a
          href={externalUrl}
          target="_blank"
          rel="noreferrer"
          className="block"
          onClick={(e) => {
            e.preventDefault();
            if (loading) return;
            setLoading(true);
          }}
        >
          {rowInner}
        </a>
        {loading && (
          <LinkLoader
            label={title}
            onDone={() => {
              window.open(externalUrl, "_blank", "noopener,noreferrer");
              setLoading(false);
            }}
          />
        )}
      </>
    );
  }
  if (href) {
    return (
      <a href={href} className="block">
        {rowInner}
      </a>
    );
  }
  if (slug) {
    return (
      <Link to="/work/$slug" params={{ slug }} className="block">
        {rowInner}
      </Link>
    );
  }
  return (
    <Link to="/work" className="block">
      {rowInner}
    </Link>
  );
}

function StatusBadge({ status }: { status: "Live" | "Failed" | "Sunset" }) {
  const palette: Record<string, { bg: string; fg: string; label: string }> = {
    Live: { bg: "#EAF3DE", fg: "#27500A", label: "Live" },
    Failed: { bg: "#F5E2DC", fg: "#7A2A18", label: "Shut Down" },
    Sunset: { bg: "#F2E8D6", fg: "#7A5A18", label: "Sunset" },
  };
  const p = palette[status];
  return (
    <span
      className="label-mono"
      style={{
        backgroundColor: p.bg,
        color: p.fg,
        fontSize: 10,
        padding: "2px 8px",
        borderRadius: 9999,
        letterSpacing: "0.1em",
      }}
    >
      {p.label}
    </span>
  );
}
