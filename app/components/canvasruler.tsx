"use client";

import { useEffect, useRef } from "react";

type Props = {
    widthMM: number;
    heightMM: number;
    zoom: number;
};

const MM_TO_PX = 96 / 25.4;
const RULER_SIZE = 30;

export default function CanvasRuler({ widthMM, heightMM, zoom }: Props) {
    const topRef = useRef<HTMLCanvasElement>(null);
    const leftRef = useRef<HTMLCanvasElement>(null);


    const scale = zoom / 100;
    const canvasWidthPx = widthMM * MM_TO_PX * scale;
    const canvasHeightPx = heightMM * MM_TO_PX * scale;

    useEffect(() => {
        drawTop();
        drawLeft();
    }, [widthMM, heightMM, zoom]);

    // ✅ Retina fix
    const setupCanvas = (canvas: HTMLCanvasElement, w: number, h: number) => {
        const dpr = window.devicePixelRatio || 1;

        canvas.width = w * dpr;
        canvas.height = h * dpr;

        canvas.style.width = `${w}px`;
        canvas.style.height = `${h}px`;

        const ctx = canvas.getContext("2d");
        if (!ctx) return null;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        return ctx;
    };

    const drawTop = () => {
        const canvas = topRef.current;
        if (!canvas) return;

        const widthPx = widthMM * MM_TO_PX * scale;

        const ctx = setupCanvas(canvas, widthPx, RULER_SIZE);
        if (!ctx) return;

        ctx.clearRect(0, 0, widthPx, RULER_SIZE);

        ctx.strokeStyle = "#000";
        ctx.fillStyle = "#000";
        ctx.lineWidth = 1;
        ctx.font = "10px Arial";

        for (let mm = 0; mm <= widthMM; mm++) {
            const x = mm * MM_TO_PX * scale;

            let tick = 5;
            if (mm % 10 === 0) tick = 14;
            else if (mm % 5 === 0) tick = 9;

            // ✅ crisp line fix
            const px = Math.round(x) + 0.5;

            ctx.beginPath();
            ctx.moveTo(px, RULER_SIZE);
            ctx.lineTo(px, RULER_SIZE - tick);
            ctx.stroke();

            if (mm % 10 === 0) {
                ctx.fillText(`${mm}`, px - 6, 10);
            }
        }
    };

    const drawLeft = () => {
        const canvas = leftRef.current;
        if (!canvas) return;

        const heightPx = heightMM * MM_TO_PX * scale;

        const ctx = setupCanvas(canvas, RULER_SIZE, heightPx);
        if (!ctx) return;

        ctx.clearRect(0, 0, RULER_SIZE, heightPx);

        ctx.strokeStyle = "#000";
        ctx.fillStyle = "#000";
        ctx.lineWidth = 1;
        ctx.font = "10px Arial";

        for (let mm = 0; mm <= heightMM; mm++) {
            const y = mm * MM_TO_PX * scale;

            let tick = 5;
            if (mm % 10 === 0) tick = 14;
            else if (mm % 5 === 0) tick = 9;

            const py = Math.round(y) + 0.5;

            ctx.beginPath();
            ctx.moveTo(RULER_SIZE, py);
            ctx.lineTo(RULER_SIZE - tick, py);
            ctx.stroke();

            if (mm % 10 === 0) {
                ctx.fillText(`${mm}`, 2, py + 3);
            }
        }
    };

    return (
        <div style={{ position: "relative" }}>

            {/* TOP RULER */}
            <canvas
                ref={topRef}
                style={{
                    position: "absolute",
                    top: 0,
                    left: RULER_SIZE,
                }}
            />

            {/* LEFT RULER */}
            <canvas
                ref={leftRef}
                style={{
                    position: "absolute",
                    top: RULER_SIZE,
                    left: 0,
                }}
            />

            {/* 🔥 MAIN DRAWING AREA */}
            <div
                style={{
                    position: "absolute",
                    top: RULER_SIZE,
                    left: RULER_SIZE,
                    width: widthMM * MM_TO_PX * scale,
                    height: heightMM * MM_TO_PX * scale,
                    border: "1px solid red",
                    background: "#fff",
                }}
            />
        </div>
    );
}