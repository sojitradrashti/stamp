"use client";

import { FrameBorderType, FrameConfig } from "./types";

export default function StampFrame({
  frame,
  STAMP_W,
  STAMP_H,
}: {
  frame: FrameConfig;
  STAMP_W: number;
  STAMP_H: number;
}) {
  if (frame.shape !== "round" && frame.shape !== "oval") return null;
  if (!frame.outerEnabled && !frame.innerEnabled) return null;

  const cx = STAMP_W / 2;
  const cy = STAMP_H / 2;

  const baseRadius = Math.min(STAMP_W, STAMP_H) / 2;

  /* =======================================================
     SPACING CONSTANTS
  ======================================================== */

  const EDGE_GAP = 2;
  const TEXT_GAP = 2;
  const INNER_FRAME_GAP = 15;
  const DOUBLE_LINE_GAP = 2;

  /* =======================================================
     STYLE MAP
  ======================================================== */

  type FrameStyle = "round" | "dash" | "dot" | "mix";

  const styleMap: Record<FrameStyle, string | undefined> = {
    round: undefined,
    dash: "3 2",
    dot: "2 3",
    mix: "6 3 2 3",
  };

  /* =======================================================
     STROKE LOGIC
  ======================================================== */

  const getStrokePair = (
    strength: number,
    type: FrameBorderType
  ) => {
    const base = strength;

    switch (type) {
      case "single":
        return { outer: base, inner: 0 };
      case "double":
        return { outer: base, inner: base };
      case "outline-thick":
        return { outer: base * 2, inner: base };
      case "inline-thick":
        return { outer: base, inner: base * 2 };
      default:
        return { outer: base, inner: 0 };
    }
  };

  /* =======================================================
     OUTER FRAME CALCULATION
  ======================================================== */

  const outerPair = frame.outerEnabled
    ? getStrokePair(frame.outerStrength, frame.outerType)
    : null;

  const outerRadius =
    baseRadius - EDGE_GAP - (outerPair?.outer ?? 0) / 2;

  const outerRx =
    STAMP_W / 2 - EDGE_GAP - (outerPair?.outer ?? 0) / 2;

  const outerRy =
    STAMP_H / 2 - EDGE_GAP - (outerPair?.outer ?? 0) / 2;

  /* =======================================================
     INNER FRAME CALCULATION
  ======================================================== */

  const innerPair = frame.innerEnabled
    ? getStrokePair(frame.innerStrength, frame.innerType)
    : null;

  const innerRadius =
    outerRadius -
    (outerPair?.outer ?? 0) / 2 -
    TEXT_GAP -
    INNER_FRAME_GAP -
    (innerPair?.outer ?? 0) / 2;

  const innerRx =
    outerRx -
    (outerPair?.outer ?? 0) / 2 -
    TEXT_GAP -
    INNER_FRAME_GAP -
    (innerPair?.outer ?? 0) / 2;

  const innerRy =
    outerRy -
    (outerPair?.outer ?? 0) / 2 -
    TEXT_GAP -
    INNER_FRAME_GAP -
    (innerPair?.outer ?? 0) / 2;

  if (innerPair && (innerRadius <= 0 || innerRx <= 0 || innerRy <= 0))
    return null;

  /* =======================================================
     RENDER
  ======================================================== */

  return (
    <>
      {/* ================= OUTER FRAME ================= */}
      {frame.outerEnabled && outerPair && outerRadius > 0 && (
        <>
          {/* Main outer line */}
          {frame.shape === "round" ? (
            <circle
              cx={cx}
              cy={cy}
              r={outerRadius}
              fill="none"
              stroke="black"
              strokeWidth={outerPair.outer}
              strokeDasharray={styleMap[frame.outerStyle as FrameStyle]}
              strokeLinecap="butt"
            />
          ) : (
            <ellipse
              cx={cx}
              cy={cy}
              rx={outerRx}
              ry={outerRy}
              fill="none"
              stroke="black"
              strokeWidth={outerPair.outer}
              strokeDasharray={styleMap[frame.outerStyle as FrameStyle]}
              strokeLinecap="butt"
            />
          )}

          {/* Second line (double / thick) */}
          {outerPair.inner > 0 &&
            (frame.shape === "round" ? (
              <circle
                cx={cx}
                cy={cy}
                r={
                  outerRadius -
                  outerPair.outer / 2 -
                  DOUBLE_LINE_GAP -
                  outerPair.inner / 2
                }
                fill="none"
                stroke="black"
                strokeWidth={outerPair.inner}
                strokeDasharray={styleMap[frame.outerStyle as FrameStyle]}
              />
            ) : (
              <ellipse
                cx={cx}
                cy={cy}
                rx={
                  outerRx -
                  outerPair.outer / 2 -
                  DOUBLE_LINE_GAP -
                  outerPair.inner / 2
                }
                ry={
                  outerRy -
                  outerPair.outer / 2 -
                  DOUBLE_LINE_GAP -
                  outerPair.inner / 2
                }
                fill="none"
                stroke="black"
                strokeWidth={outerPair.inner}
                strokeDasharray={styleMap[frame.outerStyle as FrameStyle]}
              />
            ))}
        </>
      )}

      {/* ================= INNER FRAME ================= */}
      {frame.innerEnabled && innerPair && innerRadius > 0 && (
        <>
          {/* Main inner line */}
          {frame.shape === "round" ? (
            <circle
              cx={cx}
              cy={cy}
              r={innerRadius}
              fill="none"
              stroke="black"
              strokeWidth={innerPair.outer}
              strokeDasharray={styleMap[frame.innerStyle as FrameStyle]}
            />
          ) : (
            <ellipse
              cx={cx}
              cy={cy}
              rx={innerRx}
              ry={innerRy}
              fill="none"
              stroke="black"
              strokeWidth={innerPair.outer}
              strokeDasharray={styleMap[frame.innerStyle as FrameStyle]}
            />
          )}

          {/* Second inner line */}
          {innerPair.inner > 0 &&
            (frame.shape === "round" ? (
              <circle
                cx={cx}
                cy={cy}
                r={
                  innerRadius -
                  innerPair.outer / 2 -
                  DOUBLE_LINE_GAP -
                  innerPair.inner / 2
                }
                fill="none"
                stroke="black"
                strokeWidth={innerPair.inner}
                strokeDasharray={styleMap[frame.innerStyle as FrameStyle]}
              />
            ) : (
              <ellipse
                cx={cx}
                cy={cy}
                rx={
                  innerRx -
                  innerPair.outer / 2 -
                  DOUBLE_LINE_GAP -
                  innerPair.inner / 2
                }
                ry={
                  innerRy -
                  innerPair.outer / 2 -
                  DOUBLE_LINE_GAP -
                  innerPair.inner / 2
                }
                fill="none"
                stroke="black"
                strokeWidth={innerPair.inner}
                strokeDasharray={styleMap[frame.innerStyle as FrameStyle]}
              />
            ))}
        </>
      )}
    </>
  );
}
