// "use client"

// import Image from "next/image";
// import { useEffect, useRef, useState } from "react";
// import jsPDF from "jspdf";

// import TextPanel from "./components/TextPanel";
// import FramePanel from "./components/FramePanel";
// import GraphicPanel from "./components/GraphicPanel";
// import ClipartPanel from "./components/ClipartPanel";
// import StampFrame from "./components/StampFrame";

// import {
//     createEmptyLine,
//     clamp,
//     getAutoFontSize,
//     measureTextMetrics,
//     measureTextWidth,
//     moveLine,
//     FONTS,
//     FONT_SIZES,
//     CLIPART_DATA,
//     MIN_INVERT_PADDING,
//     MAX_INVERT_PADDING,
//     LINE_GAP_PX,
//     type Line,
//     type FrameConfig,
//     type StampImage,
// } from "./components/types";

// export default function Page() {
//     const [activeTab, setActiveTab] = useState<"text" | "frame" | "graphic" | "clipart">("text");
//     const [lines, setLines] = useState<Line[]>([createEmptyLine()]);

//     const [frame, setFrame] = useState<FrameConfig>({ enabled: false, strength: 1, type: "single", style: "round", shape: "square", pages: "single", radius: 5 });

//     const [graphicImage, setGraphicImage] = useState<StampImage | null>(null);
//     const [clipartImage, setClipartImage] = useState<StampImage | null>(null);

//     const [mounted, setMounted] = useState(false);
//     useEffect(() => setMounted(true), []);

//     const MIN_ZOOM = 25;
//     const MAX_ZOOM = 375;
//     const STEP = 25;
//     const [zoom, setZoom] = useState(375);
//     const scale = zoom / 100;

//     const MM_TO_PX = 96 / 25.4;
//     const MM_PX = MM_TO_PX;

//     const RULER = 36;
//     const CANVAS_W = 50 * MM_TO_PX; // ≈ 189px
//     const CANVAS_H = 30 * MM_TO_PX; // ≈ 113px
//     const STAMP_W = CANVAS_W;
//     const STAMP_H = CANVAS_H;
//     const BASE_W = RULER + CANVAS_W + 8 + 2;
//     const BASE_H = RULER + CANVAS_H + 8 + 2;
//     const scaledW = BASE_W * scale;
//     const scaledH = BASE_H * scale;

//     const tabClass = (tab: string) => `rounded-[10px] py-[10px] border border-blue-900 transition ${activeTab === tab ? "bg-blue-900 text-white" : "bg-white text-blue-900 "}`;

//     useEffect(() => { /* placeholder for mount logic */ }, []);

//     const handlePrintPDF = () => {
//         // Keep simple: create empty PDF as placeholder
//         const pdf = new jsPDF("p", "mm", "a4");
//         pdf.text("Stamp preview", 10, 10);
//         pdf.save("stamp-preview.pdf");
//     };

//     // --- Drag handling (text + images) ---
//     const dragRef = useRef<{ type: "text" | "image"; index?: number } | null>(null);

//     const startDragText = (e: React.MouseEvent, index: number) => {
//         dragRef.current = { type: "text", index };
//     };

//     const startDragImage = (e: React.MouseEvent) => {
//         dragRef.current = { type: "image" };
//     };

//     useEffect(() => {
//         const handleMove = (e: MouseEvent) => {
//             if (!dragRef.current) return;

//             const svg = document.querySelector("svg");
//             if (!svg) return;

//             const rect = svg.getBoundingClientRect();
//             const x = (e.clientX - rect.left) / scale;
//             const y = (e.clientY - rect.top) / scale;

//             if (dragRef.current?.type === "text") {
//                 const index = dragRef.current.index;
//                 if (index === undefined) return;

//                 setLines(prev => {
//                     if (!prev[index]) return prev;
//                     const copy = [...prev];
//                     copy[index] = { ...copy[index], x: x - STAMP_W / 2, y: y - STAMP_H / 2 };
//                     return copy;
//                 });
//             }

//             if (dragRef.current.type === "image") {
//                 setGraphicImage(img => img && ({ ...img, x: x - img.width / 2, y: y - img.height / 2 }));
//                 setClipartImage(img => img && ({ ...img, x: x - img.width / 2, y: y - img.height / 2 }));
//             }
//         };

//         const handleUp = () => { dragRef.current = null; };

//         window.addEventListener("mousemove", handleMove);
//         window.addEventListener("mouseup", handleUp);
//         return () => {
//             window.removeEventListener("mousemove", handleMove);
//             window.removeEventListener("mouseup", handleUp);
//         };
//     }, [scale, STAMP_W, STAMP_H]);

//     return (
//         <div className="mx-auto lg:max-w-5xl xl:max-w-6xl md:max-w-3xl sm:px-0 px-0 lg:px-8 xl:px-0 py-[40px]">
//             <h1 className="text-[40px] font-medium text-blue-900 mb-4">Wooden Stamps - Create Your Own Stamp</h1>

//             <div className=" items-start gap-4">
//                 <div className="w-full ">
//                     <div className="relative">
//                         {/* Top ruler */}
//                         <div className="relative ml-3" style={{ width: `${CANVAS_W * scale}px` }}>
//                             <div className="flex h-full items-end ">
//                                 {Array.from({ length: 51 }).map((_, i) => (
//                                     <div key={i} className="relative" style={{ width: `${MM_PX * scale}px` }}>
//                                         <div className={`mx-auto bg-black ${i % 10 === 0 ? "h-4 w-[1px]" : i % 5 === 0 ? "h-3 w-[1px]" : "h-2 w-[1px]"}`} />
//                                         {i % 10 === 0 && (<div className="absolute -top-4 left-1/2 -translate-x-1/2 text-xs">{i}</div>)}
//                                     </div>
//                                 ))}
//                             </div>
//                         </div>

//                         <div className="flex mt-3">
//                             {/* Left ruler */}
//                             <div className="relative" style={{ height: `${CANVAS_H * scale}px` }}>
//                                 <div className="flex flex-col">
//                                     {Array.from({ length: 31 }).map((_, i) => (
//                                         <div key={i} className="relative" style={{ height: `${MM_PX * scale}px` }}>
//                                             <div className={`mx-auto bg-black ${i % 10 === 0 ? "w-4 h-[1px]" : i % 5 === 0 ? "w-3 h-[1px]" : "w-2 h-[1px]"}`} />
//                                             {i % 10 === 0 && (<div className="absolute -top-2 -left-4 text-xs">{i}</div>)}
//                                         </div>
//                                     ))}
//                                 </div>
//                             </div>

//                             {/* Canvas */}
//                             <div style={{ width: scaledW, height: scaledH, position: "relative" }}>
//                                 <div style={{ transform: `scale(${scale})`, transformOrigin: "top left", position: "absolute", top: 0, left: 0 }}>
//                                     <svg width={BASE_W} height={BASE_H} preserveAspectRatio="xMinYMin">
//                                         <rect x="0" y="0" width={STAMP_W} height={STAMP_H} fill="white" stroke="black" strokeWidth={1} />
//                                         {frame.enabled && <StampFrame frame={frame} STAMP_W={STAMP_W} STAMP_H={STAMP_H} />}

//                                         {/* TEXT RENDERING */}
//                                         {mounted && (() => {
//                                             const visibleLines = lines.filter(l => l.text.trim() !== "");
//                                             const fontSizes = visibleLines.map(l => l.size === "Auto" ? getAutoFontSize(l.text, CANVAS_W) : parseFloat(l.size));
//                                             const textMetrics = visibleLines.map((l, i) => measureTextMetrics(l.text, fontSizes[i], l.font.family));
//                                             const textHeights = textMetrics.map(m => m.height);
//                                             const totalTextHeight = textHeights.reduce((sum, h) => sum + h, 0) + Math.max(0, visibleLines.length - 1) * LINE_GAP_PX;

//                                             return visibleLines.map((line, i) => {
//                                                 const fontSizePx = fontSizes[i];
//                                                 const prevLinesHeight = textHeights.slice(0, i).reduce((sum, h) => sum + h + LINE_GAP_PX, 0);
//                                                 const baseY = (line.verticalAlign === "center") ? (STAMP_H - totalTextHeight) / 2 : (line.verticalAlign === "top" ? 0 : STAMP_H - totalTextHeight);
//                                                 const textWidth = measureTextWidth(line.text, fontSizePx);
//                                                 const metrics = textMetrics[i];
//                                                 let yText = baseY + prevLinesHeight + metrics.ascent + line.y;
//                                                 const xBase = line.align === "left" ? line.x : line.align === "center" ? STAMP_W / 2 + line.x : STAMP_W + line.x;
//                                                 const yRect = yText - metrics.ascent - line.invertPadding;

//                                                 return (
//                                                     <g key={i}>
//                                                         {line.inverted && (
//                                                             <rect x={line.align === "left" ? xBase - line.invertPadding : line.align === "center" ? xBase - textWidth / 2 - line.invertPadding : xBase - textWidth - line.invertPadding} y={yRect} width={textWidth + line.invertPadding * 2} height={metrics.height + line.invertPadding * 2} fill="#000" />
//                                                         )}

//                                                         <text x={xBase} y={yText} textAnchor={line.align === "left" ? "start" : line.align === "center" ? "middle" : "end"} fontSize={fontSizePx} fontWeight={line.bold ? "bold" : "normal"} fontStyle={line.italic ? "italic" : "normal"} fontFamily={line.font.family} letterSpacing={line.letterSpacing} fill={line.inverted ? "#ffffff" : "#000000"} textDecoration={line.underline ? "underline" : "none"} style={{ cursor: "move" }} onMouseDown={(e) => startDragText(e, i)}>
//                                                             {line.text}
//                                                         </text>
//                                                     </g>
//                                                 );
//                                             });
//                                         })()}

//                                         {/* IMAGE RENDERING */}
//                                         {(graphicImage || clipartImage) && (
//                                             <image href={(graphicImage || clipartImage)!.src} x={(graphicImage || clipartImage)!.x} y={(graphicImage || clipartImage)!.y} width={(graphicImage || clipartImage)!.width} height={(graphicImage || clipartImage)!.height} preserveAspectRatio="xMidYMid meet" onMouseDown={startDragImage} style={{ cursor: "move" }} />
//                                         )}
//                                     </svg>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>

//                     <div className="flex-1">
//                         <div className="flex gap-3">
//                             <button onClick={() => setActiveTab("text")} className={`${tabClass("text")} w-[100px]`}>Text</button>
//                             <button onClick={() => setActiveTab("frame")} className={`${tabClass("frame")} w-[150px]`}>Frame</button>
//                             <button onClick={() => setActiveTab("graphic")} className={`${tabClass("graphic")} w-[150px]`}>Graphic / Logo</button>
//                             <button onClick={() => setActiveTab("clipart")} className={`${tabClass("clipart")} w-[150px]`}>Clipart</button>
//                         </div>

//                         <div className="mt-4 h-[520px]">
//                             {activeTab === "text" && (
//                                 <TextPanel lines={lines} setLines={setLines} CANVAS_W={CANVAS_W} STAMP_W={STAMP_W} STAMP_H={STAMP_H} stampImage={graphicImage || clipartImage} />
//                             )}

//                             {activeTab === "frame" && <FramePanel frame={frame} setFrame={setFrame} />}

//                             {activeTab === "graphic" && (
//                                 <GraphicPanel
//                                     lines={lines}
//                                     stampImage={graphicImage}
//                                     setStampImage={setGraphicImage}
//                                     onSelect={(img) => { setClipartImage(null); setGraphicImage(img); }}
//                                     STAMP_W={STAMP_W}
//                                     STAMP_H={STAMP_H}
//                                     frame={frame}
//                                 />
//                             )}

//                             {activeTab === "clipart" && (
//                                 <ClipartPanel
//                                     stampImage={clipartImage}
//                                     setStampImage={setClipartImage}
//                                     clearGraphic={() => setGraphicImage(null)}
//                                     STAMP_W={STAMP_W}
//                                     STAMP_H={STAMP_H}
//                                     frame={frame}
//                                 />
//                             )}
//                         </div>
//                     </div>
//                 </div>

//                 <div className="w-[200px]">
//                     <div className="flex flex-col items-end gap-2">
//                         <div className="flex gap-2 items-center">
//                             <button onClick={() => setZoom(z => Math.max(z - STEP, MIN_ZOOM))} className="border border-gray-800 rounded-[5px] w-[50px] h-[50px] flex justify-center">-</button>
//                             <button onClick={() => setZoom(100)} className="border border-gray-800 rounded-[5px] w-[50px] h-[50px]">1:1</button>
//                             <div className="min-w-[60px] text-center font-medium">{zoom}%</div>
//                             <button onClick={() => setZoom(MAX_ZOOM)} className="border border-gray-800 rounded-[5px] w-[50px] h-[50px]">MAX</button>
//                             <button onClick={() => setZoom(z => Math.min(z + STEP, MAX_ZOOM))} className="border border-gray-800 rounded-[5px] w-[50px] h-[50px] flex justify-center">+</button>
//                         </div>
//                         <button onClick={handlePrintPDF} className="bg-blue-900 text-white px-4 py-2 rounded-lg">Print Stamp (PDF)</button>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// }
