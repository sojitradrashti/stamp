"use client";

import React from "react";
import { measureTextWidth } from "./types";

type Props = {
  text: string;
  cx: number;
  cy: number;
  radius: number;
  fontSize: number;
  fontFamily: string;
  bold?: boolean;
  italic?: boolean;
  letterSpacing?: number;
  position?: "top" | "bottom";
};

export default function CircularText({
  text,
  cx,
  cy,
  radius,
  fontSize,
  fontFamily,
  bold = false,
  italic = false,
  letterSpacing = 0,
  position = "top",
}: Props) {
  if (!text) return null;

  const chars = text.split("");
  const circumference = 2 * Math.PI * radius;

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
          measureTextWidth(char, fontSize, fontFamily) + letterSpacing;

        const charAngle = (charWidth / circumference) * 360;

        const angle =
          position === "top"
            ? startAngle + charAngle / 2
            : startAngle - charAngle / 2;

        const rad = (angle * Math.PI) / 180;

        const x = cx + radius * Math.cos(rad);
        const y = cy + radius * Math.sin(rad);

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
            transform={`rotate(${
              position === "top" ? angle + 90 : angle - 90
            } ${x} ${y})`}
          >
            {char}
          </text>
        );
      })}
    </>
  );
}
