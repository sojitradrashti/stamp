"use client"
import React, { useState } from "react";
import Image from "next/image";
import ImageControlPanel from "./ImageControlPanel";
import { CLIPART_DATA, StampImage, FrameConfig } from "./types";

type ClipartCategory = keyof typeof CLIPART_DATA;

export default function ClipartPanel({
    stampImage,
    setStampImage,
    clearGraphic,
    STAMP_W,
    STAMP_H,
    frame,
    stampColor,
    dateArea,
}: {
    stampImage: StampImage | null;
    setStampImage: React.Dispatch<React.SetStateAction<StampImage | null>>;
    clearGraphic: () => void;
    STAMP_W: number;
    STAMP_H: number;
    frame: FrameConfig;
    stampColor: string;
    dateArea: { x: number; y: number; w: number; h: number } | null;

}) {
    const categories = Object.keys(CLIPART_DATA) as ClipartCategory[];
    const [selectedCategory, setSelectedCategory] = useState<ClipartCategory>(categories[0]);

    const handleSelect = async (src: string) => {
        clearGraphic();
        const response = await fetch(src);
        let svg = await response.text();


        const blob = new Blob([svg], { type: "image/svg+xml" });
        const reader = new FileReader();

        reader.onloadend = () => {
            // Place above date area if date is present
            const defaultX = (STAMP_W - 20) / 2;
            const defaultY = dateArea
                ? dateArea.y - 25  // place above date
                : (STAMP_H - 20) / 2;

            setStampImage({
                src: reader.result as string,
                width: 20,
                height: 20,
                x: defaultX,
                y: defaultY,
            });
        };

        reader.readAsDataURL(blob);
    };

    const getColorFolder = (color: string) => {
        switch (color) {
            case "#0000FF":
                return "blue";
            case "#FF0000":
                return "red";
            case "#009A85":
                return "green";
            case "#CC66CC":
                return "violet";
            default:
                return "black";
        }
    };
    const colorFolder = getColorFolder(stampColor);

    return (
        <div className="mt-6 w-full">
            <div className="w-[250px]"><label className="text-sm font-medium mb-2 block">Kategorie auswählen</label>
                <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value as ClipartCategory)}
                    className="w-full border border-gray-300 px-2 py-2 rounded outline-none">
                    {categories.map((cat) => (<option key={cat} value={cat}>{cat}</option>))}
                </select>
            </div>

            <div className="flex lg:flex-row flex-col gap-6 justify-between">
                <div className=" border border-black w-[100%] mt-8 p-3">
                    <div className="grid grid-cols-5 gap-4">
                        {CLIPART_DATA[selectedCategory].map((src, index) => (
                            <div key={index} onClick={() =>
                                handleSelect(`/assets/clipart/${colorFolder}/${src.split("/").pop()}`)
                            } className="border border-black hover:bg-gray-100 transition p-1">
                                <div className="border border-gray-400 flex justify-center py-3">
                                    <Image src={`/assets/clipart/${colorFolder}/${src.split("/").pop()}`} alt="clipart" width={70} height={70} className="object-contain w-fit h-[80px]" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <ImageControlPanel stampImage={stampImage} setStampImage={setStampImage} STAMP_W={STAMP_W} STAMP_H={STAMP_H} frame={frame} />
            </div>
        </div>
    );
}
