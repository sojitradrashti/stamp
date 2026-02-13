// "use client"
// import React from "react";
// import { StampImage } from "./types";

// export default function SizeSlider({
//     stampImage,
//     setStampImage,
// }: {
//     stampImage: StampImage;
//     setStampImage: React.Dispatch<React.SetStateAction<StampImage | null>>;
// }) {
//     const MIN = 30;
//     const MAX = 200;

//     const handleChange = (value: number) => {
//         setStampImage(img =>
//             img && {
//                 ...img,
//                 width: value,
//                 height: value,
//             }
//         );
//     };

//     return (
//         <div className="flex items-center mt-4 gap-3 mb-4 text-white">

//             <button
//                 onClick={() =>
//                     handleChange(Math.max(MIN, stampImage.width - 10))
//                 }
//             >
//                 <div className="w-[30px] h-[30px] bg-blue-900 flex items-center justify-center rounded-[4px] text-[22px]">
//                     –
//                 </div>
//             </button>

//             <input
//                 type="range"
//                 min={MIN}
//                 max={MAX}
//                 value={stampImage.width}
//                 onChange={(e) => handleChange(Number(e.target.value))}
//                 className="flex-1 h-[6px] bg-gray-300 rounded-full appearance-none cursor-pointer
//                 [&::-webkit-slider-thumb]:appearance-none
//                 [&::-webkit-slider-thumb]:w-5
//                 [&::-webkit-slider-thumb]:h-5
//                 [&::-webkit-slider-thumb]:bg-blue-900
//                 [&::-webkit-slider-thumb]:rounded-full
//                 [&::-webkit-slider-thumb]:cursor-pointer"
//             />

//             <button
//                 onClick={() =>
//                     handleChange(Math.min(MAX, stampImage.width + 10))
//                 }
//             >
//                 <div className="w-[30px] h-[30px] bg-blue-900 flex items-center justify-center rounded-[4px] text-[22px]">
//                     +
//                 </div>
//             </button>
//         </div>
//     );
// }
