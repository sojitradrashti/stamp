"use client"
import React from "react";
import Row from "./Row";
import ToggleBtn from "./ToggleBtn";
import IconSquare from "./IconSquare";
import { FrameConfig } from "./types";

export default function FramePanel({
    frame,
    setFrame,
}: {
    frame: FrameConfig;
    setFrame: React.Dispatch<React.SetStateAction<FrameConfig>>;
}) {
    const RADIUS_STEP = 5;
    const MIN_RADIUS = 5;
    const MAX_RADIUS = 50;
    const padding = 4 + frame.strength * 2;

    return (
        <>
            <div className="mt-6 flex gap-8">

                {/* ================= OUTER FRAME ================= */}
                <div className="flex flex-col gap-4">

                    <h3 className="font-semibold">Round frame on the outside</h3>

                    <Row label="Activated:">
                        <ToggleBtn
                            active={frame.outerEnabled}
                            onClick={() => setFrame(f => ({ ...f, outerEnabled: true }))}
                        >
                            Yes
                        </ToggleBtn>
                        <ToggleBtn
                            active={!frame.outerEnabled}
                            onClick={() => setFrame(f => ({ ...f, outerEnabled: false }))}
                        >
                            No
                        </ToggleBtn>
                    </Row>

                    <Row label="Strength:">
                        {(() => {
                            const isEnabled = frame.outerEnabled;
                            const textColor = isEnabled ? "text-black" : "text-gray-300";

                            return (
                                <>
                                    <IconSquare
                                        disabled={!isEnabled}
                                        onClick={() =>
                                            setFrame(f => ({
                                                ...f,
                                                outerStrength: Math.max(
                                                    0.6,
                                                    +(f.outerStrength - 0.2).toFixed(1)
                                                )
                                            }))
                                        }
                                    >
                                        <h1 className={`font-bold ${textColor}`}>-</h1>
                                    </IconSquare>

                                    <IconSquare
                                        disabled={!isEnabled}
                                        onClick={() =>
                                            setFrame(f => ({
                                                ...f,
                                                outerStrength: Math.min(
                                                    1.7,
                                                    +(f.outerStrength + 0.2).toFixed(1)
                                                )
                                            }))
                                        }
                                    >
                                        <h1 className={`font-bold ${textColor}`}>+</h1>
                                    </IconSquare>
                                </>
                            );
                        })()}
                    </Row>



                    <Row label="Type:">
                        {(["single", "double", "outline-thick", "inline-thick"] as const).map(t => {
                            const active = frame.outerType === t;
                            const isEnabled = frame.outerEnabled;

                            const colorClass = isEnabled ? "bg-black" : "bg-gray-300";

                            return (
                                <IconSquare
                                    key={t}
                                    active={active}
                                    disabled={!isEnabled}
                                    onClick={() =>
                                        setFrame(f => ({ ...f, outerType: t }))
                                    }
                                >
                                    <div className="flex items-center justify-center gap-[3px] h-[16px]">
                                        {t === "single" && (
                                            <div className={`w-[2px] h-[14px] ${colorClass}`} />
                                        )}

                                        {t === "double" && (
                                            <>
                                                <div className={`w-[2px] h-[14px] ${colorClass}`} />
                                                <div className={`w-[2px] h-[14px] ${colorClass}`} />
                                            </>
                                        )}

                                        {t === "outline-thick" && (
                                            <>
                                                <div className={`w-[4px] h-[14px] ${colorClass}`} />
                                                <div className={`w-[2px] h-[14px] ${colorClass}`} />
                                            </>
                                        )}

                                        {t === "inline-thick" && (
                                            <>
                                                <div className={`w-[2px] h-[14px] ${colorClass}`} />
                                                <div className={`w-[4px] h-[14px] ${colorClass}`} />
                                            </>
                                        )}
                                    </div>
                                </IconSquare>
                            );
                        })}
                    </Row>



                    <Row label="Style:">
                        {/* ROUND */}
                        <IconSquare
                            active={frame.outerStyle === "round"}
                            disabled={!frame.outerEnabled}
                            onClick={() =>
                                setFrame(f => ({ ...f, outerStyle: "round" }))
                            }
                        >
                            <div className="w-[2px] h-4 bg-current " />
                        </IconSquare>

                        {/* DASH */}
                        <IconSquare
                            active={frame.outerStyle === "dash"}
                            disabled={!frame.outerEnabled}
                            onClick={() =>
                                setFrame(f => ({ ...f, outerStyle: "dash" }))
                            }
                        >
                            <div className="flex flex-col gap-[2px]">
                                <div className="w-[2px] h-[4px] bg-current" />
                                <div className="w-[2px] h-[4px] bg-current" />
                                <div className="w-[2px] h-[4px] bg-current" />
                            </div>
                        </IconSquare>

                        {/* DOT */}
                        <IconSquare
                            active={frame.outerStyle === "dot"}
                            disabled={!frame.outerEnabled}
                            onClick={() =>
                                setFrame(f => ({ ...f, outerStyle: "dot" }))
                            }
                        >
                            <div className="flex flex-col gap-[2px]">
                                <div className="w-[2px] h-[2px] bg-current " />
                                <div className="w-[2px] h-[2px] bg-current " />
                                <div className="w-[2px] h-[2px] bg-current " />
                                <div className="w-[2px] h-[2px] bg-current " />
                                <div className="w-[2px] h-[2px] bg-current " />
                            </div>
                        </IconSquare>

                        {/* MIX */}
                        <IconSquare
                            active={frame.outerStyle === "mix"}
                            disabled={!frame.outerEnabled}
                            onClick={() =>
                                setFrame(f => ({ ...f, outerStyle: "mix" }))
                            }
                        >
                            <div className="flex flex-col gap-[2px]">
                                <div className="w-[2px] h-[4px] bg-current" />
                                <div className="w-[2px] h-[2px] bg-current " />
                                <div className="w-[2px] h-[4px] bg-current" />
                                <div className="w-[2px] h-[2px] bg-current " />
                            </div>
                        </IconSquare>
                    </Row>



                </div>



                {/* ================= INNER FRAME ================= */}
                <div className="flex flex-col gap-4">

                    <h3 className="font-semibold">Round frame inside</h3>

                    <Row label="Activated:">
                        <ToggleBtn
                            active={frame.innerEnabled}
                            onClick={() => setFrame(f => ({ ...f, innerEnabled: true }))}
                        >
                            Yes
                        </ToggleBtn>
                        <ToggleBtn
                            active={!frame.innerEnabled}
                            onClick={() => setFrame(f => ({ ...f, innerEnabled: false }))}
                        >
                            No
                        </ToggleBtn>
                    </Row>



                    <Row label="Strength:">
                        {(() => {
                            const isEnabled = frame.innerEnabled;
                            const textColor = isEnabled ? "text-black" : "text-gray-300";

                            return (
                                <>
                                    <IconSquare
                                        disabled={!isEnabled}
                                        onClick={() =>
                                            setFrame(f => ({
                                                ...f,
                                                innerStrength: Math.max(
                                                    0.6,
                                                    +(f.innerStrength - 0.2).toFixed(1)
                                                )
                                            }))
                                        }
                                    >
                                        <h1 className={`font-bold ${textColor}`}>-</h1>
                                    </IconSquare>

                                    <IconSquare
                                        disabled={!isEnabled}
                                        onClick={() =>
                                            setFrame(f => ({
                                                ...f,
                                                innerStrength: Math.min(
                                                    1.7,
                                                    +(f.innerStrength + 0.2).toFixed(1)
                                                )
                                            }))
                                        }
                                    >
                                        <h1 className={`font-bold ${textColor}`}>+</h1>
                                    </IconSquare>
                                </>
                            );
                        })()}
                    </Row>

                    <Row label="Type:">
                        {(["single", "double", "outline-thick", "inline-thick"] as const).map(t => {
                            const active = frame.innerType === t;
                            const isEnabled = frame.innerEnabled;

                            const colorClass = isEnabled ? "bg-black" : "bg-gray-300";

                            return (
                                <IconSquare
                                    key={t}
                                    active={active}
                                    disabled={!isEnabled}
                                    onClick={() =>
                                        setFrame(f => ({ ...f, innerType: t }))
                                    }
                                >
                                    <div className="flex items-center justify-center gap-[3px] h-[16px]">
                                        {t === "single" && (
                                            <div className={`w-[2px] h-[14px] ${colorClass}`} />
                                        )}

                                        {t === "double" && (
                                            <>
                                                <div className={`w-[2px] h-[14px] ${colorClass}`} />
                                                <div className={`w-[2px] h-[14px] ${colorClass}`} />
                                            </>
                                        )}

                                        {t === "outline-thick" && (
                                            <>
                                                <div className={`w-[4px] h-[14px] ${colorClass}`} />
                                                <div className={`w-[2px] h-[14px] ${colorClass}`} />
                                            </>
                                        )}

                                        {t === "inline-thick" && (
                                            <>
                                                <div className={`w-[2px] h-[14px] ${colorClass}`} />
                                                <div className={`w-[4px] h-[14px] ${colorClass}`} />
                                            </>
                                        )}
                                    </div>
                                </IconSquare>
                            );
                        })}
                    </Row>


                    <Row label="Style:">
                        {/* ROUND */}
                        <IconSquare
                            active={frame.innerStyle === "round"}
                            disabled={!frame.innerEnabled}
                            onClick={() =>
                                setFrame(f => ({ ...f, innerStyle: "round" }))
                            }
                        >
                            <div className="w-[2px] h-4 bg-current " />
                        </IconSquare>

                        {/* DASH */}
                        <IconSquare
                            active={frame.innerStyle === "dash"}
                            disabled={!frame.innerEnabled}
                            onClick={() =>
                                setFrame(f => ({ ...f, innerStyle: "dash" }))
                            }
                        >
                            <div className="flex flex-col gap-[2px]">
                                <div className="w-[2px] h-[4px] bg-current" />
                                <div className="w-[2px] h-[4px] bg-current" />
                                <div className="w-[2px] h-[4px] bg-current" />
                            </div>
                        </IconSquare>

                        {/* DOT */}
                        <IconSquare
                            active={frame.innerStyle === "dot"}
                            disabled={!frame.innerEnabled}
                            onClick={() =>
                                setFrame(f => ({ ...f, innerStyle: "dot" }))
                            }
                        >
                            <div className="flex flex-col gap-[2px]">
                                <div className="w-[2px] h-[2px] bg-current " />
                                <div className="w-[2px] h-[2px] bg-current " />
                                <div className="w-[2px] h-[2px] bg-current " />
                                <div className="w-[2px] h-[2px] bg-current " />
                                <div className="w-[2px] h-[2px] bg-current " />
                            </div>
                        </IconSquare>

                        {/* MIX */}
                        <IconSquare
                            active={frame.innerStyle === "mix"}
                            disabled={!frame.innerEnabled}
                            onClick={() =>
                                setFrame(f => ({ ...f, innerStyle: "mix" }))
                            }
                        >
                            <div className="flex flex-col gap-[2px]">
                                <div className="w-[2px] h-[4px] bg-current" />
                                <div className="w-[2px] h-[2px] bg-current " />
                                <div className="w-[2px] h-[4px] bg-current" />
                                <div className="w-[2px] h-[2px] bg-current " />
                            </div>
                        </IconSquare>
                    </Row>







                </div>


                {/* Info Box */}
                <div className="bg-blue-50 border border-blue-200 rounded-[10px] p-4 w-[300px] h-[120px] text-sm text-blue-800 flex gap-3 mt-3">
                    <div className="w-[20px] h-[20px] p-3 rounded-full bg-blue-700 text-white flex items-center justify-center font-bold">
                        i
                    </div>
                    <p>
                        Once you activate the frame, you can customize it as you wish.
                        You can determine the thickness, line shape, and style of the frame.
                    </p>
                </div>

            </div>
        </>
    );

}

function StylePreview({ style }: { style: string }) {
    return (
        <div className="flex items-center justify-center w-[28px] h-[16px]">
            {style === "round" && (
                <div className="w-full h-[2px] bg-black" />
            )}

            {style === "dash" && (
                <div
                    className="w-full h-[2px] bg-black"
                    style={{
                        backgroundImage:
                            "repeating-linear-gradient(to right, black 0 6px, transparent 6px 10px)",
                    }}
                />
            )}

            {style === "dot" && (
                <div
                    className="w-full h-[2px] bg-black"
                    style={{
                        backgroundImage:
                            "repeating-linear-gradient(to right, black 0 2px, transparent 2px 6px)",
                    }}
                />
            )}

            {style === "mix" && (
                <div
                    className="w-full h-[2px] bg-black"
                    style={{
                        backgroundImage:
                            "repeating-linear-gradient(to right, black 0 6px, transparent 6px 10px, black 10px 12px, transparent 12px 16px)",
                    }}
                />
            )}
        </div>
    );
}
