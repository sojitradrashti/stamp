"use client";

import { FrameBorderType, FrameConfig } from "./types";

export default function StampFrame({
    frame,
    STAMP_W,
    STAMP_H,
    textSafeRadius,
    textHeight = 0,
    color = "black",

}: {
    frame: FrameConfig;
    STAMP_W: number;
    STAMP_H: number;
    textSafeRadius?: number | null;
    textHeight?: number;
    color?: string;
}) {
    if (frame.shape !== "round" && frame.shape !== "oval") return null;
    if (!frame.outerEnabled && !frame.innerEnabled) return null;

    const cx = STAMP_W / 2;
    const cy = STAMP_H / 2;

    const isRound = frame.shape === "round";

    const baseRadius = isRound
        ? STAMP_W / 2
        : undefined;

    const baseRx = STAMP_W / 2;
    const baseRy = STAMP_H / 2;


    /* =======================================================
       SPACING CONSTANTS
    ======================================================== */

    const EDGE_GAP = 3;
    const TEXT_GAP = 2;
    const INNER_FRAME_GAP = 7;
    const DOUBLE_LINE_GAP = 1;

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

    const outerRadius = isRound
        ? baseRadius! - EDGE_GAP - (outerPair?.outer ?? 0) / 2
        : 0;

    const outerRx =
        baseRx - EDGE_GAP - (outerPair?.outer ?? 0) / 2;

    const outerRy =
        baseRy - EDGE_GAP - (outerPair?.outer ?? 0) / 2;


    /* =======================================================
       INNER FRAME CALCULATION
    ======================================================== */

    const innerPair = frame.innerEnabled
        ? getStrokePair(frame.innerStrength, frame.innerType)
        : null;

    const dynamicGap = textHeight > 0
        ? textHeight + 11
        : INNER_FRAME_GAP;

    let innerRadius = isRound
        ? outerRadius -
        (outerPair?.outer ?? 0) / 2 -
        TEXT_GAP -
        dynamicGap -
        (innerPair?.outer ?? 0) / 2
        : 0;

    const innerRx =
        outerRx -
        (outerPair?.outer ?? 0) / 2 -
        TEXT_GAP -
        dynamicGap -
        (innerPair?.outer ?? 0) / 2;

    const innerRy =
        outerRy -
        (outerPair?.outer ?? 0) / 2 -
        TEXT_GAP -
        dynamicGap -
        (innerPair?.outer ?? 0) / 2;

    if (
        innerPair &&
        (
            (isRound && innerRadius <= 0) ||
            (!isRound && (innerRx <= 0 || innerRy <= 0))
        )
    ) {
        return null;
    }

    /* =======================================================
       RENDER
    ======================================================== */

    return (
        <>
            {/* ================= OUTER FRAME ================= */}
            {frame.outerEnabled && outerPair && (
                <>
                    {/* Main outer line */}
                    {frame.shape === "round" ? (
                        <circle
                            cx={cx}
                            cy={cy}
                            r={outerRadius}
                            fill="none"
                            stroke={color}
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
                            stroke={color}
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
                                stroke={color}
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
                                stroke={color}
                                strokeWidth={outerPair.inner}
                                strokeDasharray={styleMap[frame.outerStyle as FrameStyle]}
                            />
                        ))}
                </>
            )}

            {/* ================= INNER FRAME ================= */}
            {frame.innerEnabled && innerPair && (
                <>
                    {/* Main inner line */}
                    {frame.shape === "round" ? (
                        <circle
                            cx={cx}
                            cy={cy}
                            r={innerRadius}
                            fill="none"
                            stroke={color}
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
                            stroke={color}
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
                                stroke={color}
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
                                stroke={color}
                                strokeWidth={innerPair.inner}
                                strokeDasharray={styleMap[frame.innerStyle as FrameStyle]}
                            />
                        ))}
                </>
            )}
        </>
    );
}
