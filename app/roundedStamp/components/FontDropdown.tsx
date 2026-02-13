// "use client"
// import React, { useEffect, useRef, useState } from "react";
// import { FaCaretDown } from "react-icons/fa";
// import { FONTS } from "./types";
// import { FontOption } from "./types";

// export default function FontDropdown({
//     value,
//     onChange,
// }: {
//     value: FontOption;
//     onChange: (font: FontOption) => void;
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
//                 <span className="truncate">{value.name}</span>
//                 <FaCaretDown size={12} />
//             </button>

//             {open && (
//                 <div
//                     className="absolute z-[100] top-full mt-2 w-[520px]
//           bg-white border border-gray-400 shadow-xl
//           max-h-[300px] overflow-y-auto"
//                 >
//                     <div className="grid grid-cols-2">
//                         {FONTS.map(font => (
//                             <button
//                                 key={font.name}
//                                 onClick={() => {
//                                     onChange(font);
//                                     setOpen(false);
//                                 }}
//                                 className="border p-3 text-left hover:bg-gray-100"
//                             >
//                                 <div className="text-xs text-gray-600 mb-1">{font.name}</div>
//                                 <div className={`text-2xl ${font.css}`}>Ihr Text</div>
//                             </button>
//                         ))}
//                     </div>
//                 </div>
//             )}
//         </div>
//     );
// }
