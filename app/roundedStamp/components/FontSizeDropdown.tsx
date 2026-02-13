// "use client"
// import React, { useEffect, useRef, useState } from "react";
// import { FaCaretDown } from "react-icons/fa";
// import { FONT_SIZES } from "./types";

// export default function FontSizeDropdown({
//     value,
//     onChange,
// }: {
//     value: string;
//     onChange: (size: string) => void;
// }) {
//     const [open, setOpen] = useState(false);
//     const ref = useRef<HTMLDivElement>(null);

//     useEffect(() => {
//         const handler = (e: MouseEvent) => {
//             if (ref.current && !ref.current.contains(e.target as Node)) {
//                 setOpen(false);
//             }
//         };
//         document.addEventListener("mousedown", handler);
//         return () => document.removeEventListener("mousedown", handler);
//     }, []);

//     return (
//         <div className="relative" ref={ref}>
//             <button
//                 onClick={() => setOpen(v => !v)}
//                 className="w-full border border-gray-300 px-2 py-1 rounded-[3px]
//         flex justify-between items-center text-sm bg-white"
//             >
//                 <span className="truncate">{value}</span>
//                 <FaCaretDown size={12} />
//             </button>

//             {open && (
//                 <div
//                     className="absolute z-[100] top-full mt-2 w-[120px]
//           bg-white border border-gray-400 shadow-xl
//           max-h-[260px] overflow-y-auto"
//                 >
//                     {FONT_SIZES.map(size => (
//                         <button
//                             key={size}
//                             onClick={() => {
//                                 onChange(size);
//                                 setOpen(false);
//                             }}
//                             className={`w-full px-3 py-1.5 text-left text-sm
//               hover:bg-blue-50
//               ${value === size ? "bg-blue-100 font-medium" : ""}`}
//                         >
//                             {size}
//                         </button>
//                     ))}
//                 </div>
//             )}
//         </div>
//     );
// }
