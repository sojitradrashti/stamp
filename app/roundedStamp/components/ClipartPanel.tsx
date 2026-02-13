// "use client"
// import React, { useState } from "react";
// import Image from "next/image";
// import ImageControlPanel from "./ImageControlPanel";
// import { CLIPART_DATA, StampImage, FrameConfig } from "./types";

// type ClipartCategory = keyof typeof CLIPART_DATA;

// export default function ClipartPanel({
//     stampImage,
//     setStampImage,
//     clearGraphic,
//     STAMP_W,
//     STAMP_H,
//     frame,
// }: {
//     stampImage: StampImage | null;
//     setStampImage: React.Dispatch<React.SetStateAction<StampImage | null>>;
//     clearGraphic: () => void;
//     STAMP_W: number;
//     STAMP_H: number;
//     frame: FrameConfig;
// }) {
//     const categories = Object.keys(CLIPART_DATA) as ClipartCategory[];
//     const [selectedCategory, setSelectedCategory] = useState<ClipartCategory>(categories[0]);

//     const handleSelect = async (src: string) => {
//         const defaultSize = 80;
//         clearGraphic();
//         const response = await fetch(src);
//         const blob = await response.blob();
//         const reader = new FileReader();
//         reader.onloadend = () => {
//             setStampImage({ src: reader.result as string, width: defaultSize, height: defaultSize, x: (STAMP_W - defaultSize) / 2, y: (STAMP_H - defaultSize) / 2 });
//         };
//         reader.readAsDataURL(blob);
//     };

//     return (
//         <div className="mt-6 w-full">
//             <div className="w-[250px]"><label className="text-sm font-medium mb-2 block">Select Category</label>
//                 <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value as ClipartCategory)} className="w-full border border-gray-300 px-2 py-2 rounded outline-none">
//                     {categories.map((cat) => (<option key={cat} value={cat}>{cat}</option>))}
//                 </select>
//             </div>

//             <div className="flex justify-between">
//                 <div className=" border border-black w-[70%] mt-8 p-3">
//                     <div className="grid grid-cols-5 gap-4">
//                         {CLIPART_DATA[selectedCategory].map((src, index) => (
//                             <div key={index} onClick={() => handleSelect(src)} className="border border-black hover:bg-gray-100 transition p-1">
//                                 <div className="border border-gray-400 flex justify-center py-3">
//                                     <Image src={src} alt="clipart" width={70} height={70} className="object-contain w-fit h-[80px]" />
//                                 </div>
//                             </div>
//                         ))}
//                     </div>
//                 </div>
//                 <ImageControlPanel stampImage={stampImage} setStampImage={setStampImage} STAMP_W={STAMP_W} STAMP_H={STAMP_H} frame={frame} />
//             </div>
//         </div>
//     );
// }
