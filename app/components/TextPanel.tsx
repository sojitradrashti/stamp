"use client"
import React from "react";
import Image from "next/image";
import { MdFormatAlignCenter, MdFormatAlignLeft, MdFormatAlignRight } from "react-icons/md";
import { FaBold, FaItalic, FaUnderline, FaCopy } from "react-icons/fa";
import ToggleSwitch from "./ToggleSwitch";
import FontDropdown from "./FontDropdown";
import FontSizeDropdown from "./FontSizeDropdown";
import IconBtn from "./IconBtn";
import IconSquare from "./IconSquare";
import ToggleBtn from "./ToggleBtn";
import Row from "./Row";
import { Line, StampImage, createEmptyLine, MIN_INVERT_PADDING, MAX_INVERT_PADDING, moveLine, FONTS } from "./types";

export default function TextPanel({
    lines,
    setLines,
    topRound,
    setTopRound,
    bottomRound,
    setBottomRound,
    CANVAS_W,
    STAMP_W,
    STAMP_H,
    stampImage,
    hasDate,
    dateArea,
    datePosition
}: {
    lines: Line[];
    setLines: React.Dispatch<React.SetStateAction<Line[]>>;

    topRound: Line;
    setTopRound: React.Dispatch<React.SetStateAction<Line>>;

    bottomRound: Line;
    setBottomRound: React.Dispatch<React.SetStateAction<Line>>;

    CANVAS_W: number;
    STAMP_W: number;
    STAMP_H: number;
    stampImage: StampImage | null;
    hasDate?: boolean
    dateArea?: { x: number; y: number; w: number; h: number };
    datePosition?: string;
}) {
    const HEADER = [
        "#",
        "Inhalt",
        "Schriftart",
        "Größe",
        "Optionen",
        "Ausrichtung",
        "Breite",
        "Position",
    ];

    const updateAllLines = (updater: (line: Line) => Line) => {
        setLines(prev => prev.map(updater));
    };
    const ONE_MM_PX = 96 / 25.4
    const SAFE = ONE_MM_PX;

    const isCenterDate = hasDate && datePosition === "center";
    return (
        <>
            <div className="mt-4 flex md:flex-row flex-col gap-3 md:gap-0 
            lg:justify-between border border-gray-200 rounded-[12px] md:p-2 p-4 md:items-center">
                <div className=" flex md:flex-row flex-col  md:gap-[20px] gap-3 md:items-center">
                    <div className="flex gap-3 items-center">
                        <h1 className="lg:text-[16px] md:text-[14px] text-[14px] font-medium"> Ausrichtung:</h1>

                        <div className="flex gap-3 items-center">
                            <button
                                onClick={() =>
                                    updateAllLines(line => ({ ...line, align: "left", x: 0, }))
                                }
                                className="border border-gray-300 rounded-[10px] p-2 hover:bg-blue-900 hover:text-white transition">
                                <MdFormatAlignLeft size={22} className="lg:w-[22px] w-[20px]" />
                            </button>

                            <button
                                onClick={() =>
                                    updateAllLines(line => ({
                                        ...line,
                                        align: "center",
                                        x: 0,
                                    }))
                                }
                                className="border border-gray-300 rounded-[10px] p-2 hover:bg-blue-900 hover:text-white transition">
                                <MdFormatAlignCenter size={22} className="lg:w-[22px] w-[20px]" />
                            </button>

                            <button className="border border-gray-300 rounded-[10px] p-2 hover:bg-blue-900 hover:text-white transition">
                                <MdFormatAlignRight
                                    onClick={() =>
                                        updateAllLines(line => ({ ...line, align: "right", x: 0, }))
                                    }
                                    size={22} className="lg:w-[22px] w-[20px]" />
                            </button>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 ">
                        <span className="lg:text-[16px] text-[14px] font-medium">Position:</span>

                        <div className="flex gap-2 items-center ">

                            <button
                                disabled={isCenterDate}
                                onClick={() => {
                                    if (isCenterDate) return;

                                    updateAllLines(line => ({
                                        ...line,
                                        align: "left",
                                        x: 0,
                                    }));
                                }}
                                className={`pos-btn border border-gray-400 
    lg:w-[30px] lg:h-[30px] md:w-[20px] md:h-[20px] w-[25px] h-[25px]
    rounded-[5px] flex justify-center items-center
    ${isCenterDate ? "opacity-40 cursor-not-allowed" : "hover:bg-blue-900 hover:text-white"}
    `}
                            >
                                <Image src="/assets/Linear/Arrows/left.svg"
                                    alt="left" width={10} height={10} className="lg:w-[10px] md:w-[8px]" />
                            </button>

                            <button
                                onClick={() =>
                                    updateAllLines(line => ({
                                        ...line,
                                        align: "center",
                                        x: 0,
                                    }))
                                }
                                className="pos-btn border border-gray-400 lg:w-[30px] lg:h-[30px] md:w-[20px] md:h-[20px] w-[25px] h-[25px]
                                 rounded-[5px] flex justify-center items-center">
                                <div className="flex leading-none">

                                    <Image src="/assets/Linear/Arrows/right.svg"
                                        alt="center" width={10} height={10} className="lg:w-[10px] md:w-[8px]" />
                                    <Image src="/assets/Linear/Arrows/left.svg"
                                        alt="center" width={10} height={10} className="lg:w-[10px] md:w-[8px]" />
                                </div>
                            </button>

                            <button
                                disabled={isCenterDate}
                                onClick={() => {
                                    if (isCenterDate) return;

                                    updateAllLines(line => ({
                                        ...line,
                                        align: "right",
                                        x: 0,
                                    }));
                                }}
                                className={`pos-btn border border-gray-400 
    lg:w-[30px] lg:h-[30px] md:w-[20px] md:h-[20px] w-[25px] h-[25px]
    rounded-[5px] flex justify-center items-center
    ${isCenterDate ? "opacity-40 cursor-not-allowed" : "hover:bg-blue-900 hover:text-white"}
    `}
                            >
                                <Image src="/assets/Linear/Arrows/right.svg"
                                    alt="right" width={10} height={10} className="lg:w-[10px] md:w-[8px]" />
                            </button>

                            <button
                                disabled={isCenterDate}
                                onClick={() => {
                                    if (isCenterDate) return;

                                    updateAllLines(line => ({
                                        ...line,
                                        verticalAlign: "top",
                                        y: 0,
                                    }));
                                }}
                                className={`pos-btn border border-gray-400 
    lg:w-[30px] lg:h-[30px] md:w-[20px] md:h-[20px] w-[25px] h-[25px]
    rounded-[5px] flex justify-center items-center
    ${isCenterDate ? "opacity-40 cursor-not-allowed" : "hover:bg-blue-900 hover:text-white"}
    `}
                            >
                                <Image src="/assets/Linear/Arrows/top.svg"
                                    alt="top" width={15} height={15} className="lg:w-[15px] md:w-[12px]" />
                            </button>

                            <button
                                onClick={() =>
                                    updateAllLines(line => ({
                                        ...line,
                                        verticalAlign: "center",
                                        y: 0,
                                    }))
                                }
                                className="pos-btn border border-gray-400 lg:w-[30px] lg:h-[30px] md:w-[20px] md:h-[20px] w-[25px] h-[25px]
                                 rounded-[5px] flex flex-col justify-center items-center">
                                <div className="flex flex-col leading-none  items-center">

                                    <Image src="/assets/Linear/Arrows/bottom.svg"
                                        alt="center" width={15} height={15} className="lg:w-[15px] md:w-[12px]" />
                                    <Image src="/assets/Linear/Arrows/top.svg"
                                        alt="center" width={15} height={15} className="lg:w-[15px] md:w-[12px]" />
                                </div>
                            </button>

                            <button
                                disabled={isCenterDate}
                                onClick={() => {
                                    if (isCenterDate) return;

                                    updateAllLines(line => ({
                                        ...line,
                                        verticalAlign: "bottom",
                                        y: 0,
                                    }));
                                }}
                                className={`pos-btn border border-gray-400 
    lg:w-[30px] lg:h-[30px] md:w-[20px] md:h-[20px] w-[25px] h-[25px]
    rounded-[5px] flex justify-center items-center
    ${isCenterDate ? "opacity-40 cursor-not-allowed" : "hover:bg-blue-900 hover:text-white"}
    `}
                            >
                                <Image src="/assets/Linear/Arrows/bottom.svg"
                                    alt="bottom" width={15} height={15} className="lg:w-[15px] md:w-[12px]" />
                            </button>
                        </div>

                    </div>

                </div>
                {/* <ToggleSwitch /> */}
            </div>


            <div className="mt-6 border border-gray-300 md:rounded-t-[12px] md:rounded-b-[12px] rounded-[12px]">
                <div className="grid lg:grid-cols-[50px_1fr_120px_90px_150px_130px_90px_140px] grid-cols-[20px_1fr_100px_80px_100px_100px_70px_100px]
                 bg-[#0b3a78] text-white text-sm font-medium rounded-t-[12px] md:grid hidden">
                    {HEADER.map(h => (
                        <div key={h} className="px-2 py-2">{h}</div>
                    ))}
                </div>

                <div className=" md:border-t border-gray-300 text-sm">
                    <h1 className={`p-2 flex md:hidden items-center gap-1 md:text-[16px] md:font-normal text-[18px] font-bold`}>1</h1>
                    <h1 className="p-2">oben abgerundet</h1>
                    <div className={`
grid
lg:grid-cols-[50px_1fr_120px_90px_150px_130px_90px_140px]
md:grid-cols-[20px_1fr_100px_80px_100px_100px_70px_100px]
grid-cols-1 sm:grid-cols-4
items-center
text-sm

`}>

                        <div className="p-2 flex items-center gap-1 md:text-[16px] md:font-normal text-[18px] font-bold md:flex hidden">1.</div>

                        <div className="p-2">
                            <input
                                value={topRound.text}
                                onChange={(e) =>
                                    setTopRound(prev => ({
                                        ...prev,
                                        text: e.target.value
                                    }))
                                }
                                className="w-full border border-gray-300 px-2 py-1 rounded-[3px] flex justify-between items-center text-sm bg-white" />
                        </div>
                        <div className="grid grid-cols-2 md:hidden">

                            <div className="p-2">
                                <FontDropdown
                                    value={topRound.font}
                                    onChange={(font) =>
                                        setTopRound(prev => ({
                                            ...prev,
                                            font,
                                        }))
                                    } />
                            </div>

                            <div className="p-2">
                                <FontSizeDropdown
                                    value={topRound.size}
                                    onChange={(size) =>
                                        setTopRound(prev => ({
                                            ...prev,
                                            size,
                                        }))
                                    } />
                            </div>

                            <div className="p-2 flex gap-1">
                                <IconBtn active={topRound.bold}
                                    onClick={() =>
                                        setTopRound(prev => ({
                                            ...prev,
                                            bold: !prev.bold,
                                        }))
                                    } ><FaBold /></IconBtn>
                                <IconBtn active={topRound.italic}
                                    onClick={() =>
                                        setTopRound(prev => ({
                                            ...prev,
                                            italic: !prev.italic,
                                        }))
                                    }><FaItalic /></IconBtn>
                                <IconBtn disabled><FaUnderline /></IconBtn>
                                {/* <IconBtn disabled><FaCopy /></IconBtn> */}
                            </div>

                            {/* <div className="p-2 flex gap-1">
                            <IconBtn active={topRound.align === "left"}
                                onClick={() =>
                                    setLines(prev =>
                                        prev.map(line =>
                                            moveLine({ ...line, align: "left" }, 0, 0, CANVAS_W, STAMP_W, STAMP_H)
                                        )
                                    )
                                }>
                                <MdFormatAlignLeft size={22} />
                            </IconBtn>
                            <IconBtn active={topRound.align === "center"}
                                onClick={() =>
                                    setLines(prev =>
                                        prev.map(line =>
                                            moveLine({ ...line, align: "center" }, 0, 0, CANVAS_W, STAMP_W, STAMP_H)
                                        )
                                    )
                                }>
                                <MdFormatAlignCenter size={22} />
                            </IconBtn>
                            <IconBtn active={topRound.align === "right"}
                                onClick={() =>
                                    setLines(prev =>
                                        prev.map(line =>
                                            moveLine({ ...line, align: "right" }, 0, 0, CANVAS_W, STAMP_W, STAMP_H)
                                        )
                                    )
                                }>
                                <MdFormatAlignRight size={22} />
                            </IconBtn>
                        </div> */}

                            <div className="p-2 flex gap-1">
                                <IconBtn active={topRound.align === "left"}
                                    onClick={() => setTopRound(prev => ({ ...prev, align: "left" }))}>
                                    <MdFormatAlignLeft size={22} />
                                </IconBtn>
                                <IconBtn active={topRound.align === "center"}
                                    onClick={() => setTopRound(prev => ({ ...prev, align: "center" }))}>
                                    <MdFormatAlignCenter size={22} />
                                </IconBtn>
                                <IconBtn active={topRound.align === "right"}
                                    onClick={() => setTopRound(prev => ({ ...prev, align: "right" }))}>
                                    <MdFormatAlignRight size={22} />
                                </IconBtn>
                            </div>

                            <div className="p-2 flex gap-1">
                                <IconBtn onClick={() =>
                                    setTopRound(prev => ({
                                        ...prev,
                                        letterSpacing: prev.letterSpacing - 0.5,
                                    }))
                                }>A-</IconBtn>
                                <IconBtn onClick={() =>
                                    setTopRound(prev => ({
                                        ...prev,
                                        letterSpacing: prev.letterSpacing + 0.5,
                                    }))
                                }>A+</IconBtn>
                            </div>

                            <div className="p-2 flex gap-1">
                                <IconBtn
                                    onClick={() =>
                                        setTopRound(prev => ({
                                            ...prev,
                                            angleOffset: (prev.angleOffset || 0) - 1
                                        }))
                                    }>
                                    <Image src="/assets/Linear/Arrows/left.svg" alt="left" width={9} height={9} />

                                </IconBtn>

                                <IconBtn onClick={() =>
                                    setTopRound(prev => ({
                                        ...prev,
                                        angleOffset: (prev.angleOffset || 0) + 1
                                    }))
                                }>
                                    <Image src="/assets/Linear/Arrows/right.svg" alt="left" width={9} height={9} />
                                </IconBtn>
                                <IconBtn
                                    onClick={() =>
                                        setTopRound(prev => ({
                                            ...prev,
                                            radiusOffset: (prev.radiusOffset || 0) + 1
                                        }))
                                    }>
                                    <Image src="/assets/Linear/Arrows/top.svg" alt="left" width={15} height={15} />
                                </IconBtn>
                                <IconBtn onClick={() =>
                                    setTopRound(prev => ({
                                        ...prev,
                                        radiusOffset: (prev.radiusOffset || 0) - 1
                                    }))
                                }>
                                    <Image src="/assets/Linear/Arrows/bottom.svg" alt="left" width={15} height={15} />
                                </IconBtn >

                                {/* {line.inverted && (
                            <>
                                <IconBtn onClick={() => { const copy = [...lines]; copy[index].invertPadding = Math.max(MIN_INVERT_PADDING, copy[index].invertPadding - 1); setLines(copy); }}>-</IconBtn>
                                <IconBtn onClick={() => { const copy = [...lines]; copy[index].invertPadding = Math.min(MAX_INVERT_PADDING, copy[index].invertPadding + 1); setLines(copy); }}>+</IconBtn>
                            </>
                        )} */}
                            </div>
                        </div>


                        <div className="p-2 hidden md:block">
                            <FontDropdown
                                value={topRound.font}
                                onChange={(font) =>
                                    setTopRound(prev => ({
                                        ...prev,
                                        font,
                                    }))
                                } />
                        </div>

                        <div className="p-2 hidden md:block">
                            <FontSizeDropdown
                                value={topRound.size}
                                onChange={(size) =>
                                    setTopRound(prev => ({
                                        ...prev,
                                        size,
                                    }))
                                } />
                        </div>

                        <div className="p-2 md:flex gap-1 hidden ">
                            <IconBtn active={topRound.bold}
                                onClick={() =>
                                    setTopRound(prev => ({
                                        ...prev,
                                        bold: !prev.bold,
                                    }))
                                } ><FaBold /></IconBtn>
                            <IconBtn active={topRound.italic}
                                onClick={() =>
                                    setTopRound(prev => ({
                                        ...prev,
                                        italic: !prev.italic,
                                    }))
                                }><FaItalic /></IconBtn>
                            <IconBtn disabled><FaUnderline /></IconBtn>
                            {/* <IconBtn disabled><FaCopy /></IconBtn> */}
                        </div>

                        {/* <div className="p-2 flex gap-1">
                            <IconBtn active={topRound.align === "left"}
                                onClick={() =>
                                    setLines(prev =>
                                        prev.map(line =>
                                            moveLine({ ...line, align: "left" }, 0, 0, CANVAS_W, STAMP_W, STAMP_H)
                                        )
                                    )
                                }>
                                <MdFormatAlignLeft size={22} />
                            </IconBtn>
                            <IconBtn active={topRound.align === "center"}
                                onClick={() =>
                                    setLines(prev =>
                                        prev.map(line =>
                                            moveLine({ ...line, align: "center" }, 0, 0, CANVAS_W, STAMP_W, STAMP_H)
                                        )
                                    )
                                }>
                                <MdFormatAlignCenter size={22} />
                            </IconBtn>
                            <IconBtn active={topRound.align === "right"}
                                onClick={() =>
                                    setLines(prev =>
                                        prev.map(line =>
                                            moveLine({ ...line, align: "right" }, 0, 0, CANVAS_W, STAMP_W, STAMP_H)
                                        )
                                    )
                                }>
                                <MdFormatAlignRight size={22} />
                            </IconBtn>
                        </div> */}

                        <div className="p-2 flex gap-1 hidden md:flex">
                            <IconBtn active={topRound.align === "left"}
                                onClick={() => setTopRound(prev => ({ ...prev, align: "left" }))}>
                                <MdFormatAlignLeft size={22} />
                            </IconBtn>
                            <IconBtn active={topRound.align === "center"}
                                onClick={() => setTopRound(prev => ({ ...prev, align: "center" }))}>
                                <MdFormatAlignCenter size={22} />
                            </IconBtn>
                            <IconBtn active={topRound.align === "right"}
                                onClick={() => setTopRound(prev => ({ ...prev, align: "right" }))}>
                                <MdFormatAlignRight size={22} />
                            </IconBtn>
                        </div>

                        <div className="p-2 md:flex hidden gap-1">
                            <IconBtn onClick={() =>
                                setTopRound(prev => ({
                                    ...prev,
                                    letterSpacing: prev.letterSpacing - 0.5,
                                }))
                            }>A-</IconBtn>
                            <IconBtn onClick={() =>
                                setTopRound(prev => ({
                                    ...prev,
                                    letterSpacing: prev.letterSpacing + 0.5,
                                }))
                            }>A+</IconBtn>
                        </div>

                        <div className="p-2 md:flex hidden gap-1">
                            <IconBtn
                                onClick={() =>
                                    setTopRound(prev => ({
                                        ...prev,
                                        angleOffset: (prev.angleOffset || 0) - 1
                                    }))
                                }>
                                <Image src="/assets/Linear/Arrows/left.svg" alt="left" width={9} height={9} />

                            </IconBtn>

                            <IconBtn onClick={() =>
                                setTopRound(prev => ({
                                    ...prev,
                                    angleOffset: (prev.angleOffset || 0) + 1
                                }))
                            }>
                                <Image src="/assets/Linear/Arrows/right.svg" alt="left" width={9} height={9} />
                            </IconBtn>
                            <IconBtn
                                onClick={() =>
                                    setTopRound(prev => ({
                                        ...prev,
                                        radiusOffset: (prev.radiusOffset || 0) + 1
                                    }))
                                }>
                                <Image src="/assets/Linear/Arrows/top.svg" alt="left" width={15} height={15} />
                            </IconBtn>
                            <IconBtn onClick={() =>
                                setTopRound(prev => ({
                                    ...prev,
                                    radiusOffset: (prev.radiusOffset || 0) - 1
                                }))
                            }>
                                <Image src="/assets/Linear/Arrows/bottom.svg" alt="left" width={15} height={15} />
                            </IconBtn >

                            {/* {line.inverted && (
                            <>
                                <IconBtn onClick={() => { const copy = [...lines]; copy[index].invertPadding = Math.max(MIN_INVERT_PADDING, copy[index].invertPadding - 1); setLines(copy); }}>-</IconBtn>
                                <IconBtn onClick={() => { const copy = [...lines]; copy[index].invertPadding = Math.min(MAX_INVERT_PADDING, copy[index].invertPadding + 1); setLines(copy); }}>+</IconBtn>
                            </>
                        )} */}
                        </div>
                    </div>

                </div>
                <div className=" border-t border-gray-300 text-sm">
                    <h1 className={`p-2 flex md:hidden items-center gap-1 md:text-[16px] md:font-normal text-[18px] font-bold`}>2</h1>
                    <h1 className="p-2">unten abgerundet</h1>
                    <div className={`
grid
lg:grid-cols-[50px_1fr_120px_90px_150px_130px_90px_140px]
md:grid-cols-[20px_1fr_100px_80px_100px_100px_70px_100px]
grid-cols-1 sm:grid-cols-4
items-center
text-sm

`}>


                        <div className="p-2 flex items-center gap-1 md:text-[16px] md:font-normal text-[18px] font-bold md:flex hidden">2.</div>

                        <div className="p-2">
                            <input
                                value={bottomRound.text}
                                onChange={(e) =>
                                    setBottomRound(prev => ({
                                        ...prev,
                                        text: e.target.value
                                    }))
                                }
                                className="w-full border border-gray-300 px-2 py-1 rounded-[3px] flex justify-between items-center text-sm bg-white" />
                        </div>
                        <div className="grid grid-cols-2 md:hidden">
                            <div className="p-2">
                                <FontDropdown
                                    value={bottomRound.font}
                                    onChange={(font) =>
                                        setBottomRound(prev => ({
                                            ...prev,
                                            font,
                                        }))
                                    } />
                            </div>

                            <div className="p-2">
                                <FontSizeDropdown
                                    value={bottomRound.size}
                                    onChange={(size) =>
                                        setBottomRound(prev => ({
                                            ...prev,
                                            size,
                                        }))
                                    } />
                            </div>

                            <div className="p-2 flex gap-1">
                                <IconBtn active={bottomRound.bold}
                                    onClick={() =>
                                        setBottomRound(prev => ({
                                            ...prev,
                                            bold: !prev.bold,
                                        }))
                                    } ><FaBold /></IconBtn>
                                <IconBtn active={bottomRound.italic}
                                    onClick={() =>
                                        setBottomRound(prev => ({
                                            ...prev,
                                            italic: !prev.italic,
                                        }))
                                    }><FaItalic /></IconBtn>
                                <IconBtn disabled><FaUnderline /></IconBtn>
                                {/* <IconBtn disabled><FaCopy /></IconBtn> */}
                            </div>
                            <div className="p-2 flex gap-1">
                                <IconBtn active={bottomRound.align === "left"}
                                    onClick={() => setBottomRound(prev => ({ ...prev, align: "left" }))}>
                                    <MdFormatAlignLeft size={22} />
                                </IconBtn>
                                <IconBtn active={bottomRound.align === "center"}
                                    onClick={() => setBottomRound(prev => ({ ...prev, align: "center" }))}>
                                    <MdFormatAlignCenter size={22} />
                                </IconBtn>
                                <IconBtn active={bottomRound.align === "right"}
                                    onClick={() => setBottomRound(prev => ({ ...prev, align: "right" }))}>
                                    <MdFormatAlignRight size={22} />
                                </IconBtn>
                            </div>

                            <div className="p-2 flex gap-1">
                                <IconBtn onClick={() =>
                                    setBottomRound(prev => ({
                                        ...prev,
                                        letterSpacing: prev.letterSpacing - 0.5,
                                    }))
                                }>A-</IconBtn>
                                <IconBtn onClick={() =>
                                    setBottomRound(prev => ({
                                        ...prev,
                                        letterSpacing: prev.letterSpacing + 0.5,
                                    }))
                                }>A+</IconBtn>
                            </div>

                            <div className="p-2 flex gap-1">
                                <IconBtn
                                    onClick={() =>
                                        setBottomRound(prev => ({
                                            ...prev,
                                            angleOffset: (prev.angleOffset || 0) - 1
                                        }))
                                    }>
                                    <Image src="/assets/Linear/Arrows/left.svg" alt="left" width={9} height={9} />

                                </IconBtn>

                                <IconBtn onClick={() =>
                                    setBottomRound(prev => ({
                                        ...prev,
                                        angleOffset: (prev.angleOffset || 0) + 1
                                    }))
                                }>
                                    <Image src="/assets/Linear/Arrows/right.svg" alt="left" width={9} height={9} />
                                </IconBtn>
                                <IconBtn
                                    onClick={() =>
                                        setBottomRound(prev => ({
                                            ...prev,
                                            radiusOffset: (prev.radiusOffset || 0) - 1
                                        }))
                                    }>
                                    <Image src="/assets/Linear/Arrows/top.svg" alt="left" width={15} height={15} />
                                </IconBtn>
                                <IconBtn onClick={() =>
                                    setBottomRound(prev => ({
                                        ...prev,
                                        radiusOffset: (prev.radiusOffset || 0) + 1
                                    }))
                                }>
                                    <Image src="/assets/Linear/Arrows/bottom.svg" alt="left" width={15} height={15} />
                                </IconBtn >

                                {/* {line.inverted && (
                            <>
                                <IconBtn onClick={() => { const copy = [...lines]; copy[index].invertPadding = Math.max(MIN_INVERT_PADDING, copy[index].invertPadding - 1); setLines(copy); }}>-</IconBtn>
                                <IconBtn onClick={() => { const copy = [...lines]; copy[index].invertPadding = Math.min(MAX_INVERT_PADDING, copy[index].invertPadding + 1); setLines(copy); }}>+</IconBtn>
                            </>
                        )} */}
                            </div>
                        </div>

                        <div className="p-2 md:block hidden">
                            <FontDropdown
                                value={bottomRound.font}
                                onChange={(font) =>
                                    setBottomRound(prev => ({
                                        ...prev,
                                        font,
                                    }))
                                } />
                        </div>

                        <div className="p-2 md:block hidden">
                            <FontSizeDropdown
                                value={bottomRound.size}
                                onChange={(size) =>
                                    setBottomRound(prev => ({
                                        ...prev,
                                        size,
                                    }))
                                } />
                        </div>

                        <div className="p-2 md:flex hidden gap-1">
                            <IconBtn active={bottomRound.bold}
                                onClick={() =>
                                    setBottomRound(prev => ({
                                        ...prev,
                                        bold: !prev.bold,
                                    }))
                                } ><FaBold /></IconBtn>
                            <IconBtn active={bottomRound.italic}
                                onClick={() =>
                                    setBottomRound(prev => ({
                                        ...prev,
                                        italic: !prev.italic,
                                    }))
                                }><FaItalic /></IconBtn>
                            <IconBtn disabled><FaUnderline /></IconBtn>
                            {/* <IconBtn disabled><FaCopy /></IconBtn> */}
                        </div>
                        <div className="p-2 md:flex hidden gap-1">
                            <IconBtn active={bottomRound.align === "left"}
                                onClick={() => setBottomRound(prev => ({ ...prev, align: "left" }))}>
                                <MdFormatAlignLeft size={22} />
                            </IconBtn>
                            <IconBtn active={bottomRound.align === "center"}
                                onClick={() => setBottomRound(prev => ({ ...prev, align: "center" }))}>
                                <MdFormatAlignCenter size={22} />
                            </IconBtn>
                            <IconBtn active={bottomRound.align === "right"}
                                onClick={() => setBottomRound(prev => ({ ...prev, align: "right" }))}>
                                <MdFormatAlignRight size={22} />
                            </IconBtn>
                        </div>

                        <div className="p-2 md:flex hidden gap-1">
                            <IconBtn onClick={() =>
                                setBottomRound(prev => ({
                                    ...prev,
                                    letterSpacing: prev.letterSpacing - 0.5,
                                }))
                            }>A-</IconBtn>
                            <IconBtn onClick={() =>
                                setBottomRound(prev => ({
                                    ...prev,
                                    letterSpacing: prev.letterSpacing + 0.5,
                                }))
                            }>A+</IconBtn>
                        </div>

                        <div className="p-2 md:flex hidden gap-1">
                            <IconBtn
                                onClick={() =>
                                    setBottomRound(prev => ({
                                        ...prev,
                                        angleOffset: (prev.angleOffset || 0) - 1
                                    }))
                                }>
                                <Image src="/assets/Linear/Arrows/left.svg" alt="left" width={9} height={9} />

                            </IconBtn>

                            <IconBtn onClick={() =>
                                setBottomRound(prev => ({
                                    ...prev,
                                    angleOffset: (prev.angleOffset || 0) + 1
                                }))
                            }>
                                <Image src="/assets/Linear/Arrows/right.svg" alt="left" width={9} height={9} />
                            </IconBtn>
                            <IconBtn
                                onClick={() =>
                                    setBottomRound(prev => ({
                                        ...prev,
                                        radiusOffset: (prev.radiusOffset || 0) - 1
                                    }))
                                }>
                                <Image src="/assets/Linear/Arrows/top.svg" alt="left" width={15} height={15} />
                            </IconBtn>
                            <IconBtn onClick={() =>
                                setBottomRound(prev => ({
                                    ...prev,
                                    radiusOffset: (prev.radiusOffset || 0) + 1
                                }))
                            }>
                                <Image src="/assets/Linear/Arrows/bottom.svg" alt="left" width={15} height={15} />
                            </IconBtn >

                            {/* {line.inverted && (
                            <>
                                <IconBtn onClick={() => { const copy = [...lines]; copy[index].invertPadding = Math.max(MIN_INVERT_PADDING, copy[index].invertPadding - 1); setLines(copy); }}>-</IconBtn>
                                <IconBtn onClick={() => { const copy = [...lines]; copy[index].invertPadding = Math.min(MAX_INVERT_PADDING, copy[index].invertPadding + 1); setLines(copy); }}>+</IconBtn>
                            </>
                        )} */}
                        </div>
                    </div>
                </div>

                {lines.map((line, index) => (




                    <div key={index} className=" border-t border-gray-300 text-sm">
                        <h1 className={`p-2 flex md:hidden items-center gap-1 md:text-[16px] md:font-normal text-[18px] font-bold
                                ${index !== 0 ? "border-t border-gray-300 mt-2" : ""}`}>{index + 3}.</h1>
                        <h1 className="p-2">Standard text</h1>
                        <div className={`
grid
lg:grid-cols-[50px_1fr_120px_90px_150px_130px_90px_140px]
md:grid-cols-[20px_1fr_100px_80px_100px_100px_70px_100px]
grid-cols-1 sm:grid-cols-4
items-center
text-sm
${index !== 0 ? "md:border-t border-gray-300 mt-2" : ""}
`}>

                            <div className="p-2 flex items-center gap-1 md:text-[16px] md:font-normal text-[18px] font-bold md:flex hidden">{index + 3}.</div>
                            <div className="p-2">
                                <input
                                    value={lines[index].text}
                                    onChange={(e) => {
                                        const copy = [...lines];
                                        copy[index].text = e.target.value;
                                        setLines(copy);
                                    }}
                                    className="w-full border border-gray-300 px-2 py-1 rounded-[3px] flex justify-between items-center text-sm bg-white" />
                            </div>

                            <div className="grid grid-cols-2 md:hidden">


                                <div className="p-2">
                                    <FontDropdown
                                        value={lines[index].font}
                                        onChange={(font) => {
                                            const copy = [...lines];
                                            copy[index].font = font;
                                            setLines(copy);
                                        }}
                                    />
                                </div>

                                <div className="p-2">
                                    <FontSizeDropdown
                                        value={lines[index].size}
                                        onChange={(size) => {
                                            const copy = [...lines];
                                            copy[index].size = size;
                                            setLines(copy);
                                        }}
                                    />
                                </div>

                                <div className="p-2 flex gap-1">
                                    <IconBtn active={line.bold} onClick={() => { const copy = [...lines]; copy[index].bold = !copy[index].bold; setLines(copy); }}><FaBold /></IconBtn>
                                    <IconBtn active={line.italic} onClick={() => { const copy = [...lines]; copy[index].italic = !copy[index].italic; setLines(copy); }}><FaItalic /></IconBtn>
                                    <IconBtn active={line.underline} onClick={() => { const copy = [...lines]; copy[index].underline = !copy[index].underline; setLines(copy); }}><FaUnderline /></IconBtn>
                                    {/* <IconBtn active={line.inverted} onClick={() => { const copy = [...lines]; copy[index].inverted = !copy[index].inverted; setLines(copy); }}><FaCopy /></IconBtn> */}
                                </div>

                                <div className="p-2 flex gap-1">
                                    <IconBtn
                                        active={line.align === "left"}
                                        onClick={() => {
                                            setLines(prev => {
                                                const copy = [...prev];
                                                copy[index] = {
                                                    ...copy[index],
                                                    align: "left",
                                                    x: SAFE
                                                };
                                                return copy;
                                            });
                                        }}
                                    ><MdFormatAlignLeft size={22} /></IconBtn>

                                    <IconBtn active={line.align === "center"} onClick={() => { const copy = [...lines]; copy[index].align = "center"; setLines(copy); }}><MdFormatAlignCenter size={22} /></IconBtn>
                                    <IconBtn
                                        active={line.align === "right"}
                                        onClick={() => {
                                            const SAFE = ONE_MM_PX + 1;

                                            setLines(prev => {
                                                const copy = [...prev];
                                                copy[index] = {
                                                    ...copy[index],
                                                    align: "right",
                                                    x: -SAFE
                                                };
                                                return copy;
                                            });
                                        }}
                                    ><MdFormatAlignRight size={22} /></IconBtn>
                                </div>

                                <div className="p-2 flex gap-1">
                                    <IconBtn onClick={() => { const copy = [...lines]; copy[index].letterSpacing -= 0.5; setLines(copy); }}>A-</IconBtn>
                                    <IconBtn onClick={() => { const copy = [...lines]; copy[index].letterSpacing += 0.5; setLines(copy); }}>A+</IconBtn>
                                </div>

                                <div className="p-2 flex gap-1">
                                    <IconBtn onClick={() => { setLines(prev => { const copy = [...prev]; copy[index] = moveLine(copy[index], -5, 0, CANVAS_W, STAMP_W, STAMP_H); return copy; }); }}>
                                        <Image src="/assets/Linear/Arrows/left.svg" alt="left" width={9} height={9} />
                                    </IconBtn>

                                    <IconBtn onClick={() => { setLines(prev => { const copy = [...prev]; copy[index] = moveLine(copy[index], 5, 0, CANVAS_W, STAMP_W, STAMP_H); return copy; }); }}>
                                        <Image src="/assets/Linear/Arrows/right.svg" alt="left" width={9} height={9} />
                                    </IconBtn>
                                    <IconBtn onClick={() => { setLines(prev => { const copy = [...prev]; copy[index] = moveLine(copy[index], 0, -5, CANVAS_W, STAMP_W, STAMP_H); return copy; }); }}>
                                        <Image src="/assets/Linear/Arrows/top.svg" alt="left" width={15} height={15} />
                                    </IconBtn>
                                    <IconBtn onClick={() => { setLines(prev => { const copy = [...prev]; copy[index] = moveLine(copy[index], 0, 5, CANVAS_W, STAMP_W, STAMP_H); return copy; }); }}>
                                        <Image src="/assets/Linear/Arrows/bottom.svg" alt="left" width={15} height={15} />
                                    </IconBtn>

                                    {line.inverted && (
                                        <>
                                            <IconBtn onClick={() => { const copy = [...lines]; copy[index].invertPadding = Math.max(MIN_INVERT_PADDING, copy[index].invertPadding - 1); setLines(copy); }}>-</IconBtn>
                                            <IconBtn onClick={() => { const copy = [...lines]; copy[index].invertPadding = Math.min(MAX_INVERT_PADDING, copy[index].invertPadding + 1); setLines(copy); }}>+</IconBtn>
                                        </>
                                    )}
                                </div>
                            </div>


                            <div className="p-2 md:block hidden ">
                                <input
                                    value={lines[index].text}
                                    onChange={(e) => {
                                        const copy = [...lines];
                                        copy[index].text = e.target.value;
                                        setLines(copy);
                                    }}
                                    className="w-full border border-gray-300 px-2 py-1 rounded-[3px] flex justify-between items-center text-sm bg-white" />
                            </div>

                            <div className="p-2 md:block hidden">
                                <FontDropdown
                                    value={lines[index].font}
                                    onChange={(font) => {
                                        const copy = [...lines];
                                        copy[index].font = font;
                                        setLines(copy);
                                    }}
                                />
                            </div>

                            <div className="p-2 md:block hidden">
                                <FontSizeDropdown
                                    value={lines[index].size}
                                    onChange={(size) => {
                                        const copy = [...lines];
                                        copy[index].size = size;
                                        setLines(copy);
                                    }}
                                />
                            </div>

                            <div className="p-2 md:flex hidden gap-1">
                                <IconBtn active={line.bold} onClick={() => { const copy = [...lines]; copy[index].bold = !copy[index].bold; setLines(copy); }}><FaBold /></IconBtn>
                                <IconBtn active={line.italic} onClick={() => { const copy = [...lines]; copy[index].italic = !copy[index].italic; setLines(copy); }}><FaItalic /></IconBtn>
                                <IconBtn active={line.underline} onClick={() => { const copy = [...lines]; copy[index].underline = !copy[index].underline; setLines(copy); }}><FaUnderline /></IconBtn>
                                {/* <IconBtn active={line.inverted} onClick={() => { const copy = [...lines]; copy[index].inverted = !copy[index].inverted; setLines(copy); }}><FaCopy /></IconBtn> */}
                            </div>

                            <div className="p-2 md:flex hidden gap-1">
                                <IconBtn
                                    active={line.align === "left"}
                                    onClick={() => {
                                        setLines(prev => {
                                            const copy = [...prev];
                                            copy[index] = {
                                                ...copy[index],
                                                align: "left",
                                                x: SAFE
                                            };
                                            return copy;
                                        });
                                    }}
                                ><MdFormatAlignLeft size={22} /></IconBtn>

                                <IconBtn active={line.align === "center"} onClick={() => { const copy = [...lines]; copy[index].align = "center"; setLines(copy); }}><MdFormatAlignCenter size={22} /></IconBtn>
                                <IconBtn
                                    active={line.align === "right"}
                                    onClick={() => {
                                        const SAFE = ONE_MM_PX + 1;

                                        setLines(prev => {
                                            const copy = [...prev];
                                            copy[index] = {
                                                ...copy[index],
                                                align: "right",
                                                x: -SAFE
                                            };
                                            return copy;
                                        });
                                    }}
                                ><MdFormatAlignRight size={22} /></IconBtn>
                            </div>

                            <div className="p-2 md:flex hidden gap-1">
                                <IconBtn onClick={() => { const copy = [...lines]; copy[index].letterSpacing -= 0.5; setLines(copy); }}>A-</IconBtn>
                                <IconBtn onClick={() => { const copy = [...lines]; copy[index].letterSpacing += 0.5; setLines(copy); }}>A+</IconBtn>
                            </div>

                            <div className="p-2 md:flex hidden gap-1">
                                <IconBtn onClick={() => { setLines(prev => { const copy = [...prev]; copy[index] = moveLine(copy[index], -5, 0, CANVAS_W, STAMP_W, STAMP_H); return copy; }); }}>
                                    <Image src="/assets/Linear/Arrows/left.svg" alt="left" width={9} height={9} />
                                </IconBtn>

                                <IconBtn onClick={() => { setLines(prev => { const copy = [...prev]; copy[index] = moveLine(copy[index], 5, 0, CANVAS_W, STAMP_W, STAMP_H); return copy; }); }}>
                                    <Image src="/assets/Linear/Arrows/right.svg" alt="left" width={9} height={9} />
                                </IconBtn>
                                <IconBtn onClick={() => { setLines(prev => { const copy = [...prev]; copy[index] = moveLine(copy[index], 0, -5, CANVAS_W, STAMP_W, STAMP_H); return copy; }); }}>
                                    <Image src="/assets/Linear/Arrows/top.svg" alt="left" width={15} height={15} />
                                </IconBtn>
                                <IconBtn onClick={() => { setLines(prev => { const copy = [...prev]; copy[index] = moveLine(copy[index], 0, 5, CANVAS_W, STAMP_W, STAMP_H); return copy; }); }}>
                                    <Image src="/assets/Linear/Arrows/bottom.svg" alt="left" width={15} height={15} />
                                </IconBtn>

                                {line.inverted && (
                                    <>
                                        <IconBtn onClick={() => { const copy = [...lines]; copy[index].invertPadding = Math.max(MIN_INVERT_PADDING, copy[index].invertPadding - 1); setLines(copy); }}>-</IconBtn>
                                        <IconBtn onClick={() => { const copy = [...lines]; copy[index].invertPadding = Math.min(MAX_INVERT_PADDING, copy[index].invertPadding + 1); setLines(copy); }}>+</IconBtn>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                ))}

                {/* <div className="flex items-center gap-2 px-3 py-2 ml-2 my-4 text-white  cursor-pointer w-fit rounded-[12px] bg-green-700"
                    onClick={() =>
                        setLines(prev => {
                            const newLine = createEmptyLine();

                            if (stampImage) {
                                newLine.align = "left";
                                newLine.x = stampImage.width + 20;
                            }

                            const copy = [...prev];
                            const insertIndex = Math.min(2, copy.length);
                            copy.splice(insertIndex, 0, newLine);

                            return copy;
                        })
                    }

                >
                    <span className="text-lg">＋</span> Add line
                </div> */}


            </div>
        </>
    )
}
