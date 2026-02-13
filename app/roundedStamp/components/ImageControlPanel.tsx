// "use client"
// import React from "react";
// import Image from "next/image";
// import IconBtn from "./IconBtn";
// import SizeSlider from "./SizeSlider";
// import { StampImage, FrameConfig } from "./types";

// export default function ImageControlPanel({
//     stampImage,
//     setStampImage,
//     STAMP_W,
//     STAMP_H,
//     frame,
// }: {
//     stampImage: StampImage | null;
//     setStampImage: React.Dispatch<React.SetStateAction<StampImage | null>>;
//     STAMP_W: number;
//     STAMP_H: number;
//     frame?: FrameConfig;
// }) {
//     if (!stampImage) return null;

//     const alignIcons = [
//         "/assets/top-left.svg",
//         "/assets/top-center.svg",
//         "/assets/top-right.svg",
//         "/assets/left.svg",
//         "/assets/center.svg",
//         "/assets/right.svg",
//         "/assets/bottom-left.svg",
//         "/assets/bottom-center.svg",
//         "/assets/bottom-right.svg",
//     ];

//     return (
//         <div className="border border-blue-900 p-4 rounded-lg w-[400px]">
//             <div className="mb-4 flex items-center justify-center h-[120px]"><img src={stampImage.src} className="max-h-[100px] object-contain" /></div>

//             <div className="flex justify-between">
//                 <div className="grid grid-cols-3 gap-1 w-[140px]">
//                     {alignIcons.map((icon, index) => {
//                         const i = Math.floor(index / 3);
//                         const j = index % 3;
//                         return (
//                             <button key={index} className="border" onClick={() => setStampImage(img => {
//                                 if (!img) return img;
//                                 const padding = frame?.enabled ? 4 + frame.strength * 2 : 0;
//                                 const safeLeft = padding;
//                                 const safeTop = padding;
//                                 const safeRight = STAMP_W - padding;
//                                 const safeBottom = STAMP_H - padding;
//                                 const availableW = safeRight - safeLeft;
//                                 const availableH = safeBottom - safeTop;
//                                 const newX = safeLeft + (availableW - img.width) * (j / 2);
//                                 const newY = safeTop + (availableH - img.height) * (i / 2);
//                                 return { ...img, x: clamp(newX, safeLeft, safeRight - img.width), y: clamp(newY, safeTop, safeBottom - img.height) };
//                             })}>
//                                 <Image src={icon} alt="align" width={41} height={41} />
//                             </button>
//                         );
//                     })}
//                 </div>

//                 <div>
//                     <div className="flex justify-center gap-2 mb-2">
//                         <IconBtn onClick={() => setStampImage(img => img && { ...img, y: img.y - 5 })}><Image src="/assets/Linear/Arrows/top.svg" alt="top" width={15} height={15} /></IconBtn>
//                     </div>

//                     <div className="flex justify-center gap-2">
//                         <IconBtn onClick={() => setStampImage(img => img && { ...img, x: img.x - 5 })}><Image src="/assets/Linear/Arrows/left.svg" alt="left" width={9} height={9} /></IconBtn>
//                         <IconBtn onClick={() => setStampImage(img => img && { ...img, x: img.x + 5 })}><Image src="/assets/Linear/Arrows/right.svg" alt="right" width={9} height={9} /></IconBtn>
//                     </div>

//                     <div className="flex justify-center mt-2">
//                         <IconBtn onClick={() => setStampImage(img => img && { ...img, y: img.y + 5 })}><Image src="/assets/Linear/Arrows/bottom.svg" alt="bottom" width={15} height={15} /></IconBtn>
//                     </div>
//                 </div>
//             </div>

//             <SizeSlider stampImage={stampImage} setStampImage={setStampImage} />

//             <button onClick={() => setStampImage(null)} className="bg-blue-900 text-white w-full py-2 rounded">Remove image</button>
//         </div>
//     );
// }

// function clamp(value: number, min: number, max: number) { return Math.max(min, Math.min(max, value)); }
