// "use client"
// import React from "react";

// export default function IconSquare({
//     children,
//     active = false,
//     disabled = false,
//     onClick,
// }: {
//     children: React.ReactNode;
//     active?: boolean;
//     disabled?: boolean;
//     onClick?: () => void;
// }) {
//     return (
//         <button
//             disabled={disabled}
//             onClick={!disabled ? onClick : undefined}
//             className={`w-8 h-8 border rounded-[6px] flex items-center justify-center text-sm transition
//         ${disabled
//                     ? "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed"
//                     : active
//                         ? "bg-green-600 text-white border-green-600"
//                         : "bg-white border-gray-300 hover:bg-gray-100"
//                 }
//       `}
//         >
//             {children}
//         </button>
//     );
// }
