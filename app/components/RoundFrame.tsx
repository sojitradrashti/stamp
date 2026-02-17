"use client";
import React from "react";

export default function RoundFrame({
    config,
    STAMP_W,
    STAMP_H,
    radiusOffset,
}: {
    config: any;
    STAMP_W: number;
    STAMP_H: number;
    radiusOffset: number;
}) {
    const cx = STAMP_W / 2;
    const cy = STAMP_H / 2;

    const baseRadius = Math.min(STAMP_W, STAMP_H) / 2;
    const radius = baseRadius - radiusOffset;

    const strokeWidth = config.strength;

    const styleMap: any = {
        dash: "6 4",
        dot: "2 6",
        mix: "6 4 2 4",
    };

    return (
        <circle
            cx={cx}
            cy={cy}
            r={radius - strokeWidth}
            fill="none"
            stroke="black"
            strokeWidth={strokeWidth}
            strokeDasharray={styleMap[config.style]}
        />
    );
}
