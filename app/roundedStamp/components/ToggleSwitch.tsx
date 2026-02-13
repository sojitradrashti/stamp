// "use client"
// import React, { useState } from "react";

// export default function ToggleSwitch() {
//     const [enabled, setEnabled] = useState(false);

//     return (
//         <div className="flex items-center gap-3">

//             <h1 className="text-sm font-medium ">Automatic font adjustment:</h1>
//             <button
//                 onClick={() => setEnabled(!enabled)}
//                 className={`relative w-12 h-6 rounded-full transition-colors duration-200
//           ${enabled ? "bg-green-700" : "bg-gray-300"}
//         `}
//             >
//                 <span
//                     className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform duration-200
//             ${enabled ? "translate-x-6" : "translate-x-0"}
//           `}
//                 />
//             </button>
//             <span className="text-sm font-medium w-[30px] ">{enabled ? "Yes" : "No"}</span>
//         </div>
//     );
// }
