// "use client"
// import React from "react";
// import Row from "./Row";
// import ToggleBtn from "./ToggleBtn";
// import IconSquare from "./IconSquare";
// import { FrameConfig } from "./types";

// export default function FramePanel({
//     frame,
//     setFrame,
// }: {
//     frame: FrameConfig;
//     setFrame: React.Dispatch<React.SetStateAction<FrameConfig>>;
// }) {
//     const RADIUS_STEP = 5;
//     const MIN_RADIUS = 5;
//     const MAX_RADIUS = 50;
//     const padding = 4 + frame.strength * 2;

//     return (
//         <>
//             <div className="mt-6 flex gap-8">
//                 <div className="flex flex-col gap-4">
//                     <Row label="Activated:">
//                         <ToggleBtn active={frame.enabled} onClick={() => setFrame(f => ({ ...f, enabled: true }))}>Yes</ToggleBtn>
//                         <ToggleBtn active={!frame.enabled} onClick={() => setFrame(f => ({ ...f, enabled: false }))}>No</ToggleBtn>
//                     </Row>

//                     <Row label="Strength:">
//                         <IconSquare disabled={!frame.enabled} onClick={() => setFrame(f => ({ ...f, strength: Math.max(1, f.strength - 1) }))}>−</IconSquare>
//                         <IconSquare disabled={!frame.enabled} onClick={() => setFrame(f => ({ ...f, strength: f.strength + 1 }))}>+</IconSquare>
//                     </Row>

//                     <Row label="Pages:">
//                         <IconSquare disabled={!frame.enabled} active={frame.pages === "single"} onClick={() => setFrame(f => ({ ...f, pages: "single" }))}><div className="w-4 h-4 border border-current" /></IconSquare>
//                         <IconSquare disabled={!frame.enabled} active={frame.pages === "double"} onClick={() => setFrame(f => ({ ...f, pages: "double" }))}><div className="flex flex-col gap-[2px]"><div className="w-4 h-[2px] bg-current" /><div className="w-4 h-[2px] bg-current" /></div></IconSquare>
//                         <IconSquare disabled={!frame.enabled} active={frame.pages === "all"} onClick={() => setFrame(f => ({ ...f, pages: "all" }))}><div className="flex gap-[2px]"><div className="w-[2px] h-4 bg-current" /><div className="w-[2px] h-4 bg-current" /></div></IconSquare>
//                     </Row>

//                     <Row label="Type:">
//                         <IconSquare active={frame.type === "single"} disabled={!frame.enabled} onClick={() => setFrame(f => ({ ...f, type: "single" }))}><div className="w-[2px] h-4 bg-current" /></IconSquare>
//                         <IconSquare active={frame.type === "double"} disabled={!frame.enabled} onClick={() => setFrame(f => ({ ...f, type: "double" }))}><div className="flex gap-[2px]"><div className="w-[2px] h-4 bg-current" /><div className="w-[2px] h-4 bg-current" /></div></IconSquare>
//                         <IconSquare active={frame.type === "outline-thick"} disabled={!frame.enabled} onClick={() => setFrame(f => ({ ...f, type: "outline-thick" }))}><div className="flex gap-[2px]"><div className="w-[2px] h-4 bg-current" /><div className="w-[4px] h-4 bg-current" /></div></IconSquare>
//                         <IconSquare active={frame.type === "inline-thick"} disabled={!frame.enabled} onClick={() => setFrame(f => ({ ...f, type: "inline-thick" }))}><div className="flex gap-[2px]"><div className="w-[2px] h-4 bg-current" /><div className="w-[4px] h-4 bg-current" /></div></IconSquare>
//                     </Row>

//                     <Row label="Style:">
//                         <IconSquare active={frame.style === "round"} disabled={!frame.enabled} onClick={() => setFrame(f => ({ ...f, style: "round" }))}><div className="w-[2px] h-4 bg-current rounded-full" /></IconSquare>
//                         <IconSquare active={frame.style === "dash"} disabled={!frame.enabled} onClick={() => setFrame(f => ({ ...f, style: "dash" }))}><div className="flex flex-col gap-[2px]"><div className="w-[2px] h-[4px] bg-current" /><div className="w-[2px] h-[4px] bg-current" /><div className="w-[2px] h-[4px] bg-current" /></div></IconSquare>
//                         <IconSquare active={frame.style === "dot"} disabled={!frame.enabled} onClick={() => setFrame(f => ({ ...f, style: "dot" }))}><div className="flex flex-col gap-[2px]"><div className="w-[2px] h-[2px] bg-current rounded-full" /><div className="w-[2px] h-[2px] bg-current rounded-full" /><div className="w-[2px] h-[2px] bg-current rounded-full" /><div className="w-[2px] h-[2px] bg-current rounded-full" /><div className="w-[2px] h-[2px] bg-current rounded-full" /></div></IconSquare>
//                         <IconSquare active={frame.style === "mix"} disabled={!frame.enabled} onClick={() => setFrame(f => ({ ...f, style: "mix" }))}><div className="flex flex-col gap-[2px]"><div className="w-[2px] h-[4px] bg-current" /><div className="w-[2px] h-[2px] bg-current rounded-full" /><div className="w-[2px] h-[4px] bg-current" /><div className="w-[2px] h-[2px] bg-current rounded-full" /></div></IconSquare>
//                     </Row>

//                     <Row label="Shape:">
//                         <IconSquare active={frame.shape === "square"} disabled={!frame.enabled} onClick={() => setFrame(f => ({ ...f, shape: "square" }))}><div className="w-4 h-4 border border-current" /></IconSquare>
//                         <IconSquare active={frame.shape === "round"} disabled={!frame.enabled} onClick={() => setFrame(f => ({ ...f, shape: "round" }))}><div className="w-4 h-4 border border-current rounded-full" /></IconSquare>
//                         <IconSquare disabled={frame.shape !== "round"} onClick={() => setFrame(f => ({ ...f, radius: Math.max(MIN_RADIUS, f.radius - RADIUS_STEP) }))}>−</IconSquare>
//                         <IconSquare disabled={frame.shape !== "round"} onClick={() => setFrame(f => ({ ...f, radius: Math.min(MAX_RADIUS, f.radius + RADIUS_STEP) }))}>+</IconSquare>
//                     </Row>
//                 </div>
//                 <div className="bg-blue-50 border border-blue-200 rounded-[10px] p-4 w-[300px] h-[120px] text-sm text-blue-800 flex gap-3 mt-3">
//                     <div className="w-[20px] h-[20px] p-3 rounded-full bg-blue-700 text-white flex items-center justify-center font-bold">i</div>
//                     <p>Once you activate the frame, you can customize it as you wish. You can determine the thickness, line shape, and style of the frame.</p>
//                 </div>
//             </div>
//         </>
//     );
// }
