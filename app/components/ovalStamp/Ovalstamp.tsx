"use client"

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import jsPDF from "jspdf";

import StampFrame from "../StampFrame";
import CircularText from "../CircularText";
import ClipartPanel from "../ClipartPanel";
import GraphicPanel from "../GraphicPanel";
import FramePanel from "../FramePanel";
import TextPanel from "../TextPanel";
import { createEmptyLine, FrameConfig, getAutoFontSize, getCircularAutoFontSize, Line, measureTextMetrics, measureTextWidth, StampImage } from "../types";
import OvalText from "../OvalText";
import { getFrameGeometry } from "../frameGeometry";
import { getOvalRingCenter } from "../frameovalgeometry";
import { useStampIntegration } from "../../lib/useStampIntegration";
import { Suspense } from "react";
import { FaArrowLeft } from "react-icons/fa";

export const dynamic = "force-dynamic";







const ZOOM_MAP: Record<number, number> = {
    10: 375,
    17: 375,
    20: 775,
    30: 575,
    40: 475,
    50: 375,
    60: 275,
    70: 225,
    80: 225,
    90: 175,
    100: 150,
    110: 125,
};


export default function Ovalstamp() {
    const [activeTab, setActiveTab] = useState<"text" | "frame" | "graphic" | "clipart">("text");
    const [lines, setLines] = useState<Line[]>([]);
    const {
        designUUID,
        sessionToken,
        customerId,
        articleId,
        variant,
        width,
        height,
        design,
        loading,
        maxLines,
        hasDate,
        datePosition,
        stampDateWidth,
        stampDateHeight,
        orderNumber,
        articleName,
        inkColor,
        housingColor,
        returnUrl,
    } = useStampIntegration();
    const [frame, setFrame] = useState<FrameConfig>({
        strength: 1,
        outerStrength: 1,
        innerStrength: 1,

        outerType: "single",
        innerType: "single",

        outerStyle: "round",
        innerStyle: "round",

        shape: "oval",

        outerEnabled: false,
        innerEnabled: false,
        innerOffset: 6,
        radius: 5,
    });


    const [graphicImage, setGraphicImage] = useState<StampImage | null>(null);
    const [clipartImage, setClipartImage] = useState<StampImage | null>(null);
    const [isPreview, setIsPreview] = useState(false);
    const [showError, setShowError] = useState(false);
    const [topRound, setTopRound] = useState<Line>(() => ({
        ...createEmptyLine(),
        angleOffset: 0,
        radiusOffset: 0,
    }));
    const [bottomRound, setBottomRound] = useState<Line>(() => ({
        ...createEmptyLine(),
        angleOffset: 0,
        radiusOffset: 0,
    }));




    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);

    const MIN_ZOOM = 25;
    const [maxZoom, setMaxZoom] = useState(775);
    const STEP = 25;
    const [zoom, setZoom] = useState(100);
    const scale = zoom / 100;

    const MM_TO_PX = 96 / 25.4;
    const MM_PX = MM_TO_PX;
    const LINE_GAP = 3;
    const ONE_MM_PX = MM_TO_PX;
    const DATE_SAFE = 1 * MM_TO_PX;

    const [saving, setSaving] = useState(false);
    const RULER = 36;
    // default to round 15x15 mm stamp
    const [stampMM, setStampMM] = useState<{ w: number; h: number }>({
        w: 0,
        h: 0,
    });
    const DATE_W = (stampDateWidth ?? 0) * MM_TO_PX;
    const DATE_H = (stampDateHeight ?? 0) * MM_TO_PX;

    useEffect(() => {
        if (width && height) {
            setStampMM({
                w: width,
                h: height, // keep round equal
            });
        }
    }, [width, height]);


    const CANVAS_W = stampMM.w * MM_TO_PX;
    const CANVAS_H = stampMM.h * MM_TO_PX;
    const STAMP_W = CANVAS_W;
    const STAMP_H = CANVAS_H;
    // keep SVG/canvas exactly the stamp size (no extra margins)
    const BASE_W = CANVAS_W;
    const BASE_H = CANVAS_H;
    const scaledW = CANVAS_W * scale;
    const scaledH = CANVAS_H * scale;

    // ruler ticks in millimeters (1mm per tick)
    const H_TICKS = Math.max(1, Math.round(stampMM.w));
    const V_TICKS = Math.max(1, Math.round(stampMM.h));

    const getDefaultFontSizeByWidth = (width: number) => {
        if (width <= 40) return "6pt";
        return "12";
    };

    useEffect(() => {
        if (!stampMM.w) return;

        const defaultSize = getDefaultFontSizeByWidth(stampMM.w);

        // Standard text lines
        setLines(prev =>
            prev.map(line => ({
                ...line,
                size: line.size === "Auto" ? defaultSize : line.size,
            }))
        );

        // Top circular text
        setTopRound(prev => ({
            ...prev,
            size: prev.size === "Auto" ? defaultSize : prev.size,
        }));

        // Bottom circular text
        setBottomRound(prev => ({
            ...prev,
            size: prev.size === "Auto" ? defaultSize : prev.size,
        }));

    }, [stampMM.w]);

    function tabClass(tab: string) {
        return `lg:rounded-[10px] md:rounded-[8px] rounded-[6px] lg:py-[10px] md:py-[8px] py-[4px]
     border border-blue-900 transition md:text-[16px] text-[14px]
   ${activeTab === tab
                ? "bg-blue-900 text-white"
                : "bg-white text-blue-900 "}`;
    }



    useEffect(() => { /* placeholder for mount logic */ }, []);

    const getColorLabel = (color?: string | null) => {
        switch (color) {
            case "blau":
                return "Blau";
            case "rot":
                return "Rot";
            case "grün":
                return "Grün";
            case "violett":
                return "Violett";
            case "schwarz":
                return "Schwarz";
            default:
                return "-";
        }
    };
    const inkLabel = getColorLabel(inkColor);
    const housingLabel = getColorLabel(housingColor);

    const handlePrintPDF = () => {
        if (!svgRef.current) return;

        const svg = svgRef.current;

        const serializer = new XMLSerializer();
        const svgString = serializer.serializeToString(svg);

        const blob = new Blob([svgString], {
            type: "image/svg+xml;charset=utf-8",
        });

        const url = URL.createObjectURL(blob);
        const img = new window.Image();

        img.onload = () => {

            /* ================= HIGH RESOLUTION RENDER ================= */

            const DPI = 300;
            const MM_TO_INCH = 1 / 25.4;

            const stampWmm = width ?? 40;
            const stampHmm = height ?? 20;

            const printWidthPx = stampWmm * MM_TO_INCH * DPI;
            const printHeightPx = stampHmm * MM_TO_INCH * DPI;

            const canvas = document.createElement("canvas");
            canvas.width = printWidthPx;
            canvas.height = printHeightPx;

            const ctx = canvas.getContext("2d");
            if (!ctx) return;

            ctx.clearRect(0, 0, canvas.width, canvas.height);

            /* ===== SHAPE CLIPPING ===== */

            if (frame.shape === "round") {
                ctx.beginPath();
                ctx.arc(
                    printWidthPx / 2,
                    printHeightPx / 2,
                    printWidthPx / 2,
                    0,
                    Math.PI * 2
                );
                ctx.closePath();
                ctx.clip();
            }

            if (frame.shape === "oval") {
                ctx.beginPath();
                ctx.ellipse(
                    printWidthPx / 2,
                    printHeightPx / 2,
                    printWidthPx / 2,
                    printHeightPx / 2,
                    0,
                    0,
                    Math.PI * 2
                );
                ctx.closePath();
                ctx.clip();
            }

            ctx.drawImage(img, 0, 0, printWidthPx, printHeightPx);

            /* ===== WATERMARK INSIDE CANVAS ===== */

            ctx.save();

            ctx.globalAlpha = 0.25; // transparency
            ctx.fillStyle = "#999";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";

            ctx.font = `${printWidthPx / 5}px Arial`;

            ctx.translate(printWidthPx / 2, printHeightPx / 2);
            ctx.rotate(-Math.PI / 0);

            ctx.fillText("PREVIEW", 0, 0);

            ctx.restore();

            const imgData = canvas.toDataURL("image/png", 1.0);

            /* ================= PDF ================= */

            const pdf = new jsPDF("p", "mm", "a4");

            /* ===== HEADER ===== */

            pdf.setFontSize(28);

            // First text
            pdf.setTextColor(132, 180, 0);
            const text1 = "Stempel";
            const x1 = 20;
            const y = 20;

            pdf.text(text1, x1, y);

            // Calculate width
            const textWidth = pdf.getTextWidth(text1);

            // Space between texts
            const gap = 3;

            // Second text
            pdf.setTextColor(40, 60, 90);
            pdf.text("direkt vom Hersteller", x1 + textWidth + gap, y);

            pdf.setFontSize(10);
            pdf.setTextColor(60, 60, 60);
            pdf.text("Markenstempel von Trodat, Colop und modico", 20, 27);

            pdf.setTextColor(132, 180, 0);
            pdf.text("stempelfactory.de", 170, 20);

            /* ===== TITLE ===== */

            pdf.setFontSize(16);
            pdf.setTextColor(0, 0, 0);
            pdf.text("Korrekturabzug", 20, 45);

            /* ===== PRODUCT INFO ===== */

            pdf.setFontSize(11);

            pdf.text(articleName || "", 20, 65);

            pdf.text(
                `max. Abdruckgröße: ${width ?? "-"} x ${height ?? "-"} mm`,
                20,
                72
            );

            pdf.text(`Art.Nr.: ${orderNumber || ""}`, 20, 79);
            pdf.text(`Produktfarbe: ${housingLabel}`, 20, 86);
            pdf.text(`Abdruckfarbe: ${inkLabel}`, 20, 93);

            /* ===== STAMP PREVIEW ===== */

            const pageWidth = pdf.internal.pageSize.getWidth();

            const stampX = (pageWidth - stampWmm) / 2;
            const stampY = 110;

            // pdf.setFillColor(170, 170, 170);

            // /* ===== GREY BACKGROUND SHAPE ===== */

            // if (frame.shape === "round") {
            //     pdf.circle(
            //         stampX + stampWmm / 2,
            //         stampY + stampHmm / 2,
            //         stampWmm / 2 + 3,
            //         "F"
            //     );
            // }

            // if (frame.shape === "oval") {
            //     pdf.ellipse(
            //         stampX + stampWmm / 2,
            //         stampY + stampHmm / 2,
            //         stampWmm / 2 + 3,
            //         stampHmm / 2 + 3,
            //         "F"
            //     );
            // }

            /* ===== STAMP IMAGE ===== */

            pdf.addImage(
                imgData,
                "PNG",
                stampX,
                stampY,
                stampWmm,
                stampHmm
            );

            /* ===== FOOTER ===== */
            pdf.setTextColor(0, 0, 0);
            pdf.setFontSize(10);
            pdf.setFontSize(10);
            pdf.setFontSize(10);

            pdf.text(
                "Dieses Layout ist korrekt (Datum, Unterschrift): ______________________________",
                20,
                180
            );

            pdf.text(
                `Erstellt am ${new Date().toLocaleString()}`,
                20,
                188
            );

            // pdf.text(
            //     `Benutzername: ${customerId ?? "guest"}`,
            //     20,
            //     198
            // );

            pdf.text(
                "Organisation: Stempelfactory",
                20,
                205
            );

            pdf.save("stamp-proof.pdf");

            URL.revokeObjectURL(url);
        };

        img.src = url;
    };

    const handleSaveAndReturn = async () => {
        if (!sessionToken || !svgRef.current) return;

        setSaving(true);

        try {
            const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

            /* ================= PREVIEW GENERATION ================= */

            const generatePreview = (): Promise<string> => {
                return new Promise((resolve, reject) => {
                    try {
                        const svgElement = svgRef.current!;
                        const serializer = new XMLSerializer();
                        const svgString = serializer.serializeToString(svgElement);

                        const blob = new Blob([svgString], { type: "image/svg+xml" });
                        const url = URL.createObjectURL(blob);

                        const img = new window.Image();

                        img.onload = () => {
                            try {
                                const DPI = 300;
                                const MM_TO_INCH = 1 / 25.4;

                                const printWidthPx = stampMM.w * MM_TO_INCH * DPI;
                                const printHeightPx = stampMM.h * MM_TO_INCH * DPI;

                                const canvas = document.createElement("canvas");
                                canvas.width = printWidthPx;
                                canvas.height = printHeightPx;

                                const ctx = canvas.getContext("2d");
                                if (!ctx) throw new Error("Canvas context failed");

                                ctx.clearRect(0, 0, canvas.width, canvas.height);

                                ctx.setTransform(
                                    printWidthPx / STAMP_W,
                                    0,
                                    0,
                                    printHeightPx / STAMP_H,
                                    0,
                                    0
                                );

                                ctx.drawImage(img, 0, 0);

                                const previewBase64 = canvas.toDataURL("image/png", 1.0);

                                URL.revokeObjectURL(url);
                                resolve(previewBase64);
                            } catch (err) {
                                reject(err);
                            }
                        };

                        img.onerror = reject;
                        img.src = url;
                    } catch (error) {
                        reject(error);
                    }
                });
            };

            const previewBase64 = await generatePreview();

            /* ================= BASE64 → FILE ================= */

            const base64ToFile = (base64: string, filename: string) => {
                const arr = base64.split(",");
                const mime = arr[0].match(/:(.*?);/)?.[1] || "image/png";
                const bstr = atob(arr[1]);
                const u8arr = new Uint8Array(bstr.length);

                for (let i = 0; i < bstr.length; i++) {
                    u8arr[i] = bstr.charCodeAt(i);
                }

                return new File([u8arr], filename, { type: mime });
            };

            const previewFile = base64ToFile(previewBase64, "preview.png");


            const pdf = new jsPDF("l", "mm", [stampMM.w, stampMM.h]);

            pdf.addImage(
                previewBase64,
                "PNG",
                0,
                0,
                stampMM.w,
                stampMM.h
            );

            const pdfBlob = pdf.output("blob");

            const designFile = new File(
                [pdfBlob],
                "design.pdf",
                { type: "application/pdf" }
            );


            /* ================= DESIGN DATA ================= */

            const designData = {
                meta: {
                    widthMM: stampMM.w,
                    heightMM: stampMM.h,
                    zoom,
                },
                textLines: lines,
                topRound,
                bottomRound,
                frame,
                graphic: graphicImage,
                clipart: clipartImage,
            };

            /* ================= FORM DATA ================= */

            const formData = new FormData();

            formData.append("designUUID", designUUID || crypto.randomUUID());
            formData.append("sessionToken", sessionToken);
            formData.append("articleId", String(articleId));
            formData.append("variantId", String(variant));
            formData.append("shapeId", frame.shape); // dynamic shape
            formData.append("customerId", String(customerId || ""));
            formData.append(
                "canvas",
                JSON.stringify({
                    widthMM: stampMM.w,
                    heightMM: stampMM.h,
                })
            );

            formData.append("designData", JSON.stringify(designData));
            formData.append("previewImage", previewFile);
            formData.append("designFile", designFile);

            /* ================= API CALL ================= */

            const response = await fetch(`${baseUrl}/api/stamps/save`, {
                method: "POST",
                body: formData, // ❌ DO NOT SET JSON HEADER
            });

            if (!response.ok) {
                throw new Error("Failed to save stamp");
            }

            const result = await response.json();

            console.log("Saved successfully:", result);

            if (returnUrl) {
                const finalReturnUrl = new URL(returnUrl, window.location.origin);
                finalReturnUrl.searchParams.set("designUUID", result.designUUID || designUUID);
                finalReturnUrl.searchParams.set("ordernumber", orderNumber || "");
                finalReturnUrl.searchParams.set("layoutLink", result.previewUrl || "");
                window.location.href = finalReturnUrl.toString();
            } else {
                window.location.href = "https://stage5610.stempelfactory.de/checkout/cart";
            }

            // Optional: redirect or return
            // router.push("/cart");

        } catch (err) {
            console.error("Save failed:", err);
        } finally {
            setSaving(false);
        }
    };


    const isOverlapping = (
        left: number,
        right: number,
        top: number,
        bottom: number,
        area: { x: number; y: number; w: number; h: number }
    ) => {
        return !(
            right < area.x ||
            left > area.x + area.w ||
            bottom < area.y ||
            top > area.y + area.h
        );
    };

    // --- Drag handling (text + images) ---
    const dragRef = useRef<{ type: "text" | "image"; index?: number } | null>(null);
    const svgRef = useRef<SVGSVGElement | null>(null);


    const startDragText = (e: React.MouseEvent, index: number) => {
        dragRef.current = { type: "text", index };
    };

    const startDragImage = (e: React.MouseEvent) => {
        dragRef.current = { type: "image" };
    };

    useEffect(() => {
        const handleMove = (e: MouseEvent) => {
            if (!dragRef.current) return;

            const svg = document.querySelector("svg");
            if (!svg) return;

            const rect = svg.getBoundingClientRect();
            const x = (e.clientX - rect.left) / scale;
            const y = (e.clientY - rect.top) / scale;

            if (dragRef.current?.type === "text") {
                const index = dragRef.current.index;
                if (index === undefined) return;

                setLines(prev => {
                    if (!prev[index]) return prev;
                    const copy = [...prev];
                    copy[index] = { ...copy[index], x: x - STAMP_W / 2, y: y - STAMP_H / 2 };
                    return copy;
                });
            }

            if (dragRef.current.type === "image") {
                setGraphicImage(img => img && ({ ...img, x: x - img.width / 2, y: y - img.height / 2 }));
                setClipartImage(img => img && ({ ...img, x: x - img.width / 2, y: y - img.height / 2 }));
            }
        };

        const handleUp = () => { dragRef.current = null; };

        window.addEventListener("mousemove", handleMove);
        window.addEventListener("mouseup", handleUp);
        return () => {
            window.removeEventListener("mousemove", handleMove);
            window.removeEventListener("mouseup", handleUp);
        };
    }, [scale, STAMP_W, STAMP_H]);

    useEffect(() => {
        if (!stampMM.w || !BASE_W) return;

        let newMax = 375;

        if (stampMM.w >= 60) newMax = 175;
        if (stampMM.w <= 20) newMax = 935;

        // On mobile, cap zoom so stamp fits screen width
        const isMobile = window.innerWidth < 768;
        if (isMobile) {
            const containerWidth = window.innerWidth - 80; // 80px for ruler + padding
            const fitZoom = Math.floor((containerWidth / BASE_W) * 100);
            newMax = Math.min(newMax, Math.max(fitZoom, MIN_ZOOM));
        }

        setMaxZoom(newMax);

        setZoom(prev => {
            const clamped = Math.min(prev, newMax);
            if (isMobile) {
                // default to fit zoom on mobile
                const containerWidth = window.innerWidth - 80;
                const fitZoom = Math.floor((containerWidth / BASE_W) * 100);
                return Math.max(Math.min(fitZoom, newMax), MIN_ZOOM);
            }
            return Math.max(clamped, MIN_ZOOM);
        });

    }, [stampMM.w, BASE_W]);

    useEffect(() => {
        if (!BASE_W) return;

        const handleResize = () => {
            if (window.innerWidth >= 768) return;

            const containerWidth = window.innerWidth - 80;
            const fitZoom = Math.max(
                Math.floor((containerWidth / BASE_W) * 100),
                MIN_ZOOM
            );

            setMaxZoom(fitZoom);
            setZoom(fitZoom);
        };

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, [BASE_W]);



    useEffect(() => {
        if (maxLines) {
            setLines(
                Array.from({ length: maxLines }, () => createEmptyLine())
            );
        }
    }, [maxLines]);


    const frameGeo = getFrameGeometry(frame, STAMP_W);


    // frame inner edge (real safe boundary)
    const SAFE_LIMIT = frameGeo.outerInnerEdge - ONE_MM_PX;

    let isTopInvalid = false;
    let isBottomInvalid = false;
    // let hasInvalidStandardText = false;

    if (topRound.text) {
        const textRadius =
            frameGeo.ringCenter + (topRound.radiusOffset || 0);

        isTopInvalid = textRadius > SAFE_LIMIT;
    }

    if (bottomRound.text) {
        const textRadius =
            frameGeo.ringCenter + (bottomRound.radiusOffset || 0);

        isBottomInvalid = textRadius > SAFE_LIMIT;
    }

    const getDateArea = () => {
        if (!hasDate || !DATE_W || !DATE_H) return null;

        const y = STAMP_H / 2 - DATE_H / 2;

        let x = 0;

        if (datePosition === "left") {
            x = STAMP_W * 0.2 - DATE_W / 2;
        }

        if (datePosition === "center") {
            x = STAMP_W / 2 - DATE_W / 2;
        }

        if (datePosition === "right") {
            x = STAMP_W * 0.8 - DATE_W / 2;
        }


        return { x, y, w: DATE_W, h: DATE_H };
    };

    const dateArea = getDateArea();

    const isInsideDateArea = (
        textX: number,
        textY: number,
        textWidth: number,
        textHeight: number
    ) => {
        if (!dateArea) return false;

        const left = textX - textWidth / 2;
        const right = textX + textWidth / 2;
        const top = textY - textHeight;
        const bottom = textY;

        return !(
            right < dateArea.x ||
            left > dateArea.x + dateArea.w ||
            bottom < dateArea.y ||
            top > dateArea.y + dateArea.h
        );
    };


    const isOutsideSafeEllipse = (
        left: number,
        right: number,
        top: number,
        bottom: number
    ) => {
        const cx = STAMP_W / 2;
        const cy = STAMP_H / 2;

        const rx = STAMP_W / 2 - ONE_MM_PX;
        const ry = STAMP_H / 2 - ONE_MM_PX;

        const points = [
            { x: left, y: top },
            { x: right, y: top },
            { x: left, y: bottom },
            { x: right, y: bottom },
        ];

        return points.some(p => {
            const dx = p.x - cx;
            const dy = p.y - cy;

            return (dx * dx) / (rx * rx) + (dy * dy) / (ry * ry) > 1;
        });
    };
    const isAnyStandardTextInvalid = (() => {

        const visibleLines = lines.filter(l => l.text?.trim());
        if (!visibleLines.length) return null;

        let topLines: Line[] = [];
        let bottomLines: Line[] = [];

        // ✅ SAME SPLIT AS ROUND
        if (dateArea) {
            const topCount = Math.ceil(visibleLines.length / 2);
            topLines = visibleLines.slice(0, topCount);
            bottomLines = visibleLines.slice(topCount);
        } else {
            topLines = visibleLines;
        }

        const TEXT_VERTICAL_PADDING = 5;

        const safeCenterY = STAMP_H / 2;

        // ===== HEIGHT CALC =====
        const calcHeight = (group: Line[]) => {
            const heights = group.map(line => {
                const size =
                    line.size === "Auto"
                        ? getAutoFontSize(line.text, CANVAS_W)
                        : parseFloat(line.size);

                const m = measureTextMetrics(line.text, size, line.font.family);
                return m.ascent + m.descent;
            });

            return heights.reduce((s, h) => s + h, 0) +
                (group.length - 1) * TEXT_VERTICAL_PADDING;
        };

        const topHeight = calcHeight(topLines);

        let topStartY;
        let bottomStartY;

        // ✅ DATE LOGIC SAME AS ROUND
        if (dateArea) {
            topStartY = dateArea.y - DATE_SAFE - topHeight;
            bottomStartY = dateArea.y + dateArea.h + DATE_SAFE;
        } else {
            const totalHeight = calcHeight(visibleLines);

            topStartY = safeCenterY - totalHeight / 2;
            bottomStartY = topStartY + calcHeight(topLines) + TEXT_VERTICAL_PADDING;
        }

    })();

    const getInkColor = (color?: string | null) => {
        switch (color) {
            case "blau/rot":
                return {
                    main: "#0000FF", // blue
                    date: "#FF0000"  // red
                };

            case "blau":
                return { main: "#0000FF", date: "#0000FF" };

            case "rot":
                return { main: "#FF0000", date: "#FF0000" };

            case "grün":
                return { main: "#009A85", date: "#009A85" };

            case "violett":
                return { main: "#CC66CC", date: "#CC66CC" };

            case "schwarz":
                return { main: "#000000", date: "#000000" };

            default:
                return { main: "#000000", date: "#000000" };
        }
    };

    const { main: STAMP_COLOR, date: DATE_COLOR } = getInkColor(inkColor);
    useEffect(() => {
        if (!STAMP_COLOR) return;

        setFrame(prev => ({
            ...prev,
            frameColor: STAMP_COLOR
        }));

    }, [STAMP_COLOR]);

    const [storedReferrer] = useState(() => {
        if (typeof window === "undefined") return null;

        // Check URL params first
        const params = new URLSearchParams(window.location.search);
        const paramUrl = params.get("returnUrl") || params.get("return_url") || params.get("redirect");
        if (paramUrl) return decodeURIComponent(paramUrl);

        // Store sessionStorage on first load so it survives re-renders
        const stored = sessionStorage.getItem("stampReturnUrl");
        if (stored) return stored;

        // Capture referrer if it's from the shop (not the configurator itself)
        const referrer = document.referrer;
        const currentHost = window.location.hostname;

        if (referrer && !referrer.includes(window.location.pathname)) {
            sessionStorage.setItem("stampReturnUrl", referrer);
            return referrer;
        }

        return null;
    });

    const handleBackToShop = () => {
        const confirmLeave = confirm(
            "Ihr aktuelles Design wird nicht gespeichert. Möchten Sie fortfahren?"
        );

        if (!confirmLeave) return;

        // Clear stored URL after using it
        sessionStorage.removeItem("stampReturnUrl");

        if (storedReferrer) {
            window.location.href = storedReferrer;
            return;
        }

        if (returnUrl) {
            window.location.href = returnUrl;
            return;
        }

        window.history.back();
    };


    const imageOverlapsDate = (() => {
        const img = graphicImage || clipartImage;
        if (!img || !dateArea) return false;
        const DATE_SAFE = 1 * MM_TO_PX;

        return (
            img.x + img.width > dateArea.x - DATE_SAFE &&
            img.x < dateArea.x + dateArea.w + DATE_SAFE &&
            img.y + img.height > dateArea.y - DATE_SAFE &&
            img.y < dateArea.y + dateArea.h + DATE_SAFE
        );
    })();
    const checkStandardTextInvalid = () => {
        const visibleLines = lines.filter(l => l.text?.trim());
        if (!visibleLines.length) return false;

        const TEXT_VERTICAL_PADDING = 5;

        let currentY = STAMP_H / 2;

        for (let line of visibleLines) {
            const fontSizePx =
                line.size === "Auto"
                    ? getAutoFontSize(line.text, CANVAS_W)
                    : parseFloat(line.size);

            const metrics = measureTextMetrics(
                line.text,
                fontSizePx,
                line.font.family
            );

            const textHeight = metrics.ascent + metrics.descent;

            let y = currentY + metrics.ascent + line.y;

            const textWidth = measureTextWidth(
                line.text,
                fontSizePx,
                line.font.family
            );

            const TEXT_SAFE_PADDING = ONE_MM_PX;

            const textX =
                line.align === "left"
                    ? STAMP_W / 2 - (STAMP_W / 2 - TEXT_SAFE_PADDING) + line.x
                    : line.align === "center"
                        ? STAMP_W / 2 + line.x
                        : STAMP_W / 2 + (STAMP_W / 2 - TEXT_SAFE_PADDING) + line.x;

            const textLeft =
                line.align === "left"
                    ? textX
                    : line.align === "center"
                        ? textX - textWidth / 2
                        : textX - textWidth;

            const textRight = textLeft + textWidth;
            const textTop = y - textHeight;
            const textBottom = y;

            const overlapsDate =
                dateArea &&
                isOverlapping(
                    textLeft,
                    textRight,
                    textTop,
                    textBottom,
                    dateArea
                );

            const isInvalid =
                isOutsideSafeEllipse(
                    textLeft,
                    textRight,
                    textTop,
                    textBottom
                ) || overlapsDate;

            if (isInvalid) return true;

            currentY += textHeight + TEXT_VERTICAL_PADDING;
        }

        return false;
    };

    const textOverlapsDate = (() => {
        if (!dateArea) return false;
        const visibleLines = lines.filter(l => l.text?.trim());
        if (!visibleLines.length) return false;

        const TEXT_VERTICAL_PADDING = 5;
        const fontSizes = visibleLines.map(line =>
            line.size === "Auto" ? getAutoFontSize(line.text, CANVAS_W) : parseFloat(line.size)
        );
        const metricsList = visibleLines.map((line, i) =>
            measureTextMetrics(line.text, fontSizes[i], line.font.family)
        );
        const heights = metricsList.map(m => m.ascent + m.descent);
        const totalHeight = heights.reduce((sum, h) => sum + h, 0) + (visibleLines.length - 1) * TEXT_VERTICAL_PADDING;

        const geometry = getFrameGeometry(frame, STAMP_W);
        const stampCenterY = STAMP_H / 2;
        let safeTop = 0, safeBottom = STAMP_H;
        if (frame.outerEnabled || frame.innerEnabled) {
            safeTop = stampCenterY - geometry.outerInnerEdge;
            safeBottom = stampCenterY + geometry.outerInnerEdge;
        }
        const safeCenterY = (safeTop + safeBottom) / 2;
        let currentY = safeCenterY - totalHeight / 2;

        for (let i = 0; i < visibleLines.length; i++) {
            const line = visibleLines[i];
            const metrics = metricsList[i];
            const textHeight = heights[i];
            const fontSizePx = fontSizes[i];

            let y = currentY + metrics.ascent;
            y += line.y || 0;

            const textWidth = measureTextWidth(line.text, fontSizePx, line.font.family);
            const TEXT_SAFE_PADDING = ONE_MM_PX;

            const textX =
                line.align === "left"
                    ? STAMP_W / 2 - (STAMP_W / 2 - TEXT_SAFE_PADDING) + line.x
                    : line.align === "center"
                        ? STAMP_W / 2 + line.x
                        : STAMP_W / 2 + (STAMP_W / 2 - TEXT_SAFE_PADDING) + line.x;

            // Match render logic: push text away from date area
            const isBlocked = isInsideDateArea(textX, y, textWidth, textHeight);
            // if (isBlocked && dateArea) {
            //     if (y < STAMP_H / 2) {
            //         y = dateArea.y - 4;
            //     } else {
            //         y = dateArea.y + dateArea.h + textHeight + 4;
            //     }
            // }

            // Check 1mm distance from date border
            const left = textX - textWidth / 2;
            const right = textX + textWidth / 2;
            const top = y - textHeight;
            const bottom = y;

            const tooClose = !(
                right < dateArea.x - DATE_SAFE ||
                left > dateArea.x + dateArea.w + DATE_SAFE ||
                bottom < dateArea.y - DATE_SAFE ||
                top > dateArea.y + dateArea.h + DATE_SAFE
            );

            if (tooClose) return true;
            currentY += textHeight + TEXT_VERTICAL_PADDING;
        }

        return false;
    })();

    const isStampEmpty =
        !lines.some(l => l.text?.trim()) &&
        !topRound?.text?.trim() &&
        !bottomRound?.text?.trim() &&
        !graphicImage &&
        !clipartImage &&
        !frame.outerEnabled &&
        !frame.innerEnabled;

    // REPLACE WITH:
    const hasError =
        isTopInvalid ||
        isBottomInvalid ||
        checkStandardTextInvalid() ||
        imageOverlapsDate ||
        textOverlapsDate;

    const handleWeiter = () => {
        if (isStampEmpty) return;

        if (hasError) {
            setShowError(true); // ✅ custom modal trigger
            return;
        }

        setIsPreview(true);
    };




    return (
        <>

            {showError && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
                    <div className="bg-white p-3 rounded-lg shadow-lg text-center">
                        <p className=" font-semibold mb-4">
                            Bitte zuerst den Fehler beheben.
                        </p>
                        <button
                            onClick={() => setShowError(false)}
                            className="bg-blue-900 text-white px-3 py-1 rounded text-[12px]"
                        >
                            OK
                        </button>
                    </div>
                </div>
            )}

            {!isPreview ? (
                // ✅ EDITOR SCREEN
                <div className="">
                    {/* YOUR FULL EXISTING UI */}
                </div>
            ) : (
                // ✅ PREVIEW SCREEN
                <div className="mx-auto max-w-4xl py-10 text-center">
                    <div>
                        <h1 className="lg:text-[30px] md:text-[30px] text-[18px] w-full  
                    font-medium text-blue-900 md:mb-4  leading-[100%] w-[50%]">{articleName}
                        </h1>
                    </div>



                    <h2 className="text-2xl font-bold mb-6">
                        Vorschau
                    </h2>

                    {/* PREVIEW CANVAS */}
                    <div className="inline-block ">
                        <svg
                            width={BASE_W + 4}
                            height={BASE_H + 4}
                            viewBox={`-2 -2 ${BASE_W + 4} ${BASE_H + 4}`}
                            dangerouslySetInnerHTML={{
                                __html: svgRef.current?.innerHTML || ""
                            }}
                        />
                    </div>
                    <h1 className="text-red-400">Bitte überprüfen Sie Ihr Layout sorgfältig.</h1>

                    {/* BUTTONS */}
                    <div className="flex justify-center gap-4 mt-6">
                        <button
                            onClick={() => setIsPreview(false)}
                            className="bg-gray-400 text-white px-6 py-2 rounded"
                        >
                            ← Back
                        </button>

                        <button
                            onClick={handleSaveAndReturn}
                            disabled={saving}
                            className={`px-6 w-[200px] rounded flex items-center justify-center gap-2
    ${saving ? "bg-green-700 text-white cursor-not-allowed" : "bg-green-700 text-white"}`}
                        >
                            {saving ? (
                                <>
                                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>

                                </>
                            ) : (
                                "Zur Karte hinzufügen"
                            )}
                        </button>
                    </div>

                </div>
            )}
            <Suspense fallback={<div></div>}>
                <div className={`${isPreview ? "pointer-events-none opacity-0" : ""} mx-auto lg:w-5xl xl:w-6xl md:w-3xl sm:px-3 px-3 md:px-4 lg:px-8 xl:px-8 pt-[40px] pb-20  h-full `}>
                    <div className="flex flex-col  gap-5 ">
                        <div className="flex justify-between items-center w-full ">
                            <button
                                onClick={handleBackToShop}
                                className="bg-gray-200 text-blue-900 px-3 lg:py-3 md:py-3 py-3
                                lg:text-[16px] md:text-[14px] text-[12px] rounded-full w-fit
                                flex items-center gap-2">
                                <FaArrowLeft className="text-[16px]" />

                            </button>
                            <div className=" mt-3 md:mt-0  flex-col  gap-2 flex xl:flex-row h-fit">
                                <button
                                    onClick={handlePrintPDF}
                                    className="bg-blue-900 text-white px-4 lg:py-2 md:py-2 py-1
                                 lg:text-[16px] md:text-[14px] text-[12px] rounded-lg md:ml-0 w-fit">

                                    Stempel drucken (PDF)
                                </button>
                                {/* <button
                                    disabled={saving}
                                    onClick={handleSaveAndReturn}
                                    className="bg-green-700 text-white px-7 lg:py-2 md:py-2 py-1 rounded-lg md:ml-0
                                flex items-center justify-center gap-2 lg:text-[16px] md:text-[14px] text-[12px]
                                disabled:opacity-60 disabled:cursor-not-allowed w-fit">
                                    {saving ? (
                                        <>
                                            <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>

                                        </>
                                    ) : (
                                        "Speichern und beenden"
                                    )}
                                </button> */}
                                {!isStampEmpty && (
                                    <button
                                        onClick={handleWeiter}
                                        className="bg-blue-900 text-white px-6 py-2 rounded-lg"
                                    >
                                        Weiter
                                    </button>
                                )}
                            </div>
                        </div>
                        <h1 className="lg:text-[30px] md:text-[30px] text-[18px] w-full mb-7
                    font-medium text-blue-900 md:mb-4  leading-[100%] w-[50%]">{articleName}
                        </h1>


                    </div>

                    {/* <div className="flex gap-6 items-center mb-6">

                    <div>
                        <label className="text-sm font-medium block mb-1">
                            Width (mm)
                        </label>
                        <select
                            value={stampMM.w}
                            onChange={(e) =>
                                setStampMM(prev => ({
                                    ...prev,
                                    w: Number(e.target.value),
                                }))
                            }
                            className="border border-gray-300 px-3 py-2 rounded"
                        >
                            {OVAL_WIDTHS.map(w => (
                                <option key={w} value={w}>
                                    {w} mm
                                </option>
                            ))}
                        </select>
                    </div>


                    <div>
                        <label className="text-sm font-medium block mb-1">
                            Height (mm)
                        </label>
                        <select
                            value={stampMM.h}
                            onChange={(e) =>
                                setStampMM(prev => ({
                                    ...prev,
                                    h: Number(e.target.value),
                                }))
                            }
                            className="border border-gray-300 px-3 py-2 rounded"
                        >
                            {OVAL_HEIGHTS.map(h => (
                                <option key={h} value={h}>
                                    {h} mm
                                </option>
                            ))}
                        </select>
                    </div>

                </div> */}


                    <div className=" items-start gap-4 ">
                        <div className="relative w-full md:px-0 lg:px-0 px-6 ">
                            <div className="flex md:flex-row  flex-col gap-4 lg:gap-0 justify-between px-3">
                                <div className="relative">
                                    {/* Top ruler */}
                                    <div className="relative ml-3" style={{ width: `${CANVAS_W * scale}px` }}>
                                        <div className="flex h-full items-end ">
                                            {Array.from({ length: H_TICKS + 1 }).map((_, i) => (
                                                <div key={i} className="relative" style={{ width: `${MM_PX * scale}px` }}>
                                                    <div className={`mx-auto bg-black ${i % 10 === 0 ? "h-4 w-[1px]" : i % 5 === 0 ? "h-3 w-[1px]" : "h-2 w-[1px]"}`} />
                                                    {i % 10 === 0 && (<div className="absolute -top-4 left-1/2 -translate-x-1/2 text-xs">{i}</div>)}
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="flex mt-3">
                                        {/* Left ruler */}
                                        <div className="relative" style={{ height: `${CANVAS_H * scale}px` }}>
                                            <div className="flex flex-col">
                                                {Array.from({ length: V_TICKS + 1 }).map((_, i) => (
                                                    <div key={i} className="relative" style={{ height: `${MM_PX * scale}px` }}>
                                                        <div className={`mx-auto bg-black ${i % 10 === 0 ? "w-4 h-[1px]" : i % 5 === 0 ? "w-3 h-[1px]" : "w-2 h-[1px]"}`} />
                                                        {i % 10 === 0 && (<div className="absolute -top-2 -left-4 text-xs">{i}</div>)}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Canvas */}
                                        <div style={{ width: scaledW, height: scaledH, position: "relative" }}>
                                            <div style={{ transform: `scale(${scale})`, transformOrigin: "top left", position: "absolute", top: 0, left: 0 }}>
                                                {(() => {

                                                    const cx = STAMP_W / 2;
                                                    const cy = STAMP_H / 2;
                                                    const outerRadius = Math.min(STAMP_W, STAMP_H) / 2;
                                                    const INNER_PADDING = 9;
                                                    const baseRadius = outerRadius - INNER_PADDING;

                                                    const FIXED_PADDING = 4;

                                                    const getAdjustedRadius = (
                                                        text: string,
                                                        fontSize: number,
                                                        fontFamily: string
                                                    ) => {
                                                        const metrics = measureTextMetrics(text, fontSize, fontFamily);
                                                        const textHeight = metrics.ascent + metrics.descent;

                                                        const baseRadius = Math.min(STAMP_W, STAMP_H) / 2;

                                                        const outerStroke = frame.outerEnabled ? frame.strength : 0;
                                                        const innerStroke = frame.innerEnabled ? frame.strength * 0.6 : 0;
                                                        const gap = frame.innerEnabled ? frame.innerOffset : 0;

                                                        // OUTER FRAME
                                                        const outerR = baseRadius - outerStroke / 2;
                                                        const outerInnerEdge = outerR - outerStroke / 2;

                                                        // INNER FRAME
                                                        let innerOuterEdge = outerInnerEdge - 7; // default breathing space

                                                        if (frame.innerEnabled) {
                                                            const innerR =
                                                                outerInnerEdge
                                                                - gap
                                                                - innerStroke / 2;

                                                            innerOuterEdge = innerR + innerStroke / 2;
                                                        }

                                                        const safeRingCenter =
                                                            (outerInnerEdge + innerOuterEdge) / 2;

                                                        const EXTRA_GAP = 3;

                                                        return safeRingCenter - textHeight / 2 - EXTRA_GAP;

                                                    };

                                                    const stroke = 0.3;
                                                    const SAFE_PADDING = 0.5;

                                                    const safeRx =
                                                        STAMP_W / 2 -

                                                        SAFE_PADDING;

                                                    const safeRy =
                                                        STAMP_H / 2 -

                                                        SAFE_PADDING;


                                                    const getCircularTextHeight = () => {
                                                        const heights = [];

                                                        if (topRound.text) {
                                                            const fontSize =
                                                                topRound.size === "Auto"
                                                                    ? getCircularAutoFontSize(topRound.text, STAMP_W / 2, topRound.font.family)
                                                                    : parseFloat(topRound.size);

                                                            const metrics = measureTextMetrics(
                                                                topRound.text,
                                                                fontSize,
                                                                topRound.font.family
                                                            );

                                                            heights.push(metrics.ascent + metrics.descent);
                                                        }

                                                        if (bottomRound.text) {
                                                            const fontSize =
                                                                bottomRound.size === "Auto"
                                                                    ? getCircularAutoFontSize(bottomRound.text, STAMP_W / 2, bottomRound.font.family)
                                                                    : parseFloat(bottomRound.size);

                                                            const metrics = measureTextMetrics(
                                                                bottomRound.text,
                                                                fontSize,
                                                                bottomRound.font.family
                                                            );

                                                            heights.push(metrics.ascent + metrics.descent);
                                                        }

                                                        return heights.length ? Math.max(...heights) : 0;
                                                    };

                                                    const circularTextHeight = getCircularTextHeight();


                                                    return (
                                                        <svg ref={svgRef} width={BASE_W} height={BASE_H} preserveAspectRatio="xMinYMin" >
                                                            {/* ================= DEFINITIONS ================= */}
                                                            {(frame.shape === "round" || frame.shape === "oval") && (
                                                                <defs>
                                                                    <clipPath id="stampClip">
                                                                        {frame.shape === "round" ? (
                                                                            <circle
                                                                                cx={STAMP_W / 2}
                                                                                cy={STAMP_H / 2}
                                                                                r={Math.min(STAMP_W, STAMP_H) / 2}
                                                                            />
                                                                        ) : (
                                                                            <ellipse
                                                                                cx={STAMP_W / 2}
                                                                                cy={STAMP_H / 2}
                                                                                rx={safeRx}
                                                                                ry={safeRy}
                                                                            />
                                                                        )}
                                                                    </clipPath>
                                                                </defs>
                                                            )}


                                                            {/* ================= BACKGROUND ================= */}
                                                            {/* BACKGROUND */}

                                                            {frame.shape === "round" && (
                                                                <circle
                                                                    cx={STAMP_W / 2}
                                                                    cy={STAMP_H / 2}
                                                                    r={Math.min(STAMP_W, STAMP_H) / 2}
                                                                    fill="white"
                                                                    stroke="#FF0000"
                                                                    strokeWidth={0.1}
                                                                />
                                                            )}

                                                            {frame.shape === "oval" && (
                                                                <ellipse
                                                                    cx={STAMP_W / 2}
                                                                    cy={STAMP_H / 2}
                                                                    rx={safeRx}
                                                                    ry={safeRy}
                                                                    fill="white"
                                                                    stroke="#FF0000"
                                                                    strokeWidth={stroke}
                                                                />
                                                            )}

                                                            {frame.shape === "square" && (
                                                                <rect
                                                                    x="0"
                                                                    y="0"
                                                                    width={STAMP_W}
                                                                    height={STAMP_H}
                                                                    fill="white"
                                                                    stroke="#FF0000"
                                                                    strokeWidth={0.1}
                                                                />
                                                            )}


                                                            {/* ================= FRAME ================= */}


                                                            <StampFrame
                                                                frame={frame}
                                                                STAMP_W={STAMP_W}
                                                                STAMP_H={STAMP_H}
                                                                textHeight={circularTextHeight}
                                                                color={STAMP_COLOR}
                                                            />


                                                            {dateArea && (
                                                                <>
                                                                    <rect
                                                                        x={dateArea.x}
                                                                        y={dateArea.y}
                                                                        width={dateArea.w}
                                                                        height={dateArea.h}
                                                                        stroke="#FF0000"
                                                                        strokeWidth="0.1"
                                                                        fill="white"

                                                                    />

                                                                    <text
                                                                        x={dateArea.x + dateArea.w / 2}
                                                                        y={dateArea.y + dateArea.h / 2}
                                                                        textAnchor="middle"
                                                                        dominantBaseline="middle"
                                                                        fontSize={dateArea.h * 0.2}
                                                                        fontFamily="Arial"
                                                                        fontWeight="medium"
                                                                        fill={DATE_COLOR}
                                                                    >
                                                                        02.02.2025
                                                                    </text>
                                                                </>
                                                            )}
                                                            {/* ================= CLIPPED CONTENT ================= */}
                                                            {mounted && (
                                                                <g clipPath={(frame.shape === "round" || frame.shape === "oval") ? "url(#stampClip)" : undefined}>


                                                                    {/* -------- TOP ROUND TEXT -------- */}
                                                                    {topRound.text && (() => {
                                                                        const fontSize =
                                                                            topRound.size === "Auto"
                                                                                ? getCircularAutoFontSize(topRound.text, baseRadius, topRound.font.family)
                                                                                : parseFloat(topRound.size);

                                                                        const radius = getAdjustedRadius(
                                                                            topRound.text,
                                                                            fontSize,
                                                                            topRound.font.family
                                                                        );
                                                                        const ring = getOvalRingCenter(frame, STAMP_W, STAMP_H);
                                                                        // ===== 1mm VALIDATION =====
                                                                        const textRx = ring.safeRx + (topRound.radiusOffset || 0);
                                                                        const textRy = ring.safeRy + (topRound.radiusOffset || 0);

                                                                        const outerRx = STAMP_W / 2;
                                                                        const outerRy = STAMP_H / 2;

                                                                        const gapX = outerRx - textRx;
                                                                        const gapY = outerRy - textRy;

                                                                        const minGap = Math.min(gapX, gapY);



                                                                        const rx = ring.safeRx;
                                                                        const ry = ring.safeRy;

                                                                        return (
                                                                            <OvalText
                                                                                text={topRound.text}
                                                                                cx={cx}
                                                                                cy={cy}
                                                                                rx={ring.safeRx}
                                                                                ry={ring.safeRy}
                                                                                fontSize={fontSize}
                                                                                fontFamily={topRound.font.family}
                                                                                bold={topRound.bold}
                                                                                italic={topRound.italic}
                                                                                letterSpacing={topRound.letterSpacing}
                                                                                position="top"
                                                                                align={topRound.align}
                                                                                angleOffset={topRound.angleOffset || 0}
                                                                                radiusOffset={topRound.radiusOffset || 0}
                                                                                fill={isTopInvalid ? "red" : STAMP_COLOR}
                                                                            />


                                                                        );
                                                                    })()}




                                                                    {/* -------- BOTTOM ROUND TEXT -------- */}
                                                                    {bottomRound.text && (() => {
                                                                        const fontSize =
                                                                            bottomRound.size === "Auto"
                                                                                ? getCircularAutoFontSize(bottomRound.text, baseRadius, bottomRound.font.family)
                                                                                : parseFloat(bottomRound.size);

                                                                        const radius = getAdjustedRadius(
                                                                            bottomRound.text,
                                                                            fontSize,
                                                                            bottomRound.font.family
                                                                        );
                                                                        const ring = getOvalRingCenter(frame, STAMP_W, STAMP_H);
                                                                        const textRx = ring.safeRx + (bottomRound.radiusOffset || 0);
                                                                        const textRy = ring.safeRy + (bottomRound.radiusOffset || 0);

                                                                        const outerRx = STAMP_W / 2;
                                                                        const outerRy = STAMP_H / 2;

                                                                        const gapX = outerRx - textRx;
                                                                        const gapY = outerRy - textRy;

                                                                        const minGap = Math.min(gapX, gapY);



                                                                        const rx = ring.safeRx;
                                                                        const ry = ring.safeRy;

                                                                        return (
                                                                            <OvalText
                                                                                text={bottomRound.text}
                                                                                cx={cx}
                                                                                cy={cy}
                                                                                rx={ring.safeRx}
                                                                                ry={ring.safeRy}
                                                                                fontSize={fontSize}
                                                                                fontFamily={bottomRound.font.family}
                                                                                bold={bottomRound.bold}
                                                                                italic={bottomRound.italic}
                                                                                letterSpacing={bottomRound.letterSpacing}
                                                                                position="bottom"
                                                                                align={bottomRound.align}
                                                                                angleOffset={bottomRound.angleOffset || 0}
                                                                                radiusOffset={bottomRound.radiusOffset || 0}
                                                                                fill={isBottomInvalid ? "red" : STAMP_COLOR}
                                                                            />
                                                                        );
                                                                    })()}



                                                                    {/* -------- STANDARD TEXT -------- */}
                                                                    {(() => {

                                                                        const visibleLines = lines.filter(l => l.text?.trim());
                                                                        if (!visibleLines.length) return null;

                                                                        let topLines: Line[] = [];
                                                                        let bottomLines: Line[] = [];

                                                                        // ✅ SAME AS ROUND
                                                                        if (dateArea) {
                                                                            const topCount = Math.ceil(visibleLines.length / 2);
                                                                            topLines = visibleLines.slice(0, topCount);
                                                                            bottomLines = visibleLines.slice(topCount);
                                                                        } else {
                                                                            topLines = visibleLines;
                                                                        }

                                                                        const TEXT_VERTICAL_PADDING = 5;
                                                                        const safeCenterY = STAMP_H / 2;

                                                                        const calcHeight = (group: Line[]) => {
                                                                            const heights = group.map(line => {
                                                                                const size =
                                                                                    line.size === "Auto"
                                                                                        ? getAutoFontSize(line.text, CANVAS_W)
                                                                                        : parseFloat(line.size);

                                                                                const m = measureTextMetrics(line.text, size, line.font.family);
                                                                                return m.ascent + m.descent;
                                                                            });

                                                                            return heights.reduce((s, h) => s + h, 0) +
                                                                                (group.length - 1) * TEXT_VERTICAL_PADDING;
                                                                        };

                                                                        const topHeight = calcHeight(topLines);

                                                                        let topStartY;
                                                                        let bottomStartY;

                                                                        if (dateArea) {
                                                                            topStartY = dateArea.y - DATE_SAFE - topHeight;
                                                                            bottomStartY = dateArea.y + dateArea.h + DATE_SAFE;
                                                                        } else {
                                                                            const totalHeight = calcHeight(visibleLines);

                                                                            topStartY = safeCenterY - totalHeight / 2;
                                                                            bottomStartY = topStartY + calcHeight(topLines) + TEXT_VERTICAL_PADDING;
                                                                        }

                                                                        const renderGroup = (group: Line[], startY: number, offsetIndex: number) => {

                                                                            let currentY = startY;
                                                                            let hasInvalidStandardText = false;

                                                                            return group.map((line, i) => {

                                                                                const fontSizePx =
                                                                                    line.size === "Auto"
                                                                                        ? getAutoFontSize(line.text, CANVAS_W)
                                                                                        : parseFloat(line.size);

                                                                                const metrics = measureTextMetrics(
                                                                                    line.text,
                                                                                    fontSizePx,
                                                                                    line.font.family
                                                                                );

                                                                                const textHeight = metrics.ascent + metrics.descent;

                                                                                let y = currentY + metrics.ascent + line.y;

                                                                                const textWidth = measureTextWidth(
                                                                                    line.text,
                                                                                    fontSizePx,
                                                                                    line.font.family
                                                                                );

                                                                                const TEXT_SAFE_PADDING = ONE_MM_PX;

                                                                                // ✅ ROUND SAME POSITIONING
                                                                                const textX =
                                                                                    line.align === "left"
                                                                                        ? STAMP_W / 2 - (STAMP_W / 2 - TEXT_SAFE_PADDING) + line.x
                                                                                        : line.align === "center"
                                                                                            ? STAMP_W / 2 + line.x
                                                                                            : STAMP_W / 2 + (STAMP_W / 2 - TEXT_SAFE_PADDING) + line.x;

                                                                                // DATE BLOCK AVOID
                                                                                const isBlocked = isInsideDateArea(
                                                                                    textX,
                                                                                    y,
                                                                                    textWidth,
                                                                                    textHeight
                                                                                );

                                                                                // if (isBlocked && dateArea) {
                                                                                //     if (y < STAMP_H / 2) {
                                                                                //         y = dateArea.y - 4;
                                                                                //     } else {
                                                                                //         y = dateArea.y + dateArea.h + textHeight + 4;
                                                                                //     }
                                                                                // }

                                                                                const textLeft =
                                                                                    line.align === "left"
                                                                                        ? textX
                                                                                        : line.align === "center"
                                                                                            ? textX - textWidth / 2
                                                                                            : textX - textWidth;

                                                                                const textRight = textLeft + textWidth;
                                                                                const textTop = y - textHeight;
                                                                                const textBottom = y;
                                                                                const overlapsDate = dateArea && !(
                                                                                    textRight < dateArea.x ||
                                                                                    textLeft > dateArea.x + dateArea.w ||
                                                                                    textBottom < dateArea.y ||
                                                                                    textTop > dateArea.y + dateArea.h
                                                                                );

                                                                                const isInvalid =
                                                                                    isOutsideSafeEllipse(
                                                                                        textLeft,
                                                                                        textRight,
                                                                                        textTop,
                                                                                        textBottom
                                                                                    ) || overlapsDate;
                                                                                    

                                                                                // if (isInvalid) {
                                                                                //     hasInvalidStandardText = true;
                                                                                // }

                                                                                currentY += textHeight + TEXT_VERTICAL_PADDING;

                                                                                return (
                                                                                    <g key={offsetIndex + i} onMouseDown={(e) => startDragText(e, offsetIndex + i)}>

                                                                                        {line.inverted && (
                                                                                            <rect
                                                                                                x={textX - textWidth / 2 - line.invertPadding}
                                                                                                y={y - textHeight - line.invertPadding}
                                                                                                width={textWidth + line.invertPadding * 2}
                                                                                                height={textHeight + line.invertPadding * 2}
                                                                                                fill={STAMP_COLOR}
                                                                                            />
                                                                                        )}

                                                                                        <text
                                                                                            x={textX}
                                                                                            y={y}
                                                                                            textAnchor={
                                                                                                line.align === "left"
                                                                                                    ? "start"
                                                                                                    : line.align === "center"
                                                                                                        ? "middle"
                                                                                                        : "end"
                                                                                            }
                                                                                            fontSize={fontSizePx}
                                                                                            fontWeight={line.bold ? "bold" : "normal"}
                                                                                            fontStyle={line.italic ? "italic" : "normal"}
                                                                                            fontFamily={line.font.family}
                                                                                            letterSpacing={line.letterSpacing}
                                                                                            textDecoration={line.underline ? "underline" : "none"}
                                                                                            fill={
                                                                                                line.inverted
                                                                                                    ? "white"
                                                                                                    : isInvalid
                                                                                                        ? "red"
                                                                                                        : STAMP_COLOR
                                                                                            }
                                                                                        >
                                                                                            {line.text}
                                                                                        </text>

                                                                                    </g>
                                                                                );
                                                                            });
                                                                        };

                                                                        return (
                                                                            <>
                                                                                {renderGroup(topLines, topStartY, 0)}
                                                                                {renderGroup(bottomLines, bottomStartY, topLines.length)}
                                                                            </>
                                                                        );

                                                                    })()}


                                                                    {/* -------- IMAGE -------- */}
                                                                    {(graphicImage || clipartImage) && (
                                                                        <image
                                                                            href={(graphicImage || clipartImage)!.src}
                                                                            x={(graphicImage || clipartImage)!.x}
                                                                            y={(graphicImage || clipartImage)!.y}
                                                                            width={(graphicImage || clipartImage)!.width}
                                                                            height={(graphicImage || clipartImage)!.height}
                                                                            preserveAspectRatio="xMidYMid meet"
                                                                            onMouseDown={startDragImage}
                                                                            style={{ cursor: "move" }}
                                                                        />
                                                                    )}

                                                                </g>
                                                            )}
                                                        </svg>


                                                    );

                                                })()}
                                            </div>
                                        </div>
                                    </div>

                                    {(isTopInvalid ) && (
                                        <div className="text-red-600 mt-3 font-semibold text-center">
                                            Bitte halten Sie mindestens 1 mm Abstand zum Rand ein.
                                        </div>
                                    )}

                                      {( isBottomInvalid ) && (
                                        <div className="text-red-600 mt-3 font-semibold text-center">
                                            Bitte halten Sie mindestens 1 mm Abstand zum Rand ein.
                                        </div>
                                    )}
                                      {(checkStandardTextInvalid()) && (
                                        <div className="text-red-600 mt-3 font-semibold text-center">
                                            Bitte halten Sie mindestens 1 mm Abstand zum Rand ein.
                                        </div>
                                    )}
                                      {(imageOverlapsDate) && (
                                        <div className="text-red-600 mt-3 font-semibold text-center">
                                            Bitte halten Sie mindestens 1 mm Abstand zum Rand ein.
                                        </div>
                                    )}
                                      {( textOverlapsDate) && (
                                        <div className="text-red-600 mt-3 font-semibold text-center">
                                            Bitte halten Sie mindestens 1 mm Abstand zum Rand ein.
                                        </div>
                                    )}
                                      
                                </div>

                            </div>
                            <div className="flex md:gap-4 gap-2 items-center lg:pl-10 mt-5   ">
                                <button
                                    onClick={() =>
                                        setZoom(z => Math.max(z - STEP, MIN_ZOOM))
                                    }
                                    className="border border-gray-800 rounded-[5px] lg:w-[50px] lg:h-[50px] md:w-[40px] md:h-[40px] w-[30px] h-[30px] flex justify-center"
                                >
                                    <Image
                                        src="/assets/Linear/Essentional, UI/Minus Circle.svg"
                                        alt="zoom out"
                                        width={24}
                                        height={24}
                                        className="lg:w-[24px] md:w-[22px] w-[18px]" />
                                </button>

                                <button
                                    onClick={() => setZoom(100)}
                                    className="border border-gray-800 rounded-[5px] lg:w-[50px] lg:h-[50px] md:w-[40px] md:h-[40px] w-[30px] h-[30px]
                                                 lg:text-[16px] md:text-[14px] text-[12px]"
                                >
                                    1:1
                                </button>

                                <h1 className="md:min-w-[60px] text-center md:text-[16px] text-[14px] font-medium">
                                    {zoom}%
                                </h1>

                                <button
                                    onClick={() => setZoom(maxZoom)}
                                    className="border border-gray-800 rounded-[5px] lg:w-[50px] lg:h-[50px] md:w-[40px] md:h-[40px] w-[30px] h-[30px]
                                                 lg:text-[16px] md:text-[14px] text-[12px]"
                                >
                                    MAX
                                </button>
                                <button
                                    onClick={() =>
                                        setZoom(z => Math.min(z + STEP, maxZoom))
                                    }
                                    className="border border-gray-800 rounded-[5px] lg:w-[50px] lg:h-[50px] md:w-[40px] md:h-[40px] w-[30px] h-[30px]
                                                 flex justify-center"
                                >
                                    <Image
                                        src="/assets/Linear/Essentional, UI/Add Circle.svg"
                                        alt="zoom in"
                                        width={24}
                                        height={24}
                                        className="lg:w-[24px] md:w-[22px] w-[18px]" />
                                </button>



                            </div>

                            <div className="mt-[40px] ">
                                <div className="flex gap-3">
                                    <button onClick={() => setActiveTab("text")} className={`${tabClass("text")} w-[100px]`}>Text</button>
                                    <button onClick={() => setActiveTab("frame")} className={`${tabClass("frame")} w-[150px]`}>Rahmen</button>
                                    <button onClick={() => setActiveTab("graphic")} className={`${tabClass("graphic")} w-[150px]`}>Grafik / Logo</button>
                                    <button onClick={() => setActiveTab("clipart")} className={`${tabClass("clipart")} w-[150px]`}>Clipart</button>
                                </div>

                                <div className="mt-4 h-[520px]">
                                    {activeTab === "text" && (
                                        <TextPanel
                                            lines={lines}
                                            setLines={setLines}
                                            topRound={topRound}
                                            setTopRound={setTopRound}
                                            bottomRound={bottomRound}
                                            setBottomRound={setBottomRound}
                                            CANVAS_W={CANVAS_W}
                                            STAMP_W={STAMP_W}
                                            STAMP_H={STAMP_H}
                                            stampImage={graphicImage || clipartImage}
                                            hasDate={hasDate}
                                            datePosition={datePosition} />

                                    )}

                                    {activeTab === "frame" && <FramePanel frame={frame} setFrame={setFrame} />}

                                    {activeTab === "graphic" && (
                                        <GraphicPanel
                                            lines={lines}
                                            stampImage={graphicImage}
                                            setStampImage={setGraphicImage}
                                            onSelect={(img) => { setClipartImage(null); setGraphicImage(img); }}
                                            STAMP_W={STAMP_W}
                                            STAMP_H={STAMP_H}
                                            frame={frame}
                                            stampColor={STAMP_COLOR}
                                            dateArea={dateArea}
                                        />
                                    )}

                                    {activeTab === "clipart" && (
                                        <ClipartPanel
                                            stampImage={clipartImage}
                                            setStampImage={setClipartImage}
                                            clearGraphic={() => setGraphicImage(null)}
                                            STAMP_W={STAMP_W}
                                            STAMP_H={STAMP_H}
                                            frame={frame}
                                            stampColor={STAMP_COLOR}
                                            dateArea={dateArea}
                                        />
                                    )}
                                </div>
                            </div>
                        </div>


                    </div>
                </div>
            </Suspense>
        </>
    );
}



