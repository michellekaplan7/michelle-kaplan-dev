import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Michelle Kaplan — Curious by nature. Creative by code.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const manrope = await readFile(
  join(process.cwd(), "assets/Manrope-ExtraBold.ttf"),
);

const sparkAngles = [0, 45, 90, 135];

function Spark({ size, color }: { size: number; color: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      {sparkAngles.map((angle) => (
        <line
          key={angle}
          x1="50"
          y1="6"
          x2="50"
          y2="94"
          stroke={color}
          strokeWidth="13"
          strokeLinecap="round"
          transform={`rotate(${angle} 50 50)`}
        />
      ))}
    </svg>
  );
}

// The link preview shown when the site is shared. Mirrors the home page hero.
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        background: "#f7f5ef",
        color: "#22211f",
        fontFamily: "Manrope",
      }}
    >
      {/* Hero art */}
      <div
        style={{
          position: "absolute",
          left: 755,
          top: 75,
          width: 350,
          height: 350,
          borderRadius: 175,
          background: "#ffdb58",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 980,
          top: 375,
          width: 190,
          height: 170,
          borderRadius: "50%",
          background: "#d9c4f4",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 725,
          top: 405,
          width: 150,
          height: 138,
          borderRadius: "50%",
          background: "#b6c3f6",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 795,
          top: 165,
          width: 300,
          height: 290,
          display: "flex",
          flexDirection: "column",
          background: "#fffdf7",
          border: "2px solid #e4ded2",
          borderRadius: 22,
          overflow: "hidden",
          transform: "rotate(7deg)",
          boxShadow: "0 20px 45px rgba(48, 44, 36, 0.14)",
        }}
      >
        <div
          style={{
            height: 40,
            display: "flex",
            alignItems: "center",
            gap: 9,
            paddingLeft: 16,
            background: "#e7d9f6",
          }}
        >
          {["#f17c68", "#f1c95b", "#8ecb8e"].map((color) => (
            <div
              key={color}
              style={{
                width: 11,
                height: 11,
                borderRadius: 6,
                background: color,
              }}
            />
          ))}
        </div>
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "linear-gradient(145deg, #fffaf0, #f1e7f8)",
          }}
        >
          <Spark size={150} color="#f17a56" />
        </div>
      </div>
      <div
        style={{ position: "absolute", left: 1105, top: 85, display: "flex" }}
      >
        <Spark size={48} color="#f06b4f" />
      </div>

      {/* Copy */}
      <div
        style={{
          position: "absolute",
          left: 72,
          top: 0,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <div style={{ fontSize: 34, marginBottom: 30 }}>Michelle Kaplan</div>
        <div style={{ fontSize: 78, lineHeight: 1.04, letterSpacing: -5 }}>
          Curious by nature.
        </div>
        <div
          style={{
            fontSize: 78,
            lineHeight: 1.04,
            letterSpacing: -5,
            color: "#f06b4f",
          }}
        >
          Creative by code.
        </div>
        <div style={{ fontSize: 26, marginTop: 34, color: "#716f69" }}>
          michellekaplan.dev
        </div>
      </div>
    </div>,
    {
      ...size,
      fonts: [{ name: "Manrope", data: manrope, weight: 800, style: "normal" }],
    },
  );
}
