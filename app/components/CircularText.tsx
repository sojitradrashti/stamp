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
  align?: "left" | "center" | "right";
  angleOffset?: number;
  radiusOffset?: number;
  fill?: string;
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
  align = "center",
  angleOffset = 0,
  radiusOffset = 0,
  fill = "black",
}: Props) {

  if (!text) return null;

  const chars = text.split("");

  const safeRadius = Math.max(0, radius + radiusOffset);

  const circumference = 2 * Math.PI * safeRadius;

  const totalWidth = chars.reduce((acc, char) => {
    return acc + measureTextWidth(char, fontSize, fontFamily) + letterSpacing;
  }, 0);

  const totalAngle = (totalWidth / circumference) * 360;

  let startAngle = 0;

  if (position === "top") {

    let anchor = 0;

    if (align === "center") anchor = 270;
    if (align === "left") anchor = 180;
    if (align === "right") anchor = 0;

    startAngle = anchor - totalAngle / 2 + angleOffset;
  }

  if (position === "bottom") {

    let anchor = 180;

    if (align === "center") anchor = 90;
    if (align === "left") anchor = 180;
    if (align === "right") anchor = 0;

    startAngle = anchor + totalAngle / 2 + angleOffset;
  }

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

        const x = cx + safeRadius * Math.cos(rad);
        const y = cy + safeRadius * Math.sin(rad);

        let rotation =
          position === "top"
            ? angle + 90
            : angle - 90;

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
             fill={fill}
          >
            {char}
          </text>
        );
      })}
    </>
  );
}