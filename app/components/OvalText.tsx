"use client";

import React from "react";
import { measureTextWidth } from "./types";

type Props = {
    text: string;
    cx: number;
    cy: number;
    rx: number; // horizontal radius
    ry: number; // vertical radius
    fontSize: number;
    fontFamily: string;
    bold?: boolean;
    italic?: boolean;
    letterSpacing?: number;
    position?: "top" | "bottom";
};

export default function OvalText({
    text,
    cx,
    cy,
    rx,
    ry,
    fontSize,
    fontFamily,
    bold = false,
    italic = false,
    letterSpacing = 0,
    position = "top",
}: Props) {
    if (!text) return null;

    const chars = text.split("");

    /* ===============================
       Ellipse Circumference (Ramanujan)
    ================================ */
    const circumference =
        Math.PI *
        (3 * (rx + ry) -
            Math.sqrt((3 * rx + ry) * (rx + 3 * ry)));

    /* ===============================
       Total Text Arc Width
    ================================ */
    const totalWidth = chars.reduce((acc, char) => {
        return acc + measureTextWidth(char, fontSize, fontFamily) + letterSpacing;
    }, 0);

    const totalAngle = (totalWidth / circumference) * 360;

    let startAngle =
        position === "top"
            ? -90 - totalAngle / 2
            : 90 + totalAngle / 2;

    return (
        <>
            {chars.map((char, i) => {
                const charWidth =
                    measureTextWidth(char, fontSize, fontFamily) +
                    letterSpacing;

                const charAngle =
                    (charWidth / circumference) * 360;

                const angle =
                    position === "top"
                        ? startAngle + charAngle / 2
                        : startAngle - charAngle / 2;

                const rad = (angle * Math.PI) / 180;

                /* ===============================
                   Ellipse Position Formula
                   x = cx + rx cosθ
                   y = cy + ry sinθ
                ================================ */
                const x = cx + rx * Math.cos(rad);
                const y = cy + ry * Math.sin(rad);

                /* ===============================
                   Tangent Rotation for Ellipse
                   derivative based rotation
                ================================ */
                const dx = -rx * Math.sin(rad);
                const dy = ry * Math.cos(rad);

                let rotation =
                    (Math.atan2(dy, dx) * 180) / Math.PI;

                if (position === "bottom") {
                    rotation += 180;
                }

                startAngle =
                    position === "top"
                        ? startAngle + charAngle
                        : startAngle - charAngle;

                return (
                    <text
                        key={i}
                        x={x}
                        y={y}
                        fontSize={fontSize}
                        fontFamily={fontFamily}
                        fontWeight={bold ? "bold" : "normal"}
                        fontStyle={italic ? "italic" : "normal"}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        transform={`rotate(${rotation} ${x} ${y})`}
                    >
                        {char}
                    </text>
                );
            })}
        </>
    );
}
