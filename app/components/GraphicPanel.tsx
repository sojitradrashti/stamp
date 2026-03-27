"use client"
import React, { useRef, useState } from "react";
import Image from "next/image";
import IconBtn from "./IconBtn";
import { StampImage, FrameConfig, Line } from "./types";

export default function GraphicPanel({
    stampImage,
    setStampImage,
    onSelect,
    STAMP_W,
    STAMP_H,
    frame,
    lines,
    stampColor,
    dateArea,
}: {
    stampImage: StampImage | null;
    setStampImage: React.Dispatch<React.SetStateAction<StampImage | null>>;
    onSelect: (img: StampImage) => void;
    STAMP_W: number;
    STAMP_H: number;
    frame: FrameConfig;
    lines: Line[];
    stampColor: string;
    dateArea?: { x: number; y: number; w: number; h: number } | null;
}) {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [previews, setPreviews] = useState<string[]>([]);
    const [open, setOpen] = useState(false);
    const strengths = [60, 100, 140, 180, 220];

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        if (file.type === "image/svg+xml") {
            const reader = new FileReader();

            reader.onload = async () => {
                const svgText = await file.text();

                const parser = new DOMParser();
                const doc = parser.parseFromString(svgText, "image/svg+xml");

                //  COLOR CONVERSION
                doc.querySelectorAll("*").forEach(el => {
                    const fill = el.getAttribute("fill");
                    const stroke = el.getAttribute("stroke");

                    // replace only visible colors
                    if (fill && fill !== "none") {
                        el.setAttribute("fill", stampColor);
                    }

                    if (stroke && stroke !== "none") {
                        el.setAttribute("stroke", stampColor);
                    }

                    // optional cleanup (very important for stamps)
                    el.removeAttribute("style");
                    el.removeAttribute("opacity");
                });

                const serializer = new XMLSerializer();
                const newSvg = serializer.serializeToString(doc);

                const base64 = `data:image/svg+xml;base64,${btoa(newSvg)}`;

                onSelect({
                    src: base64,
                    width: 20,
                    height: 20,
                    x: (STAMP_W - 20) / 2,
                    y: dateArea ? dateArea.y - 25 : (STAMP_H - 20) / 2,
                });
            };

            reader.readAsText(file); // 🔥 IMPORTANT (not DataURL)
            return;
        }

        const reader = new FileReader();

        reader.onload = (event) => {
            const img = new window.Image();
            img.onload = () => {
                generateVariations(img);
            };
            img.src = event.target?.result as string;
        };

        reader.readAsDataURL(file);
    };


    const generateVariations = (img: HTMLImageElement) => {
        const results: string[] = [];

        strengths.forEach((threshold) => {
            const canvas = document.createElement("canvas");
            const ctx = canvas.getContext("2d");
            if (!ctx) return;

            canvas.width = img.width;
            canvas.height = img.height;

            ctx.drawImage(img, 0, 0);

            const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            const data = imageData.data;

            for (let i = 0; i < data.length; i += 4) {
                const gray = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
                const rgb = hexToRgb(stampColor);

                if (gray > threshold) {
                    data[i + 3] = 0; // transparent background
                } else {
                    data[i] = rgb.r;
                    data[i + 1] = rgb.g;
                    data[i + 2] = rgb.b;
                    data[i + 3] = 255;
                }
            }

            ctx.putImageData(imageData, 0, 0);
            results.push(canvas.toDataURL());
        });

        setPreviews(results);
        setOpen(true);
    };

    const alignIcons = [
        "/assets/top-left.svg",
        "/assets/top-center.svg",
        "/assets/top-right.svg",
        "/assets/left.svg",
        "/assets/center.svg",
        "/assets/right.svg",
        "/assets/bottom-left.svg",
        "/assets/bottom-center.svg",
        "/assets/bottom-right.svg",
    ];

    const hexToRgb = (hex: string) => {
        const bigint = parseInt(hex.replace("#", ""), 16);
        return {
            r: (bigint >> 16) & 255,
            g: (bigint >> 8) & 255,
            b: bigint & 255
        };
    };

    return (
        <>
            <div className="mt-6 flex md:flex-row flex-col justify-between gap-[50px]  h-[520px]">
                <div className="w-full h-fit py-[20px] border-2 border-dashed border-green-500 text-center rounded-xl
                 cursor-pointer justify-center items-center" onClick={() => fileInputRef.current?.click()}>
                    <input ref={fileInputRef} type="file" accept="image/*" hidden onChange={handleFileChange} />
                    <button className="text-green-600 text-lg font-medium cursor-pointer">Datei auswählen</button>
                    <p className="text-sm text-gray-500 mt-2">Oder ziehen Sie eine Datei in diesen Bereich.</p>
                </div>

                {stampImage && (
                    <div className="border border-blue-900 p-4 rounded-lg md:p-4 p-0 mx-auto h-fit">
                        <div className="mb-4 flex items-center justify-center h-[120px]">
                            <img src={stampImage.src} className="max-h-[100px] object-contain" />
                        </div>

                        <div className="flex justify-between">
                            <div className="grid grid-cols-3 gap-1 w-[140px]">
                                {alignIcons.map((icon, index) => {
                                    const i = Math.floor(index / 3);
                                    const j = index % 3;

                                    return (
                                        <button key={index} className="border" onClick={() => setStampImage(img => {
                                            if (!img) return img;
                                            const frameActive = frame?.outerEnabled || frame?.innerEnabled;
                                            const padding = frameActive ? 4 + frame!.strength * 2 : 0;

                                            const safeLeft = padding;
                                            const safeTop = padding;
                                            const safeRight = STAMP_W - padding;
                                            const safeBottom = STAMP_H - padding;
                                            const availableW = safeRight - safeLeft;
                                            const availableH = safeBottom - safeTop;
                                            const newX = safeLeft + (availableW - img.width) * (j / 2);
                                            const newY = safeTop + (availableH - img.height) * (i / 2);
                                            return { ...img, x: clamp(newX, safeLeft, safeRight - img.width), y: clamp(newY, safeTop, safeBottom - img.height) };
                                        })}>
                                            <Image src={icon} alt="align" width={42} height={42} />
                                        </button>
                                    );
                                })}
                            </div>

                            <div>
                                <div className="flex justify-center gap-2 mb-2">
                                    <IconBtn onClick={() => setStampImage(img => img && { ...img, y: img.y - 5 })}>
                                        <Image src="/assets/Linear/Arrows/top.svg" alt="top" width={15} height={15} />
                                    </IconBtn>
                                </div>

                                <div className="flex justify-center gap-2 ">
                                    <IconBtn onClick={() => setStampImage(img => img && { ...img, x: img.x - 5 })}>
                                        <Image src="/assets/Linear/Arrows/left.svg" alt="left" width={9} height={9} />
                                    </IconBtn>
                                    <IconBtn onClick={() => setStampImage(img => img && { ...img, x: img.x + 5 })}>
                                        <Image src="/assets/Linear/Arrows/right.svg" alt="right" width={9} height={9} />
                                    </IconBtn>
                                </div>

                                <div className="flex justify-center mt-2">
                                    <IconBtn onClick={() => setStampImage(img => img && { ...img, y: img.y + 5 })}>
                                        <Image src="/assets/Linear/Arrows/bottom.svg" alt="bottom" width={15} height={15} />
                                    </IconBtn>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center mt-4 gap-3 mb-4 text-white">
                            <button onClick={() => setStampImage(img => img && { ...img, width: Math.max(30, img.width - 10), height: Math.max(10, img.height - 10) })}>
                                <div className="w-[30px] h-[30px] bg-blue-900 flex items-center justify-center rounded-[4px] text-[22px]">–</div>
                            </button>

                            <input type="range" min={10} max={60} value={stampImage?.width || 10} onChange={(e) => setStampImage(img => img && { ...img, width: Number(e.target.value), height: Number(e.target.value) })} className="flex-1 h-[6px] bg-gray-300 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:bg-blue-900 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:cursor-pointer" />

                            <button onClick={() => setStampImage(img => img && { ...img, width: Math.min(50, img.width + 10), height: Math.min(10, img.height + 10) })}>
                                <div className="w-[30px] h-[30px] bg-blue-900 flex items-center justify-center rounded-[4px] text-[22px]">+</div>
                            </button>
                        </div>

                        <button onClick={() => setStampImage(null)} className="bg-blue-900 text-white w-full py-2 rounded">Bild entfernen</button>
                    </div>
                )}
            </div>

            {open && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
                    <div className="bg-white p-6 rounded-xl w-[600px]">
                        <h2 className="text-lg font-semibold mb-4">Wählen Sie Stempelversion</h2>
                        <div className="grid grid-cols-5 gap-4">
                            {previews.map((src, index) => (
                                <button key={index} onClick={() => {
                                    onSelect((prevImg => {
                                        const defaultSize = 20;
                                        const hasText = lines.some(l => l.text.trim() !== "");
                                        if (hasText) {
                                            return { src, width: defaultSize, height: defaultSize, x: 10, y: (STAMP_H - defaultSize) / 2 };
                                        }
                                        return {
                                            src,
                                            width: defaultSize,
                                            height: defaultSize,
                                            x: (STAMP_W - defaultSize) / 2,
                                            y: dateArea ? dateArea.y - defaultSize - 5 : (STAMP_H - defaultSize) / 2,
                                        };
                                    })());
                                    setOpen(false);
                                }} className="border p-2 hover:border-blue-500">
                                    <img src={src} className="w-full h-[80px] object-contain" />
                                    <div className="text-xs mt-2 text-center">{20 + index * 20}%</div>
                                </button>
                            ))}
                        </div>
                        <button onClick={() => setOpen(false)} className="mt-6 bg-gray-200 px-4 py-2 rounded">Abbrechen</button>
                    </div>
                </div>
            )}
        </>
    );
}

function clamp(value: number, min: number, max: number) { return Math.max(min, Math.min(max, value)); }
