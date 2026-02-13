// "use client"
// import React from "react";
// import { FrameConfig } from "./types";

// export default function StampFrame({
//     frame,
//     STAMP_W,
//     STAMP_H,
// }: {
//     frame: FrameConfig;
//     STAMP_W: number;
//     STAMP_H: number;
// }) {
//     const padding = 6
//     const GAP = frame.strength + 4;

//     const rectW = STAMP_W - padding * 2;
//     const rectH = STAMP_H - padding * 2;

//     const x1 = padding;
//     const y1 = padding;
//     const x2 = STAMP_W - padding;
//     const y2 = STAMP_H - padding;

//     let dashArray: string | undefined;
//     if (frame.style === "dash") dashArray = "6 4";
//     if (frame.style === "dot") dashArray = "2 3";
//     if (frame.style === "mix") dashArray = "6 3 2 3";

//     const SVG_MAX_RADIUS = Math.min(rectW, rectH) / 2;
//     const rx =
//         frame.shape === "round"
//             ? Math.min(frame.radius, SVG_MAX_RADIUS)
//             : 0;

//     const commonStroke = {
//         stroke: "black",
//         strokeDasharray: dashArray,
//         fill: "none",
//         strokeLinecap: "round" as const,
//     };

//     const getStrokePair = () => {
//         const base = frame.strength;

//         switch (frame.type) {
//             case "single":
//                 return { outer: base, inner: 0 };

//             case "double":
//                 return { outer: base, inner: base };

//             case "outline-thick":
//                 return { outer: base + 2, inner: base };

//             case "inline-thick":
//                 return { outer: base, inner: base + 2 };
//         }
//     };

//     const { outer, inner } = getStrokePair();

//     return (
//         <>
//             {frame.pages === "single" && (
//                 <>
//                     <rect
//                         x={padding}
//                         y={padding}
//                         width={rectW}
//                         height={rectH}
//                         rx={rx}
//                         ry={rx}
//                         strokeWidth={outer}
//                         {...commonStroke}
//                     />

//                     {inner > 0 && (
//                         <rect
//                             x={padding + GAP}
//                             y={padding + GAP}
//                             width={rectW - GAP * 2}
//                             height={rectH - GAP * 2}
//                             rx={rx}
//                             ry={rx}
//                             strokeWidth={inner}
//                             {...commonStroke}
//                         />
//                     )}
//                 </>
//             )}

//             {frame.pages === "double" && (
//                 <>
//                     <line x1={x1} y1={y1} x2={x2} y2={y1} strokeWidth={outer} {...commonStroke} />
//                     {inner > 0 && <line x1={x1} y1={y1 + GAP} x2={x2} y2={y1 + GAP} strokeWidth={inner} {...commonStroke} />}
//                     <line x1={x1} y1={y2} x2={x2} y2={y2} strokeWidth={outer} {...commonStroke} />
//                     {inner > 0 && <line x1={x1} y1={y2 - GAP} x2={x2} y2={y2 - GAP} strokeWidth={inner} {...commonStroke} />}
//                 </>
//             )}

//             {frame.pages === "all" && (
//                 <>
//                     <line x1={x1} y1={y1} x2={x1} y2={y2} strokeWidth={outer} {...commonStroke} />
//                     {inner > 0 && <line x1={x1 + GAP} y1={y1} x2={x1 + GAP} y2={y2} strokeWidth={inner} {...commonStroke} />}
//                     <line x1={x2} y1={y1} x2={x2} y2={y2} strokeWidth={outer} {...commonStroke} />
//                     {inner > 0 && <line x1={x2 - GAP} y1={y1} x2={x2 - GAP} y2={y2} strokeWidth={inner} {...commonStroke} />}
//                 </>
//             )}
//         </>
//     );
// }
