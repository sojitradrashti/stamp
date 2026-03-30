"use client"

import jsPDF from "jspdf";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { FaBold, FaCaretDown, FaCopy, FaItalic, FaUnderline } from "react-icons/fa";
import { MdFormatAlignCenter, MdFormatAlignLeft, MdFormatAlignRight } from "react-icons/md";
import { useStampIntegration } from "../../lib/useStampIntegration";
import { FaArrowLeft } from "react-icons/fa";
import CanvasRuler from "../canvasruler";





const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
const FONTS: FontOption[] = [
    {
        name: "Americana [Fett]",
        css: "font-serif font-bold",
        family: "serif",
    },
    {
        name: "Arial [Fett] [Kursiv]",
        css: "font-sans font-bold italic",
        family: "Arial",
    },
    {
        name: "Arnold Böcklin No.2",
        css: "font-[fantasy]",
        family: "fantasy",
    },
    {
        name: "Broadway [Fett]",
        css: "font-bold",
        family: "Broadway",
    },
    {
        name: "Comic Sans [Fett]",
        css: "font-[Comic_Sans_MS] font-bold",
        family: "Comic Sans MS",
    },
    {
        name: "Compliment",
        css: "font-cursive",
        family: "cursive",
    },
    {
        name: "Data Seventy",
        css: "font-mono",
        family: "monospace",
    },
    {
        name: "English 157",
        css: "font-cursive italic",
        family: "cursive",
    },
    {
        name: "Enviro",
        css: "font-sans",
        family: "sans-serif",
    },
    {
        name: "Equinox",
        css: "font-bold",
        family: "sans-serif",
    },
    {
        name: "Expresso",
        css: "font-bold",
        family: "sans-serif",
    },
    {
        name: "Felt Tip Roman",
        css: "font-cursive",
        family: "cursive",
    },
    {
        name: "Friz Quadrata",
        css: "font-serif",
        family: "serif",
    },
    {
        name: "Handel Gothic",
        css: "font-bold",
        family: "sans-serif",
    },
    {
        name: "Hobo",
        css: "font-cursive",
        family: "cursive",
    },
    {
        name: "Isabelle Layne",
        css: "font-serif",
        family: "serif",
    },
    {
        name: "Lifehack",
        css: "font-cursive",
        family: "cursive",
    },
    {
        name: "Moonflower",
        css: "font-mono uppercase tracking-widest",
        family: "monospace",
    },
    {
        name: "Onyx",
        css: "font-bold",
        family: "sans-serif",
    },
    {
        name: "Script Bold",
        css: "font-cursive font-bold",
        family: "cursive",
    },
    {
        name: "Souvenir Gothic",
        css: "font-sans",
        family: "sans-serif",
    },
    {
        name: "Times New Roman [Fett] [Kursiv]",
        css: "font-serif font-bold italic",
        family: "Times New Roman",
    },
    {
        name: "VAG Rundschrift [Fett]",
        css: "font-sans font-bold",
        family: "sans-serif",
    },
    {
        name: "Verdana [Fett] [Kursiv]",
        css: "font-[Verdana] font-bold italic",
        family: "Verdana",
    },
    {
        name: "Wittenberger Fraktur [Fett]",
        css: "font-cursive font-bold",
        family: "cursive",
    },
];


const FONT_SIZES = [
    // 6 to 12 (0.5 step)
    ...Array.from({ length: 13 }, (_, i) => (6 + i * 0.5).toFixed(1))
        .map(n => `${parseFloat(n)}pt`),

    // 13 to 196 (1 step)
    ...Array.from({ length: 184 }, (_, i) => `${13 + i}pt`)
];

const CLIPART_DATA = {
    Blumen: [
        "/assets/clipart/flowers-1.svg",
        "/assets/clipart/flowers-2.svg",
        "/assets/clipart/flowers-3.svg",
        "/assets/clipart/flowers-4.svg",
        "/assets/clipart/flowers-5.svg",
        "/assets/clipart/flowers-6.svg",
    ],
    Funny: [
        "/assets/clipart/comic-1.svg",
        "/assets/clipart/comic-2.svg",
        "/assets/clipart/comic-3.svg",
        "/assets/clipart/comic-4.svg",
        "/assets/clipart/comic-5.svg",
        "/assets/clipart/comic-6.svg",
        "/assets/clipart/comic-7.svg",
        "/assets/clipart/comic-8.svg",
        "/assets/clipart/comic-9.svg",
        "/assets/clipart/comic-10.svg",


    ],
    Einhorn: [
        "/assets/clipart/unicorn-1.svg",
        "/assets/clipart/unicorn-2.svg",
        "/assets/clipart/unicorn-3.svg",
    ],
    Halloween: [
        "/assets/clipart/halloween-1.svg",
        "/assets/clipart/halloween-2.svg",
        "/assets/clipart/halloween-3.svg",
    ],
    Exlibris: [
        "/assets/clipart/bookplate-1.svg",
        "/assets/clipart/bookplate-2.svg",
        "/assets/clipart/bookplate-3.svg",
        "/assets/clipart/bookplate-5.svg",
        "/assets/clipart/bookplate-6.svg",

    ],
    Geocaching: [
        "/assets/clipart/geocaching-1.svg",
        "/assets/clipart/geocaching-2.svg",
        "/assets/clipart/geocaching-3.svg",
        "/assets/clipart/geocaching-4.svg",
        "/assets/clipart/geocaching-5.svg",
        "/assets/clipart/geocaching-6.svg",
        "/assets/clipart/geocaching-7.svg",
        "/assets/clipart/geocaching-8.svg",
        "/assets/clipart/geocaching-9.svg",
    ],

} as const;



type ClipartCategory = keyof typeof CLIPART_DATA;



type FontOption = {
    name: string;
    css: string;
    family: string;
};
type Line = {
    text: string;
    font: FontOption;
    size: string; // "Auto" | "24pt" etc
    bold: boolean;
    italic: boolean;
    underline: boolean;
    inverted: boolean;
    invertPadding: number;
    align: "left" | "center" | "right" | "top" | "bottom";
    verticalAlign: "top" | "center" | "bottom";
    letterSpacing: number; // WIDTH control
    x: number; // horizontal position
    y: number; // vertical position
};
type FrameConfig = {
    enabled: boolean;
    strength: number;
    type: | "single" | "double" | "outline-thick" | "inline-thick";

    style: "round" | "dash" | "dot" | "mix";
    shape: "square" | "round";
    pages: "single" | "double" | "all";
    radius: number;
    frameColor?: string;
};


type StampImage = {
    src: string;
    width: number;
    height: number;
    x: number;
    y: number;
};



const createEmptyLine = (): Line => ({
    text: "",
    font: FONTS[0],
    size: "12pt",
    bold: false,
    italic: false,
    underline: false,
    inverted: false,
    invertPadding: 0,
    align: "center",
    verticalAlign: "center",
    letterSpacing: 0,
    x: 0,
    y: 0,
});
const MIN_INVERT_PADDING = 0;
const MAX_INVERT_PADDING = 2;
const LINE_GAP_PX = 4;

function clamp(value: number, min: number, max: number) {
    return Math.max(min, Math.min(max, value));
}



const WIDTH_OPTIONS = [
    10, 20, 30, 40, 50, 60, 70, 80, 100, 110, 120, 130,
];

const HEIGHT_OPTIONS = [
    10, 15, 20, 30, 40, 50, 60, 70, 80, 90, 100,
];



export default function SquareStamp() {


    const [activeTab, setActiveTab] = useState<"text" | "frame" | "graphic" | "clipart">("text");
    const [lines, setLines] = useState<Line[]>([]);

    const [mounted, setMounted] = useState(false);
    const [frame, setFrame] = useState<FrameConfig>({
        enabled: false,
        strength: 0.2,
        type: "single",
        style: "round",
        shape: "square",
        pages: "single",
        radius: 2,
    });

    const [graphicImage, setGraphicImage] = useState<StampImage | null>(null);
    const [clipartImage, setClipartImage] = useState<StampImage | null>(null);
    const [initialDesign, setInitialDesign] = useState<any>(null);
    const [isPreview, setIsPreview] = useState(false);
    const [showError, setShowError] = useState(false);

    const dragRef = useRef<{
        type: "text" | "image";
        index?: number;
        startX?: number;
        startY?: number;
    } | null>(null);


    useEffect(() => {
        setMounted(true);
    }, []);

    const MIN_ZOOM = 25;
    const STEP = 25;
    const [maxZoom, setMaxZoom] = useState(375);


    // Base sizes
    const MM_TO_PX = 96 / 25.4;
    const MM_PX = MM_TO_PX;
    const ONE_MM_PX = MM_TO_PX; // 1mm safety margin

    const [stampWidthMM, setStampWidthMM] = useState(0);
    const [stampHeightMM, setStampHeightMM] = useState(0);
    const H_TICKS = Math.max(2, Math.round(stampWidthMM));
    const V_TICKS = Math.max(1, Math.round(stampHeightMM));


    const CANVAS_W = stampWidthMM * MM_TO_PX;
    const CANVAS_H = stampHeightMM * MM_TO_PX;
    const BASE_W = stampWidthMM * MM_TO_PX;
    const BASE_H = stampHeightMM * MM_TO_PX;
    const STAMP_W = BASE_W;
    const STAMP_H = BASE_H;

    const [zoom, setZoom] = useState<number>(100);
    const scale = zoom / 100;

    const svgRef = useRef<SVGSVGElement | null>(null);
    const [saving, setSaving] = useState(false);
    const scaledW = BASE_W * scale;
    const scaledH = BASE_H * scale;
    const TEXT_SAFE_PADDING = 2;






    function tabClass(tab: string) {
        return `lg:rounded-[10px] md:rounded-[8px] rounded-[6px] lg:py-[10px] md:py-[8px] py-[4px]
     border border-blue-900 transition md:text-[16px] text-[14px]
   ${activeTab === tab
                ? "bg-blue-900 text-white"
                : "bg-white text-blue-900 "}`;
    }

    const getBaseY = (
        line: Line,
        fontSize: number,
        totalTextHeight: number,
        textAreaStartY: number,
        textAreaHeight: number
    ) => {
        switch (line.verticalAlign) {
            case "top":
                return textAreaStartY;

            case "center":
                return textAreaStartY + (textAreaHeight - totalTextHeight) / 2;

            case "bottom":
                return textAreaStartY + textAreaHeight - totalTextHeight;

            default:
                return 0;
        }
    };



    const {
        designUUID,
        sessionToken,
        customerId,
        articleId,
        variant,
        width,
        height,
        maxLines,
        design,
        loading,
        datePosition,
        hasDate,
        stampDateWidth,
        stampDateHeight,
        articleName,
        orderNumber,
        inkColor,
        housingColor,
        returnUrl,


    } = useStampIntegration();

    const DATE_W = stampDateWidth
        ? stampDateWidth * MM_TO_PX
        : 0;

    const DATE_H = stampDateHeight
        ? stampDateHeight * MM_TO_PX
        : 0;

    const dateArea =
        hasDate && DATE_W && DATE_H
            ? (() => {
                let x = 0;
                let y = 0;

                if (datePosition === "left") {
                    x = 0;
                    y = STAMP_H / 2 - DATE_H / 2;
                }

                if (datePosition === "right") {
                    x = STAMP_W - DATE_W;
                    y = STAMP_H / 2 - DATE_H / 2;
                }

                if (datePosition === "center") {
                    x = STAMP_W / 2 - DATE_W / 2;
                    y = STAMP_H / 2 - DATE_H / 2;
                }

                if (datePosition === "bottom") {
                    x = STAMP_W / 2 - DATE_W / 2;
                    y = STAMP_H - DATE_H - 2;
                }

                if (datePosition === "top") {
                    x = STAMP_W / 2 - DATE_W / 2;
                    y = 2;
                }

                return {
                    x,
                    y,
                    width: DATE_W,
                    height: DATE_H,
                };
            })()
            : null;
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

    const startDragText = (e: React.MouseEvent, index: number) => {
        e.preventDefault();

        const rect = svgRef.current?.getBoundingClientRect();
        if (!rect) return;

        dragRef.current = {
            type: "text",
            index,
            startX: e.clientX,
            startY: e.clientY,
        };
    };

    const startDragImage = (e: React.MouseEvent) => {
        dragRef.current = { type: "image" };
    };

    const handleMove = (e: React.MouseEvent) => {
        if (!dragRef.current || !svgRef.current) return;

        const rect = svgRef.current.getBoundingClientRect();

        const x = (e.clientX - rect.left) / scale;
        const y = (e.clientY - rect.top) / scale;

        if (x < 0 || y < 0 || x > STAMP_W || y > STAMP_H) {
            return;
        }

        if (dragRef.current.type === "text") {
            const index = dragRef.current.index;
            if (index === undefined) return;

            const dx = (e.clientX - dragRef.current.startX!) / scale;
            const dy = (e.clientY - dragRef.current.startY!) / scale;

            dragRef.current.startX = e.clientX;
            dragRef.current.startY = e.clientY;

            setLines(prev => {
                const copy = [...prev];
                const line = copy[index];

                copy[index] = moveLine(
                    line,
                    dx,
                    dy,
                    CANVAS_W,
                    STAMP_W,
                    STAMP_H,
                    frame
                );

                return copy;
            });
        }

        if (dragRef.current.type === "image") {
            setGraphicImage(img =>
                img && {
                    ...img,
                    x: x - img.width / 2,
                    y: y - img.height / 2,
                }
            );

            setClipartImage(img =>
                img && {
                    ...img,
                    x: x - img.width / 2,
                    y: y - img.height / 2,
                }
            );
        }
    };

    const handleUp = () => {
        dragRef.current = null;
    };

    const handlePrintPDF = () => {

        if (!svgRef.current) return;

        const svg = svgRef.current;

        const serializer = new XMLSerializer();
        const PADDING = 1;
        const clone = svg.cloneNode(true) as SVGSVGElement;
        clone.setAttribute("viewBox", `${-PADDING} ${-PADDING} ${BASE_W + PADDING * 2} ${BASE_H + PADDING * 2}`);
        clone.setAttribute("width", String(BASE_W + PADDING * 2));
        clone.setAttribute("height", String(BASE_H + PADDING * 2));
        clone.style.overflow = "visible";

        const svgString = serializer.serializeToString(clone);

        const blob = new Blob([svgString], {
            type: "image/svg+xml;charset=utf-8",
        });

        const url = URL.createObjectURL(blob);
        const img = new window.Image();

        img.onload = () => {

            /* ================= HIGH RESOLUTION RENDER ================= */

            const DPI = 300;
            const MM_TO_INCH = 1 / 25.4;

            const stampWmm = width ?? 70;
            const stampHmm = height ?? 30;

            // ✅ Add padding to print dimensions too
            const paddingMM = PADDING * (stampWmm / BASE_W);
            const printWidthPx = (stampWmm + paddingMM * 2) * MM_TO_INCH * DPI;
            const printHeightPx = (stampHmm + paddingMM * 2) * MM_TO_INCH * DPI;

            const canvas = document.createElement("canvas");
            canvas.width = printWidthPx;
            canvas.height = printHeightPx;

            const ctx = canvas.getContext("2d");
            if (!ctx) return;

            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, 0, 0, printWidthPx, printHeightPx);
            /* ===== WATERMARK INSIDE CANVAS ===== */

            ctx.save();

            ctx.globalAlpha = 0.25; // transparency
            ctx.fillStyle = "#999";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";

            ctx.font = `${printWidthPx / 7}px Arial`;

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
                `max. Abdruckgröße: ${width ?? "-"} x ${height ?? "-"} mm, ${maxLines ?? ""} Zeilen`,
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

            /* ===== WATERMARK ===== */

            // pdf.setFontSize(60);
            // pdf.setTextColor(200, 200, 200);

            // pdf.text(
            //     "PREVIEW",
            //     pageWidth / 2,
            //     pdf.internal.pageSize.getHeight() / 2,
            //     {
            //         align: "center",
            //         angle: 45
            //     }
            // );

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


    useEffect(() => {
        if (!stampWidthMM || !BASE_W) return;

        // Get the available container width (screen width minus padding)
        const containerWidth = window.innerWidth - 80; // 80px for rulers + padding

        // Calculate zoom that fits stamp within screen
        const fitZoom = Math.floor((containerWidth / BASE_W) * 100);

        let newMax = 375;

        if (stampWidthMM >= 60) {
            newMax = 175;
        }

        if (stampWidthMM <= 20) {
            newMax = 935;
        }

        // On mobile (screen < 768px), cap max zoom to fit screen
        const isMobile = window.innerWidth < 768;
        if (isMobile) {
            newMax = Math.min(newMax, fitZoom);
        }

        setMaxZoom(newMax);

        // On mobile, default zoom to fit screen
        if (isMobile) {
            setZoom(Math.max(fitZoom, 25));
        } else {
            setZoom(prev => Math.min(prev, newMax));
        }

    }, [stampWidthMM, BASE_W]);

    useEffect(() => {
        const handleResize = () => {
            if (!BASE_W) return;

            const isMobile = window.innerWidth < 768;
            if (!isMobile) return;

            const containerWidth = window.innerWidth - 80;
            const fitZoom = Math.floor((containerWidth / BASE_W) * 100);

            setZoom(Math.max(fitZoom, 25));
            setMaxZoom(fitZoom);
        };

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, [BASE_W]);




    const handleSaveAndReturn = async () => {
        if (!sessionToken || saving) return;

        setSaving(true);

        try {
            const svg = svgRef.current;
            if (!svg) return;

            const serializer = new XMLSerializer();
            const PADDING = 4; // px padding to avoid clipping the red border stroke

            // Clone the SVG and adjust viewBox to include overflow
            const clone = svg.cloneNode(true) as SVGSVGElement;
            clone.setAttribute("viewBox", `${-PADDING} ${-PADDING} ${BASE_W + PADDING * 2} ${BASE_H + PADDING * 2}`);
            clone.setAttribute("width", String(BASE_W + PADDING * 2));
            clone.setAttribute("height", String(BASE_H + PADDING * 2));
            clone.removeAttribute("class"); // remove overflow-visible
            const svgString = serializer.serializeToString(clone);

            /* ================= SVG → PNG (HIGH QUALITY) ================= */

            const DPI = 300;
            const MM_TO_INCH = 1 / 25.4;

            const printWidthPx = stampWidthMM * MM_TO_INCH * DPI;
            const printHeightPx = stampHeightMM * MM_TO_INCH * DPI;

            const canvas = document.createElement("canvas");
            canvas.width = printWidthPx;
            canvas.height = printHeightPx;

            const ctx = canvas.getContext("2d");
            if (!ctx) throw new Error("Canvas context failed");

            const blob = new Blob([svgString], { type: "image/svg+xml" });
            const url = URL.createObjectURL(blob);

            const img = new window.Image();

            await new Promise<void>((resolve, reject) => {
                img.onload = () => {
                    const paddedW = BASE_W + PADDING * 2;
                    const paddedH = BASE_H + PADDING * 2;

                    ctx.setTransform(
                        printWidthPx / paddedW,
                        0,
                        0,
                        printHeightPx / paddedH,
                        0,
                        0
                    );

                    ctx.drawImage(img, 0, 0);
                    URL.revokeObjectURL(url);
                    resolve();
                };
                img.onerror = reject;
                img.src = url;
            });

            const previewBase64 = canvas.toDataURL("image/png", 1.0);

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

            /* ================= DESIGN FILE (SVG) ================= */

            /* ================= GENERATE PDF FILE ================= */

            const imgData = canvas.toDataURL("image/png", 1.0);

            const pdf = new jsPDF("l", "mm", [stampWidthMM, stampHeightMM]);

            pdf.addImage(
                imgData,
                "PNG",
                0,
                0,
                stampWidthMM,
                stampHeightMM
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
                    widthMM: stampWidthMM,
                    heightMM: stampHeightMM,
                    widthPX: BASE_W,
                    heightPX: BASE_H,
                    zoom,
                },
                textLines: lines,
                frame: frame.enabled ? frame : null,
                graphic: graphicImage || null,
                clipart: clipartImage || null,
            };
            console.log

            /* ================= FORMDATA ================= */

            const formData = new FormData();

            formData.append("designUUID", designUUID || crypto.randomUUID());
            formData.append("sessionToken", sessionToken);
            formData.append("articleId", String(articleId));
            formData.append("variantId", String(variant));
            formData.append("shapeId", "rectangle");
            formData.append("customerId", String(customerId || ""));

            formData.append("canvas", JSON.stringify({
                widthMM: stampWidthMM,
                heightMM: stampHeightMM,
            }));

            formData.append("designData", JSON.stringify(designData));

            formData.append("previewImage", previewFile);  // FILE
            formData.append("designFile", designFile);     // FILE

            /* ================= API CALL ================= */

            const res = await fetch(`${baseUrl}/api/stamps/save`, {
                method: "POST",
                body: formData, // ❌ NO JSON HEADER
            });

            const data = await res.json();

            if (!res.ok || !data.success) {
                throw new Error(data.message || "Save failed");
            }

            console.log("Saved successfully:", data);

            if (returnUrl) {

                const finalReturnUrl = new URL(returnUrl, window.location.origin);

                finalReturnUrl.searchParams.set("designUUID", data.designUUID || designUUID);

                finalReturnUrl.searchParams.set("ordernumber", orderNumber || "");

                finalReturnUrl.searchParams.set("layoutLink", data.previewUrl || ""); // ✅ ADD THIS

                window.location.href = finalReturnUrl.toString();

            }
            else {
                window.location.href = "https://stage5610.stempelfactory.de/checkout/cart";
            }

            // Optional redirect
            // window.location.href = `${process.env.NEXT_PUBLIC_SHOP_URL}/detail/${articleId}`;

        } catch (err) {
            console.error(err);
            alert("Failed to save design.");
        } finally {
            setSaving(false);
        }
    };


    useEffect(() => {
        if (width && height) {
            setStampWidthMM(width);
            setStampHeightMM(height);
        }
    }, [width, height]);


    useEffect(() => {
        if (design?.designData) {
            const d = design.designData;

            setStampWidthMM(d.meta.widthMM);
            setStampHeightMM(d.meta.heightMM);
            setZoom(
                d.meta.zoom && d.meta.zoom < 10
                    ? d.meta.zoom * 100
                    : d.meta.zoom || 100
            );


            if (d.textLines?.length) {
                setLines(
                    d.textLines.map((l: any) => ({
                        text: l.text,
                        font: FONTS.find(f => f.family === l.fontFamily) || FONTS[0],
                        size:
                            typeof l.size === "number"
                                ? `${l.size}pt`
                                : l.size || "12pt",

                        bold: l.bold,
                        italic: l.italic,
                        underline: l.underline,
                        inverted: l.inverted,
                        invertPadding: l.invertPadding,
                        align: l.align,
                        verticalAlign:
                            l.verticalAlign === "middle" ? "center" : l.verticalAlign,
                        letterSpacing: l.letterSpacing,
                        x: l.x ?? 0,
                        y: l.y ?? 0,

                    }))
                );
            }

            if (d.frame) setFrame(d.frame);
            if (d.graphic) setGraphicImage(d.graphic);
            if (d.clipart) setClipartImage(d.clipart);
        }
    }, [design]);

    useEffect(() => {
        if (maxLines) {
            setLines(
                Array.from({ length: maxLines }, () => createEmptyLine())
            );
        }
    }, [maxLines]);



    // ================= 1MM EDGE VALIDATION =================
    let invalidLines: boolean[] = [];

    if (mounted && lines.length > 0) {

        const visibleLines = lines.filter(l => l.text.trim() !== "");

        const fontSizes = visibleLines.map(line =>
            line.size === "Auto"
                ? getAutoFontSize(line.text, CANVAS_W)
                : parseFloat(line.size)
        );

        const metrics = visibleLines.map((line, i) =>
            measureTextMetrics(line.text, fontSizes[i], line.font.family)
        );

        const textHeights = metrics.map(m => m.height);

        const totalTextHeight =
            textHeights.reduce((s, h) => s + h, 0) +
            Math.max(0, visibleLines.length - 1) * LINE_GAP_PX;

        visibleLines.forEach((line, index) => {

            const fontSizePx = fontSizes[index];
            const m = metrics[index];

            const baseWidth = measureTextWidth(
                line.text,
                fontSizePx,
                line.font.family
            );

            const letterSpacingExtra = (line.text.length - 1) * line.letterSpacing;
            const textWidth = baseWidth + letterSpacingExtra;
            const textHeight = m.height;

            const prevLinesHeight = textHeights
                .slice(0, index)
                .reduce((sum, h) => sum + h + LINE_GAP_PX, 0);


            let yText: number = 0;

            if (hasDate && dateArea && datePosition === "center") {
                const topCount = Math.ceil(visibleLines.length / 2);

                const isTop = index < topCount;

                if (isTop) {
                    // TOP BLOCK
                    let yTop = dateArea.y - ONE_MM_PX;

                    for (let i = topCount - 1; i >= index; i--) {
                        const m = metrics[i];
                        yTop -= m.height;

                        if (i === index) {
                            yText = yTop + m.ascent + line.y;
                            break;
                        }

                        yTop -= LINE_GAP_PX;
                    }
                } else {
                    // BOTTOM BLOCK
                    let yBottom = dateArea.y + dateArea.height + ONE_MM_PX;

                    for (let i = topCount; i <= index; i++) {
                        const m = metrics[i];

                        if (i === index) {
                            yText = yBottom + m.ascent + line.y;
                            break;
                        }

                        yBottom += m.height + LINE_GAP_PX;
                    }
                }
            } else {
                // ✅ NORMAL FLOW (your existing logic)
                switch (line.verticalAlign) {
                    case "top":
                        yText = m.ascent + prevLinesHeight + line.y;
                        break;

                    case "center":
                        yText =
                            (STAMP_H - totalTextHeight) / 2 +
                            prevLinesHeight +
                            m.ascent +
                            line.y;
                        break;

                    case "bottom":
                        yText =
                            STAMP_H - totalTextHeight +
                            prevLinesHeight +
                            m.ascent +
                            line.y;
                        break;
                }
            }

            // Calculate text area boundaries matching the actual render logic
            let textAreaStartX = 0;
            let textAreaWidth = STAMP_W;
            if (hasDate && dateArea) {
                if (datePosition === "right") {
                    textAreaStartX = 0;
                    textAreaWidth = STAMP_W - dateArea.width;
                }
                if (datePosition === "left") {
                    textAreaStartX = dateArea.width;
                    textAreaWidth = STAMP_W - dateArea.width;
                }
            }

            let xBase =
                line.align === "left"
                    ? textAreaStartX + ONE_MM_PX + line.x
                    : line.align === "center"
                        ? textAreaStartX + textAreaWidth / 2 + line.x
                        : textAreaStartX + textAreaWidth + line.x;

            const textLeft =
                line.align === "center"
                    ? xBase - textWidth / 2
                    : line.align === "right"
                        ? xBase - textWidth
                        : xBase;

            const textRight = textLeft + textWidth;
            const textTop = yText - m.ascent;
            const textBottom = yText + m.descent;
            let overlapsDate = false;

            if (hasDate && dateArea) {
                overlapsDate =
                    textRight > dateArea.x &&
                    textLeft < dateArea.x + dateArea.width &&
                    textBottom > dateArea.y &&
                    textTop < dateArea.y + dateArea.height;
            }

            const frameThickness = frame?.enabled
                ? frame.strength +
                (frame.type === "double" ? frame.strength + 1 : 0)
                : 0;

            const safePadding = ONE_MM_PX;

            let safeLeft = textAreaStartX + safePadding;
            let safeRight = textAreaStartX + textAreaWidth - safePadding;
            const safeTop = safePadding;
            const safeBottom = STAMP_H - safePadding;

            invalidLines[index] =
                textLeft < safeLeft ||
                textRight > safeRight ||
                textTop < safeTop ||
                textBottom > safeBottom ||
                overlapsDate;
        });
    }

    // ===== FRAME SAFE WIDTH CALCULATION =====
    let frameStartX = 0;
    let frameStartY = 0;
    let frameWidth = STAMP_W;
    let frameHeight = STAMP_H
    const GAP = 1.2;

    if (hasDate && dateArea) {
        if (datePosition === "left") {
            frameStartX = dateArea.width;
            frameWidth = STAMP_W - dateArea.width;
        }

        if (datePosition === "right") {
            frameStartX = 0;
            frameWidth = STAMP_W - dateArea.width;
        }

        if (datePosition === "top") {
            frameStartY = dateArea.height + GAP;
            frameHeight = STAMP_H - dateArea.height - GAP;
        }

        if (datePosition === "bottom") {
            frameStartY = 0;
            frameHeight = STAMP_H - dateArea.height - GAP;
        }
    }

    const BORDER = 0.1;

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

    // Capture referrer immediately on page load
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
        const DATE_SAFE = ONE_MM_PX;
        return (
            img.x + img.width > dateArea.x - DATE_SAFE &&
            img.x < dateArea.x + dateArea.width + DATE_SAFE &&
            img.y + img.height > dateArea.y - DATE_SAFE &&
            img.y < dateArea.y + dateArea.height + DATE_SAFE
        );
    })();

    const rulerHRef = useRef<HTMLCanvasElement>(null);
    const rulerVRef = useRef<HTMLCanvasElement>(null);
    const drawRulers = useCallback(() => {
        const scale = zoom / 100;

        const isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
        const dpr = isSafari ? 1 : (window.devicePixelRatio || 1);

        const MM_TO_PX_CONST = 96 / 25.4;

        // ===== HORIZONTAL RULER =====
        const hCanvas = rulerHRef.current;
        if (hCanvas && stampWidthMM > 0) {
            const baseW = stampWidthMM * MM_TO_PX_CONST;
            const totalW = Math.ceil(baseW * scale) + 2; // ← +2px buffer so last tick never clips

            const RULER_H = 32;

            hCanvas.style.width = totalW + 'px';
            hCanvas.style.height = RULER_H + 'px';
            hCanvas.width = totalW * dpr;
            hCanvas.height = RULER_H * dpr;

            const ctx = hCanvas.getContext('2d')!;
            ctx.resetTransform();
            if (dpr !== 1) ctx.scale(dpr, dpr);
            ctx.clearRect(0, 0, totalW, RULER_H);

            ctx.strokeStyle = '#1e3a6e';
            ctx.fillStyle = '#1e3a6e';
            ctx.font = '9px -apple-system, system-ui, sans-serif';
            ctx.lineWidth = 1;

            const tickPx = MM_TO_PX_CONST * scale;

            for (let i = 0; i <= stampWidthMM; i++) {
                // ← removed +0.5 offset — it was pushing last tick outside canvas
                const x = Math.round(i * tickPx);
                const tickH = i % 10 === 0 ? 14 : i % 5 === 0 ? 9 : 5;

                ctx.beginPath();
                ctx.moveTo(x, RULER_H);
                ctx.lineTo(x, RULER_H - tickH);
                ctx.stroke();

                if (i % 10 === 0 && i > 0) {
                    const label = String(i);
                    const labelW = ctx.measureText(label).width;
                    const isNearEnd = x + labelW / 2 > totalW - 4;

                    ctx.textAlign = isNearEnd ? 'right' : 'center';
                    ctx.fillText(
                        label,
                        isNearEnd ? totalW - 2 : x,
                        RULER_H - tickH - 3
                    );
                }
            }
        }

        // ===== VERTICAL RULER =====
        const vCanvas = rulerVRef.current;
        if (vCanvas && stampHeightMM > 0) {
            const baseH = stampHeightMM * MM_TO_PX_CONST;
            const totalH = Math.ceil(baseH * scale) + 2; // ← +2px buffer

            vCanvas.style.width = '24px';
            vCanvas.style.height = totalH + 'px';
            vCanvas.width = 24 * dpr;
            vCanvas.height = totalH * dpr;

            const ctx = vCanvas.getContext('2d')!;
            ctx.resetTransform();
            if (dpr !== 1) ctx.scale(dpr, dpr);
            ctx.clearRect(0, 0, 24, totalH);

            ctx.strokeStyle = '#1e3a6e';
            ctx.fillStyle = '#1e3a6e';
            ctx.lineWidth = 1;
            ctx.font = '9px -apple-system, system-ui, sans-serif';

            const tickPx = MM_TO_PX_CONST * scale;

            for (let i = 0; i <= stampHeightMM; i++) {
                // ← removed +0.3 offset — same reason
                const y = Math.round(i * tickPx);
                const tickW = i % 10 === 0 ? 14 : i % 5 === 0 ? 9 : 5;

                ctx.beginPath();
                ctx.moveTo(24, y);
                ctx.lineTo(24 - tickW, y);
                ctx.stroke();

                if (i % 10 === 0 && i > 0) {
                    ctx.save();
                    ctx.translate(10, y - 4);
                    ctx.rotate(-Math.PI / 2);
                    ctx.textAlign = 'center';
                    ctx.fillText(String(i), 0, 0);
                    ctx.restore();
                }
            }
        }
    }, [zoom, stampWidthMM, stampHeightMM]);  // ← REMOVED CANVAS_W, CANVAS_H, MM_TO_PX from deps

    useEffect(() => { drawRulers(); }, [drawRulers]);

    const saveToLocal = () => {
        const designData = {
            meta: {
                widthMM: stampWidthMM,
                heightMM: stampHeightMM,
                zoom,
            },
            textLines: lines,
            frame,
            graphic: graphicImage,
            clipart: clipartImage,
        };

        localStorage.setItem("stamp_design", JSON.stringify(designData));
    };

    useEffect(() => {
        const saved = localStorage.getItem("stamp_design");
        if (!saved) return;

        try {
            const d = JSON.parse(saved);

            setStampWidthMM(d.meta.widthMM);
            setStampHeightMM(d.meta.heightMM);
            setZoom(d.meta.zoom || 100);

            if (d.textLines) setLines(d.textLines);
            if (d.frame) setFrame(d.frame);
            if (d.graphic) setGraphicImage(d.graphic);
            if (d.clipart) setClipartImage(d.clipart);

        } catch (e) {
            console.error("Failed to load design");
        }
    }, []);


    const hasContent =
        lines.some(l => l.text.trim() !== "") ||
        graphicImage !== null ||
        clipartImage !== null ||
        frame.enabled;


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
            <div className={`${isPreview ? "pointer-events-none opacity-0" : ""}`}>
                <div className="mx-auto  lg:max-w-5xl xl:max-w-6xl md:max-w-3xl sm:px-3 px-3 md:px-4 lg:px-8 xl:px-8 py-[40px]">
                    <div className=" mb-6 ">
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
                                    {hasContent && (
                                        <button
                                            onClick={() => {
                                                if (invalidLines.some(Boolean) || imageOverlapsDate) {
                                                    setShowError(true);
                                                    return;
                                                }

                                                saveToLocal();
                                                setIsPreview(true);
                                            }}
                                            className="bg-blue-900 text-white px-4 py-2 rounded"
                                        >
                                            Weiter
                                        </button>
                                    )}
                                </div>
                            </div>
                            <h1 className="lg:text-[30px] md:text-[30px] text-[18px] w-full  
                    font-medium text-blue-900 md:mb-4  leading-[100%] w-[50%]">{articleName}
                            </h1>


                        </div>

                    </div>




                    <div className="flex lg:flex-row  flex-col gap-4 lg:gap-0 justify-between">
                        <div className="relative">

                            {/* Top ruler row: corner spacer + horizontal canvas ruler */}
                            <div style={{ display: "flex", flexDirection: "row" }}>
                                <div style={{ width: 24, height: 32, flexShrink: 0 }} />
                                <canvas
                                    ref={rulerHRef}
                                    style={{ display: "block", height: 32 }}
                                />
                            </div>

                            {/* Body row: vertical canvas ruler + main SVG canvas */}
                            <div style={{ display: "flex", flexDirection: "row", marginTop: 0 }} className="">

                                {/* Vertical ruler */}
                                <canvas
                                    ref={rulerVRef}
                                    style={{ display: "block", width: 24 }}
                                />

                                {/* MAIN CANVAS */}
                                <div
                                    style={{
                                        width: scaledW,
                                        height: scaledH,
                                        position: "relative",
                                    }}
                                    className="">
                                    <div
                                        style={{
                                            transform: `scale(${scale})`,
                                            transformOrigin: "top left",
                                            position: "absolute",
                                            top: 0,
                                            left: 0,
                                        }}
                                    >
                                        <svg
                                            ref={svgRef}
                                            width={BASE_W}
                                            height={BASE_H}
                                            preserveAspectRatio="xMinYMin"
                                            className="overflow-visible"
                                            onMouseMove={handleMove}
                                            onMouseUp={handleUp}
                                            onMouseLeave={handleUp}
                                        >
                                            <defs>
                                                <clipPath id="contentClip">
                                                    <rect x="0" y="0" width={STAMP_W} height={STAMP_H} />
                                                </clipPath>
                                            </defs>

                                            {/* BACKGROUND + BORDER */}
                                            <rect
                                                x={BORDER}
                                                y={BORDER}
                                                width={Math.max(0, STAMP_W - BORDER * 2)}
                                                height={Math.max(0, STAMP_H - BORDER * 2)}
                                                fill="white"
                                                stroke="#FF0000"
                                                strokeWidth={0.3}
                                                vectorEffect="non-scaling-stroke"
                                                shapeRendering="crispEdges"
                                            />

                                            <g clipPath="url(#contentClip)">

                                                {/* FRAME */}
                                                {frame.enabled && (
                                                    <g transform={`translate(${frameStartX}, ${frameStartY})`}>
                                                        <StampFrame
                                                            frame={frame}
                                                            STAMP_W={frameWidth}
                                                            STAMP_H={frameHeight}
                                                            color={STAMP_COLOR}
                                                        />
                                                    </g>
                                                )}

                                                {/* DATE BOX */}
                                                {hasDate && dateArea && (
                                                    <g>
                                                        <rect
                                                            x={dateArea.x}
                                                            y={dateArea.y}
                                                            width={dateArea.width}
                                                            height={dateArea.height}
                                                            fill="white"
                                                            stroke="#FF0000"
                                                            strokeWidth={0.3}
                                                            vectorEffect="non-scaling-stroke"
                                                        />
                                                        <text
                                                            x={dateArea.x + dateArea.width / 2}
                                                            y={dateArea.y + dateArea.height / 2}
                                                            textAnchor="middle"
                                                            dominantBaseline="middle"
                                                            fontSize={Math.min(dateArea.height * 0.6, 10)}
                                                            fontWeight="500"
                                                            fill={DATE_COLOR}
                                                        >
                                                            02.02.2025
                                                        </text>
                                                    </g>
                                                )}

                                                {/* TEXT LINES */}
                                                {mounted && (() => {
                                                    const visibleLines = lines
                                                        .map((line, index) => ({ line, index }))
                                                        .filter(l => l.line.text.trim() !== "");

                                                    const GAP = ONE_MM_PX;

                                                    // ===== CENTER DATE: split lines above/below =====
                                                    if (hasDate && dateArea && datePosition === "center") {
                                                        const topCount = Math.ceil(visibleLines.length / 2);
                                                        const topLines = visibleLines.slice(0, topCount);
                                                        const bottomLines = visibleLines.slice(topCount);
                                                        let elements: React.ReactNode[] = [];

                                                        let yTop = dateArea.y - GAP;
                                                        [...topLines].reverse().forEach(({ line, index }, i) => {
                                                            const fontSizePx = line.size === "Auto"
                                                                ? getAutoFontSize(line.text, CANVAS_W)
                                                                : parseFloat(line.size);
                                                            const metrics = measureTextMetrics(line.text, fontSizePx, line.font.family);
                                                            yTop -= metrics.height;
                                                            const baseWidth = measureTextWidth(line.text, fontSizePx, line.font.family);
                                                            const letterSpacingExtra = (line.text.length - 1) * line.letterSpacing;
                                                            const textWidth = baseWidth + letterSpacingExtra;
                                                            const textHeight = metrics.height;
                                                            const padding = line.invertPadding + TEXT_SAFE_PADDING;
                                                            const rectX = STAMP_W / 2 + line.x - textWidth / 2;
                                                            const rectY = yTop + line.y - padding;

                                                            let xPos;

                                                            if (line.align === "left") {
                                                                xPos = TEXT_SAFE_PADDING + line.x;
                                                            } else if (line.align === "center") {
                                                                xPos = STAMP_W / 2 + line.x;
                                                            } else {
                                                                xPos = STAMP_W - TEXT_SAFE_PADDING + line.x;
                                                            }

                                                            const yText = yTop + metrics.ascent + line.y;

                                                            elements.push(
                                                                <g key={`top-${i}`}>
                                                                    {line.inverted && (
                                                                        <rect
                                                                            x={rectX - padding}
                                                                            y={rectY}
                                                                            width={textWidth + padding * 2}
                                                                            height={textHeight + padding * 2}
                                                                            fill={STAMP_COLOR}
                                                                        />
                                                                    )}
                                                                    <text
                                                                        x={xPos}
                                                                        y={yText}
                                                                        textAnchor={
                                                                            line.align === "left" ? "start"
                                                                                : line.align === "center" ? "middle"
                                                                                    : "end"
                                                                        }
                                                                        fontSize={fontSizePx}
                                                                        fontWeight={line.bold ? "bold" : "normal"}
                                                                        fontStyle={line.italic ? "italic" : "normal"}
                                                                        fontFamily={line.font.family}
                                                                        letterSpacing={line.letterSpacing}
                                                                        fill={invalidLines[index] ? "red" : line.inverted ? "#ffffff" : STAMP_COLOR}
                                                                        textDecoration={line.underline ? "underline" : "none"}
                                                                        style={{ cursor: "move" }}
                                                                        onMouseDown={(e) => startDragText(e, index)}
                                                                    >
                                                                        {line.text}
                                                                    </text>
                                                                </g>
                                                            );
                                                            yTop -= LINE_GAP_PX;
                                                        });

                                                        let yBottom = dateArea.y + dateArea.height + GAP;
                                                        bottomLines.forEach(({ line, index }, i) => {
                                                            const fontSizePx = line.size === "Auto"
                                                                ? getAutoFontSize(line.text, CANVAS_W)
                                                                : parseFloat(line.size);
                                                            const metrics = measureTextMetrics(line.text, fontSizePx, line.font.family);
                                                            const baseWidth = measureTextWidth(line.text, fontSizePx, line.font.family);
                                                            const letterSpacingExtra = (line.text.length - 1) * line.letterSpacing;
                                                            const textWidth = baseWidth + letterSpacingExtra;
                                                            const textHeight = metrics.height;
                                                            const padding = line.invertPadding + TEXT_SAFE_PADDING;
                                                            const rectX = STAMP_W / 2 + line.x - textWidth / 2;
                                                            const rectY = yBottom + line.y - padding;

                                                            let xPos;

                                                            if (line.align === "left") {
                                                                xPos = TEXT_SAFE_PADDING + line.x;
                                                            } else if (line.align === "center") {
                                                                xPos = STAMP_W / 2 + line.x;
                                                            } else {
                                                                xPos = STAMP_W - TEXT_SAFE_PADDING + line.x;
                                                            }

                                                            const yText = yBottom + metrics.ascent + line.y;
                                                            elements.push(
                                                                <g key={`bottom-${i}`}>
                                                                    {line.inverted && (
                                                                        <rect
                                                                            x={rectX - padding}
                                                                            y={rectY}
                                                                            width={textWidth + padding * 2}
                                                                            height={textHeight + padding * 2}
                                                                            fill={STAMP_COLOR}
                                                                        />
                                                                    )}
                                                                    <text
                                                                        x={xPos}
                                                                        y={yText}
                                                                        textAnchor={
                                                                            line.align === "left" ? "start"
                                                                                : line.align === "center" ? "middle"
                                                                                    : "end"
                                                                        }
                                                                        fontSize={fontSizePx}
                                                                        fontWeight={line.bold ? "bold" : "normal"}
                                                                        fontStyle={line.italic ? "italic" : "normal"}
                                                                        fontFamily={line.font.family}
                                                                        letterSpacing={line.letterSpacing}
                                                                        fill={invalidLines[index] ? "red" : line.inverted ? "#ffffff" : STAMP_COLOR}
                                                                        textDecoration={line.underline ? "underline" : "none"}
                                                                        style={{ cursor: "move" }}
                                                                        onMouseDown={(e) => startDragText(e, index)}
                                                                    >
                                                                        {line.text}
                                                                    </text>
                                                                </g>
                                                            );
                                                            yBottom += metrics.height + LINE_GAP_PX;
                                                        });

                                                        return elements;
                                                    }

                                                    // ===== NORMAL DATE POSITIONS (left/right/top/bottom) =====
                                                    let textAreaStartX = 0;
                                                    let textAreaWidth = STAMP_W;
                                                    let textAreaStartY = 0;
                                                    let textAreaHeight = STAMP_H;

                                                    if (hasDate && dateArea) {
                                                        if (datePosition === "left") {
                                                            textAreaStartX = dateArea.width;
                                                            textAreaWidth = STAMP_W - dateArea.width;
                                                        }
                                                        if (datePosition === "right") {
                                                            textAreaStartX = 0;
                                                            textAreaWidth = STAMP_W - dateArea.width;
                                                        }
                                                        if (datePosition === "top") {
                                                            textAreaStartY = dateArea.height;
                                                            textAreaHeight = STAMP_H - dateArea.height;
                                                        }
                                                        if (datePosition === "bottom") {
                                                            textAreaStartY = 0;
                                                            textAreaHeight = STAMP_H - dateArea.height;
                                                        }
                                                        if (datePosition === "center") {
                                                            textAreaStartX = 0;
                                                            textAreaWidth = STAMP_W;
                                                        }
                                                    }

                                                    const fontSizes = visibleLines.map(l =>
                                                        l.line.size === "Auto"
                                                            ? getAutoFontSize(l.line.text, CANVAS_W)
                                                            : parseFloat(l.line.size)
                                                    );

                                                    const textMetrics = visibleLines.map((l, i) =>
                                                        measureTextMetrics(l.line.text, fontSizes[i], l.line.font.family)
                                                    );

                                                    const textHeights = textMetrics.map(m => m.height);

                                                    const totalTextHeight =
                                                        textHeights.reduce((sum, h) => sum + h, 0) +
                                                        Math.max(0, visibleLines.length - 1) * LINE_GAP_PX;

                                                    return visibleLines.map(({ line, index }, i) => {
                                                        const fontSizePx = fontSizes[i];

                                                        const prevLinesHeight = textHeights
                                                            .slice(0, i)
                                                            .reduce((sum, h) => sum + h + LINE_GAP_PX, 0);

                                                        const baseY = getBaseY(
                                                            line,
                                                            fontSizePx,
                                                            totalTextHeight,
                                                            textAreaStartY,
                                                            textAreaHeight
                                                        );

                                                        const baseWidth = measureTextWidth(line.text, fontSizePx, line.font.family);
                                                        const letterSpacingExtra = (line.text.length - 1) * line.letterSpacing;
                                                        const textWidth = baseWidth + letterSpacingExtra;
                                                        const textHeight = textHeights[i];
                                                        const padding = line.invertPadding + TEXT_SAFE_PADDING;

                                                        const xBase =
                                                            line.align === "left"
                                                                ? textAreaStartX + TEXT_SAFE_PADDING + line.x
                                                                : line.align === "center"
                                                                    ? textAreaStartX + textAreaWidth / 2 + line.x
                                                                    : textAreaStartX + textAreaWidth + line.x;

                                                        // Date collision nudge
                                                        let finalX = xBase;
                                                        if (hasDate && dateArea) {
                                                            const textLeft =
                                                                line.align === "center" ? xBase - textWidth / 2
                                                                    : line.align === "right" ? xBase - textWidth
                                                                        : xBase;
                                                            const textRight = textLeft + textWidth;
                                                            const isInsideDate =
                                                                textRight > dateArea.x && textLeft < dateArea.x + dateArea.width;
                                                            if (isInsideDate) {
                                                                if (datePosition === "left") finalX = xBase + dateArea.width;
                                                                if (datePosition === "right") finalX = xBase - dateArea.width;
                                                            }
                                                        }

                                                        const metrics = textMetrics[i];
                                                        const yText = baseY + prevLinesHeight + metrics.ascent + line.y;
                                                        const yRect = yText - metrics.ascent - padding;

                                                        return (
                                                            <g key={i}>
                                                                {/* INVERT BACKGROUND */}
                                                                {line.inverted && (() => {
                                                                    let rectX = finalX;
                                                                    if (line.align === "center") rectX = finalX - textWidth / 2;
                                                                    if (line.align === "right") rectX = finalX - textWidth;
                                                                    return (
                                                                        <rect
                                                                            x={rectX - padding}
                                                                            y={yRect}
                                                                            width={textWidth + padding * 2}
                                                                            height={textHeight + padding * 2}
                                                                            fill={STAMP_COLOR}
                                                                        />
                                                                    );
                                                                })()}

                                                                {/* TEXT */}
                                                                <text
                                                                    x={finalX}
                                                                    y={yText}
                                                                    textAnchor={
                                                                        line.align === "left" ? "start"
                                                                            : line.align === "center" ? "middle"
                                                                                : "end"
                                                                    }
                                                                    fontSize={fontSizePx}
                                                                    fontWeight={line.bold ? "bold" : "normal"}
                                                                    fontStyle={line.italic ? "italic" : "normal"}
                                                                    fontFamily={line.font.family}
                                                                    letterSpacing={line.letterSpacing}
                                                                    fill={
                                                                        invalidLines[index] ? "red"
                                                                            : line.inverted ? "#ffffff"
                                                                                : STAMP_COLOR
                                                                    }
                                                                    textDecoration={line.underline ? "underline" : "none"}
                                                                    style={{
                                                                        textDecorationColor: line.inverted ? "#ffffff" : STAMP_COLOR,
                                                                        cursor: "move",
                                                                    }}
                                                                    onMouseDown={(e) => startDragText(e, i)}
                                                                >
                                                                    {line.text}
                                                                </text>
                                                            </g>
                                                        );
                                                    });
                                                })()}

                                                {/* GRAPHIC / CLIPART IMAGE */}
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
                                        </svg>
                                    </div>
                                </div>

                            </div>
                        </div>



                    </div>

                    {(invalidLines.some(Boolean) || imageOverlapsDate) && (
                        <div className="text-red-600 mt-3 font-semibold text-center">
                            Bitte halten Sie mindestens 1 mm Abstand zum Rand ein.
                        </div>
                    )}


                    {/* </div> */}

                    <div className="flex md:gap-4 gap-2 items-center lg:pl-10 mt-5  md:px-0 lg:px-0 px-6  ">
                        <button
                            onClick={() =>
                                setZoom(z => Math.max(z - STEP, MIN_ZOOM))
                            }
                            className="border border-gray-800 rounded-[5px] lg:w-[50px] lg:h-[50px] md:w-[40px] md:h-[40px] w-[30px] h-[30px] flex justify-center items-center"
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
                             flex justify-center items-center"
                        >
                            <Image
                                src="/assets/Linear/Essentional, UI/Add Circle.svg"
                                alt="zoom in"
                                width={24}
                                height={24}
                                className="lg:w-[24px] md:w-[22px] w-[18px]" />
                        </button>



                    </div>

                    <div className="flex gap-3 mt-6 md:px-0 lg:px-0 px-6  ">
                        <button
                            onClick={() => setActiveTab("text")}
                            className={`${tabClass("text")} lg:w-[100px] md:w-[80px] w-[60px] `}
                        >
                            Text
                        </button>

                        <button
                            onClick={() => setActiveTab("frame")}
                            className={`${tabClass("frame")} lg:w-[150px] md:w-[120px] w-[60px]`}
                        >
                            Rahmen
                        </button>

                        <button
                            onClick={() => setActiveTab("graphic")}
                            className={`${tabClass("graphic")} lg:w-[150px] md:w-[120px] w-[100px]`}
                        >
                            Grafik / Logo
                        </button>

                        <button
                            onClick={() => setActiveTab("clipart")}
                            className={`${tabClass("clipart")} lg:w-[150px] md:w-[120px] w-[60px]`}
                        >
                            Clipart
                        </button>
                    </div>
                    <div className="mt-4 md:h-[520px] md:px-0 lg:px-0 px-6 ">
                        {activeTab === "text" && (
                            <TextPanel lines={lines}
                                setLines={setLines}
                                CANVAS_W={CANVAS_W}
                                STAMP_W={STAMP_W}
                                STAMP_H={STAMP_H}
                                stampImage={graphicImage || clipartImage}
                                frame={frame}
                                datePosition={datePosition}
                            />)}

                        {activeTab === "frame" && <FramePanel frame={frame} setFrame={setFrame} />}
                        {activeTab === "graphic" && (
                            <GraphicPanel
                                lines={lines}
                                stampImage={graphicImage}
                                setStampImage={setGraphicImage}

                                onSelect={(img) => {
                                    setClipartImage(null);
                                    setGraphicImage(img);
                                }}
                                STAMP_W={STAMP_W}
                                STAMP_H={STAMP_H}
                                frame={frame}
                                stampColor={STAMP_COLOR}
                                dateArea={dateArea}
                            />
                        )}



                        {activeTab === "clipart" && <ClipartPanel
                            stampImage={clipartImage}
                            setStampImage={setClipartImage}
                            clearGraphic={() => setGraphicImage(null)}
                            STAMP_W={STAMP_W}
                            STAMP_H={STAMP_H}
                            frame={frame}
                            stampColor={STAMP_COLOR}
                            dateArea={dateArea}
                        />}
                    </div>


                </div>
            </div >
            {/* <div className="mx-auto pb-20 border border-black h-fit">
                <div className="border border-black h-full">
                <CanvasRuler
                    widthMM={stampWidthMM}
                    heightMM={stampHeightMM}
                    zoom={zoom}
                />
                </div>
            </div> */}
        </>
    );
}


function TextPanel({
    lines,
    setLines,
    CANVAS_W,
    STAMP_W,
    STAMP_H,
    stampImage,
    frame,
    datePosition,
}: {
    lines: Line[];
    setLines: React.Dispatch<React.SetStateAction<Line[]>>;
    CANVAS_W: number;
    STAMP_W: number;
    STAMP_H: number;
    stampImage: StampImage | null;
    frame: FrameConfig;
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
    const isCenterDate = datePosition === "center";
    return (
        <>
            <div className="mt-4 flex md:flex-row flex-col gap-3 md:gap-0 
            lg:justify-between border border-gray-200 rounded-[12px] md:p-2 p-4 md:items-center">
                <div className=" flex md:flex-row flex-col  md:gap-[20px] gap-3 md:items-center">


                    {/* Alignment */}
                    <div className="flex gap-3 items-center">
                        <h1 className="lg:text-[16px] md:text-[14px] text-[14px] font-medium">
                            Ausrichtung:
                        </h1>

                        <div className="flex gap-3 items-center">

                            {/* LEFT */}
                            <button
                                onClick={() =>
                                    setLines(prev =>
                                        prev.map(line =>
                                            moveLine(
                                                { ...line, align: "left" },
                                                0,
                                                0,
                                                CANVAS_W,
                                                STAMP_W,
                                                STAMP_H,
                                                frame
                                            )
                                        )
                                    )
                                }
                                className="border border-gray-300 rounded-[10px] lg:p-2 p-1 hover:bg-blue-900 hover:text-white transition"
                            >
                                <MdFormatAlignLeft size={22} />
                            </button>

                            {/* CENTER */}
                            <button
                                onClick={() =>
                                    updateAllLines(line => ({
                                        ...line,
                                        align: "center",
                                        x: 0,
                                    }))
                                }
                                className="border border-gray-300 rounded-[10px] lg:p-2 p-1 hover:bg-blue-900 hover:text-white transition"
                            >
                                <MdFormatAlignCenter size={22} />
                            </button>

                            {/* RIGHT */}
                            <button
                                onClick={() =>
                                    setLines(prev =>
                                        prev.map(line =>
                                            moveLine(
                                                { ...line, align: "right" },
                                                0,
                                                0,
                                                CANVAS_W,
                                                STAMP_W,
                                                STAMP_H,
                                                frame
                                            )
                                        )
                                    )
                                }
                                className="border border-gray-300 rounded-[10px] lg:p-2 p-1 hover:bg-blue-900 hover:text-white transition"
                            >
                                <MdFormatAlignRight size={22} />
                            </button>

                        </div>
                    </div>


                    {/* position */}

                    <div className="flex items-center gap-3 ">
                        <span className="lg:text-[16px] text-[14px] font-medium">Position:</span>

                        <div className="flex gap-2 items-center ">

                            {/* Left */}
                            <button
                                disabled={isCenterDate}
                                onClick={() => {
                                    if (isCenterDate) return;

                                    updateAllLines(line =>
                                        moveLine(
                                            { ...line, align: "left" },
                                            -9999,
                                            0,
                                            CANVAS_W,
                                            STAMP_W,
                                            STAMP_H,
                                            frame
                                        )
                                    );
                                }}
                                className={`pos-btn border border-gray-400 
    lg:w-[30px] lg:h-[30px] md:w-[20px] md:h-[20px] w-[25px] h-[25px] 
    rounded-[5px] flex justify-center items-center
    ${isCenterDate ? "opacity-40 cursor-not-allowed" : "hover:bg-blue-900 hover:text-white"}
    `}>
                                <Image src="/assets/Linear/Arrows/left.svg"
                                    alt="left" width={10} height={10} className="lg:w-[10px] md:w-[8px]" />
                            </button>

                            {/* Double Left */}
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
                                        alt="left" width={10} height={10} className="lg:w-[10px] md:w-[8px]" />
                                    <Image src="/assets/Linear/Arrows/left.svg"
                                        alt="left" width={10} height={10} className="lg:w-[10px] md:w-[8px]" />
                                </div>
                            </button>

                            {/* Right */}
                            <button
                                disabled={isCenterDate}
                                onClick={() => {
                                    if (isCenterDate) return;

                                    updateAllLines(line =>
                                        moveLine(
                                            { ...line, align: "right" },
                                            9999,
                                            0,
                                            CANVAS_W,
                                            STAMP_W,
                                            STAMP_H,
                                            frame
                                        )
                                    );
                                }}
                                className={`pos-btn border border-gray-400 
    lg:w-[30px] lg:h-[30px] md:w-[20px] md:h-[20px] w-[25px] h-[25px]
    rounded-[5px] flex justify-center items-center
    ${isCenterDate
                                        ? "opacity-40 cursor-not-allowed"
                                        : "hover:bg-blue-900 hover:text-white"}
    `}
                                title={isCenterDate ? "Disabled when date is centered" : ""}
                            >
                                <Image
                                    src="/assets/Linear/Arrows/right.svg"
                                    alt="right"
                                    width={10}
                                    height={10}
                                    className="lg:w-[10px] md:w-[8px]"
                                />
                            </button>

                            {/* Up */}
                            <button
                                disabled={isCenterDate}
                                onClick={() => {
                                    if (isCenterDate) return;

                                    updateAllLines(line =>
                                        moveLine(
                                            { ...line, verticalAlign: "top" },
                                            0,
                                            -9999,
                                            CANVAS_W,
                                            STAMP_W,
                                            STAMP_H,
                                            frame
                                        )
                                    );
                                }}
                                className={`pos-btn border border-gray-400 
    lg:w-[30px] lg:h-[30px] md:w-[20px] md:h-[20px] w-[25px] h-[25px]
    rounded-[5px] flex justify-center items-center
    ${isCenterDate
                                        ? "opacity-40 cursor-not-allowed"
                                        : "hover:bg-blue-900 hover:text-white"}
    `}
                                title={isCenterDate ? "Disabled when date is centered" : ""}
                            >
                                <Image
                                    src="/assets/Linear/Arrows/top.svg"
                                    alt="top"
                                    width={15}
                                    height={15}
                                    className="lg:w-[15px] md:w-[12px]"
                                />
                            </button>

                            {/* Up + Down */}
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
                                        alt="left" width={15} height={15} className="lg:w-[15px] md:w-[12px]" />
                                    <Image src="/assets/Linear/Arrows/top.svg"
                                        alt="left" width={15} height={15} className="lg:w-[15px] md:w-[12px]" />
                                </div>
                            </button>

                            {/* Down */}
                            <button
                                disabled={isCenterDate}
                                onClick={() =>
                                    updateAllLines(line =>
                                        moveLine(
                                            { ...line, verticalAlign: "bottom" },
                                            0,
                                            9999,
                                            CANVAS_W,
                                            STAMP_W,
                                            STAMP_H,
                                            frame
                                        )
                                    )
                                }
                                className={`pos-btn border border-gray-400 
    lg:w-[30px] lg:h-[30px] md:w-[20px] md:h-[20px] w-[25px] h-[25px]
    rounded-[5px] flex justify-center items-center
    ${isCenterDate
                                        ? "opacity-40 cursor-not-allowed"
                                        : "hover:bg-blue-900 hover:text-white"}
    `}
                                title={isCenterDate ? "Disabled when date is centered" : ""}
                            >
                                <Image
                                    src="/assets/Linear/Arrows/bottom.svg"
                                    alt="bottom"
                                    width={15}
                                    height={15}
                                    className="lg:w-[15px] md:w-[12px]"
                                />
                            </button>



                            {/* INVERT PADDING */}

                        </div>

                    </div>

                    {/* switch */}

                </div>
                {/* <ToggleSwitch /> */}
            </div>


            <div className="mt-6 border border-gray-300 md:rounded-t-[12px] md:rounded-b-[12px] rounded-[12px]">
                {/* HEADER */}
                <div className="grid lg:grid-cols-[50px_1fr_120px_90px_150px_130px_90px_140px] grid-cols-[20px_1fr_100px_80px_100px_100px_70px_100px]
                 bg-[#0b3a78] text-white text-sm font-medium rounded-t-[12px] md:grid hidden">
                    {HEADER.map(h => (
                        <div key={h} className="px-2 py-2">
                            {h}
                        </div>
                    ))}
                </div>

                {/* ROWS */}
                {lines.map((line, index) => (

                    <div
                        key={index}
                        className="">
                        <h1 className={`p-2 flex md:hidden items-center gap-1 md:text-[16px] md:font-normal text-[18px] font-bold
                                ${index !== 0 ? "border-t border-gray-300 mt-2" : ""}`}>{index + 1}.</h1>
                        <div className={`
grid
lg:grid-cols-[50px_1fr_120px_90px_150px_130px_90px_140px]
md:grid-cols-[20px_1fr_100px_80px_100px_100px_70px_100px]
grid-cols-1 sm:grid-cols-4
items-center
text-sm
${index !== 0 ? "md:border-t border-gray-300 mt-2" : ""}
`}>
                            {/* # */}
                            <div className="p-2 flex items-center gap-1 md:text-[16px] md:font-normal text-[18px] font-bold md:flex hidden">
                                {/* <input type="checkbox" /> */}
                                {index + 1}.
                            </div>

                            {/* CONTENT */}
                            <div className="p-2">

                                <input
                                    value={lines[index].text}
                                    onChange={(e) => {
                                        const copy = [...lines];
                                        copy[index].text = e.target.value;
                                        copy[index].x = 0;
                                        setLines(copy);
                                    }}
                                    className="w-full border border-gray-300 px-2 py-1 rounded-[3px]
        flex justify-between items-center text-sm bg-white"/>

                            </div>
                            <div className="grid grid-cols-2 md:hidden">

                            {/* FONT */}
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

                            {/* SIZE */}
                            <div className="p-2">
                                <FontSizeDropdown
                                    value={lines[index].size}
                                    onChange={(size) => {
                                        const copy = [...lines];
                                        copy[index].size = size;
                                        copy[index].x = 0;
                                        setLines(copy);
                                    }}
                                />


                            </div>

                            {/* OPTIONS */}
                            <div className="p-2 flex gap-1">
                                <IconBtn
                                    active={line.bold}
                                    onClick={() => {
                                        const copy = [...lines];
                                        copy[index].bold = !copy[index].bold;
                                        setLines(copy);
                                    }}
                                >
                                    <FaBold />
                                </IconBtn>

                                <IconBtn
                                    active={line.italic}
                                    onClick={() => {
                                        const copy = [...lines];
                                        copy[index].italic = !copy[index].italic;
                                        setLines(copy);
                                    }}
                                >
                                    <FaItalic />
                                </IconBtn>

                                <IconBtn
                                    active={line.underline}
                                    onClick={() => {
                                        const copy = [...lines];
                                        copy[index].underline = !copy[index].underline;
                                        setLines(copy);
                                    }}
                                >
                                    <FaUnderline />
                                </IconBtn>

                                {/* <IconBtn
                                    active={line.inverted}
                                    onClick={() => {
                                        const copy = [...lines];
                                        copy[index].inverted = !copy[index].inverted;
                                        setLines(copy);
                                    }}
                                >
                                    <FaCopy />
                                </IconBtn> */}

                            </div>

                            {/* ORIENTATION */}
                            <div className="p-2 flex gap-1">

                                {/* LEFT */}
                                <IconBtn
                                    active={line.align === "left"}
                                    onClick={() =>
                                        setLines(prev => {
                                            const copy = [...prev];
                                            copy[index] = moveLine(
                                                { ...copy[index], align: "left" },
                                                0,
                                                0,
                                                CANVAS_W,
                                                STAMP_W,
                                                STAMP_H,
                                                frame
                                            );
                                            return copy;
                                        })
                                    }
                                >
                                    <MdFormatAlignLeft size={22} />
                                </IconBtn>

                                {/* CENTER */}
                                <IconBtn
                                    active={line.align === "center"}
                                    onClick={() =>
                                        setLines(prev => {
                                            const copy = [...prev];
                                            copy[index] = moveLine(
                                                { ...copy[index], align: "center" },
                                                0,
                                                0,
                                                CANVAS_W,
                                                STAMP_W,
                                                STAMP_H,
                                                frame
                                            );
                                            return copy;
                                        })
                                    }
                                >
                                    <MdFormatAlignCenter size={22} />
                                </IconBtn>

                                {/* RIGHT */}
                                <IconBtn
                                    active={line.align === "right"}
                                    onClick={() =>
                                        setLines(prev => {
                                            const copy = [...prev];
                                            copy[index] = moveLine(
                                                { ...copy[index], align: "right" },
                                                0,
                                                0,
                                                CANVAS_W,
                                                STAMP_W,
                                                STAMP_H,
                                                frame
                                            );
                                            return copy;
                                        })
                                    }
                                >
                                    <MdFormatAlignRight size={22} />
                                </IconBtn>

                            </div>

                            {/* WIDTH */}
                            <div className="p-2 flex gap-1">
                                <IconBtn
                                    onClick={() => {
                                        const copy = [...lines];
                                        copy[index].letterSpacing -= 0.5;
                                        setLines(copy);
                                    }}
                                >
                                    A-
                                </IconBtn>

                                <IconBtn
                                    onClick={() => {
                                        const copy = [...lines];
                                        copy[index].letterSpacing += 0.5;
                                        setLines(copy);
                                    }}
                                >
                                    A+
                                </IconBtn>

                            </div>

                            {/* POSITION */}
                            <div className="p-2 flex gap-1">
                                <IconBtn onClick={() => {
                                    setLines(prev => {
                                        const copy = [...prev];
                                        copy[index] = moveLine(copy[index], -5, 0, CANVAS_W,
                                            STAMP_W,
                                            STAMP_H, frame);
                                        return copy;
                                    });
                                }}>

                                    <Image src="/assets/Linear/Arrows/left.svg"
                                        alt="left" width={9} height={9} />
                                </IconBtn>


                                <IconBtn onClick={() => {
                                    setLines(prev => {
                                        const copy = [...prev];
                                        copy[index] = moveLine(copy[index], 5, 0, CANVAS_W,
                                            STAMP_W, STAMP_H, frame);
                                        return copy;
                                    });
                                }}>
                                    <Image src="/assets/Linear/Arrows/right.svg"
                                        alt="left"
                                        width={9} height={9} />
                                </IconBtn>
                                <IconBtn onClick={() => {
                                    setLines(prev => {
                                        const copy = [...prev];
                                        copy[index] = moveLine(copy[index], 0, -5, CANVAS_W,
                                            STAMP_W,
                                            STAMP_H, frame);
                                        return copy;
                                    });
                                }}>
                                    <Image src="/assets/Linear/Arrows/top.svg"
                                        alt="left"
                                        width={15} height={15} />
                                </IconBtn>
                                <IconBtn onClick={() => {
                                    setLines(prev => {
                                        const copy = [...prev];
                                        copy[index] = moveLine(copy[index], 0, 5, CANVAS_W,
                                            STAMP_W,
                                            STAMP_H, frame);
                                        return copy;
                                    });
                                }}>

                                    <Image src="/assets/Linear/Arrows/bottom.svg"
                                        alt="left" width={15} height={15} />
                                </IconBtn>


                                {line.inverted && (
                                    <>
                                        <IconBtn
                                            onClick={() => {
                                                const copy = [...lines];
                                                copy[index].invertPadding = Math.max(
                                                    MIN_INVERT_PADDING,
                                                    copy[index].invertPadding - 1
                                                );
                                                setLines(copy);
                                            }}
                                        >
                                            <h1 className="text-[16px] leading-[24px] font-semibold">−</h1>
                                        </IconBtn>

                                        <IconBtn
                                            onClick={() => {
                                                const copy = [...lines];
                                                copy[index].invertPadding = Math.min(
                                                    MAX_INVERT_PADDING,
                                                    copy[index].invertPadding + 1
                                                );
                                                setLines(copy);
                                            }}
                                        >
                                            <h1 className="text-[16px] leading-[24px] font-semibold">+</h1>
                                        </IconBtn>
                                    </>
                                )}


                            </div>
                            </div>


                            {/* FONT */}
                            <div className="p-2 hidden md:block">
                                <FontDropdown
                                    value={lines[index].font}
                                    onChange={(font) => {
                                        const copy = [...lines];
                                        copy[index].font = font;
                                        setLines(copy);
                                    }}
                                />


                            </div>

                            {/* SIZE */}
                            <div className="p-2 hidden md:block">
                                <FontSizeDropdown
                                    value={lines[index].size}
                                    onChange={(size) => {
                                        const copy = [...lines];
                                        copy[index].size = size;
                                        copy[index].x = 0;
                                        setLines(copy);
                                    }}
                                />


                            </div>

                            {/* OPTIONS */}
                            <div className="p-2 md:flex hidden gap-1">
                                <IconBtn
                                    active={line.bold}
                                    onClick={() => {
                                        const copy = [...lines];
                                        copy[index].bold = !copy[index].bold;
                                        setLines(copy);
                                    }}
                                >
                                    <FaBold />
                                </IconBtn>

                                <IconBtn
                                    active={line.italic}
                                    onClick={() => {
                                        const copy = [...lines];
                                        copy[index].italic = !copy[index].italic;
                                        setLines(copy);
                                    }}
                                >
                                    <FaItalic />
                                </IconBtn>

                                <IconBtn
                                    active={line.underline}
                                    onClick={() => {
                                        const copy = [...lines];
                                        copy[index].underline = !copy[index].underline;
                                        setLines(copy);
                                    }}
                                >
                                    <FaUnderline />
                                </IconBtn>

                                {/* <IconBtn
                                    active={line.inverted}
                                    onClick={() => {
                                        const copy = [...lines];
                                        copy[index].inverted = !copy[index].inverted;
                                        setLines(copy);
                                    }}
                                >
                                    <FaCopy />
                                </IconBtn> */}

                            </div>

                            {/* ORIENTATION */}
                            <div className="p-2 md:flex hidden gap-1">

                                {/* LEFT */}
                                <IconBtn
                                    active={line.align === "left"}
                                    onClick={() =>
                                        setLines(prev => {
                                            const copy = [...prev];
                                            copy[index] = moveLine(
                                                { ...copy[index], align: "left" },
                                                0,
                                                0,
                                                CANVAS_W,
                                                STAMP_W,
                                                STAMP_H,
                                                frame
                                            );
                                            return copy;
                                        })
                                    }
                                >
                                    <MdFormatAlignLeft size={22} />
                                </IconBtn>

                                {/* CENTER */}
                                <IconBtn
                                    active={line.align === "center"}
                                    onClick={() =>
                                        setLines(prev => {
                                            const copy = [...prev];
                                            copy[index] = moveLine(
                                                { ...copy[index], align: "center" },
                                                0,
                                                0,
                                                CANVAS_W,
                                                STAMP_W,
                                                STAMP_H,
                                                frame
                                            );
                                            return copy;
                                        })
                                    }
                                >
                                    <MdFormatAlignCenter size={22} />
                                </IconBtn>

                                {/* RIGHT */}
                                <IconBtn
                                    active={line.align === "right"}
                                    onClick={() =>
                                        setLines(prev => {
                                            const copy = [...prev];
                                            copy[index] = moveLine(
                                                { ...copy[index], align: "right" },
                                                0,
                                                0,
                                                CANVAS_W,
                                                STAMP_W,
                                                STAMP_H,
                                                frame
                                            );
                                            return copy;
                                        })
                                    }
                                >
                                    <MdFormatAlignRight size={22} />
                                </IconBtn>

                            </div>

                            {/* WIDTH */}
                            <div className="p-2 md:flex hidden gap-1">
                                <IconBtn
                                    onClick={() => {
                                        const copy = [...lines];
                                        copy[index].letterSpacing -= 0.5;
                                        setLines(copy);
                                    }}
                                >
                                    A-
                                </IconBtn>

                                <IconBtn
                                    onClick={() => {
                                        const copy = [...lines];
                                        copy[index].letterSpacing += 0.5;
                                        setLines(copy);
                                    }}
                                >
                                    A+
                                </IconBtn>

                            </div>

                            {/* POSITION */}
                            <div className="p-2 md:flex hidden gap-1">
                                <IconBtn onClick={() => {
                                    setLines(prev => {
                                        const copy = [...prev];
                                        copy[index] = moveLine(copy[index], -5, 0, CANVAS_W,
                                            STAMP_W,
                                            STAMP_H, frame);
                                        return copy;
                                    });
                                }}>

                                    <Image src="/assets/Linear/Arrows/left.svg"
                                        alt="left" width={9} height={9} />
                                </IconBtn>


                                <IconBtn onClick={() => {
                                    setLines(prev => {
                                        const copy = [...prev];
                                        copy[index] = moveLine(copy[index], 5, 0, CANVAS_W,
                                            STAMP_W, STAMP_H, frame);
                                        return copy;
                                    });
                                }}>
                                    <Image src="/assets/Linear/Arrows/right.svg"
                                        alt="left"
                                        width={9} height={9} />
                                </IconBtn>
                                <IconBtn onClick={() => {
                                    setLines(prev => {
                                        const copy = [...prev];
                                        copy[index] = moveLine(copy[index], 0, -5, CANVAS_W,
                                            STAMP_W,
                                            STAMP_H, frame);
                                        return copy;
                                    });
                                }}>
                                    <Image src="/assets/Linear/Arrows/top.svg"
                                        alt="left"
                                        width={15} height={15} />
                                </IconBtn>
                                <IconBtn onClick={() => {
                                    setLines(prev => {
                                        const copy = [...prev];
                                        copy[index] = moveLine(copy[index], 0, 5, CANVAS_W,
                                            STAMP_W,
                                            STAMP_H, frame);
                                        return copy;
                                    });
                                }}>

                                    <Image src="/assets/Linear/Arrows/bottom.svg"
                                        alt="left" width={15} height={15} />
                                </IconBtn>


                                {line.inverted && (
                                    <>
                                        <IconBtn
                                            onClick={() => {
                                                const copy = [...lines];
                                                copy[index].invertPadding = Math.max(
                                                    MIN_INVERT_PADDING,
                                                    copy[index].invertPadding - 1
                                                );
                                                setLines(copy);
                                            }}
                                        >
                                            <h1 className="text-[16px] leading-[24px] font-semibold">−</h1>
                                        </IconBtn>

                                        <IconBtn
                                            onClick={() => {
                                                const copy = [...lines];
                                                copy[index].invertPadding = Math.min(
                                                    MAX_INVERT_PADDING,
                                                    copy[index].invertPadding + 1
                                                );
                                                setLines(copy);
                                            }}
                                        >
                                            <h1 className="text-[16px] leading-[24px] font-semibold">+</h1>
                                        </IconBtn>
                                    </>
                                )}


                            </div>
                        </div>
                    </div>
                ))}

                {/* ADD LINE */}
                {/* <div
                    className="flex items-center gap-2 lg:px-3 lg:py-2 md:px-2 md:py-1 px-2 py-1 lg:text-[16px] md:text-[14px] text-[12px]
                    ml-2 my-4 text-white  cursor-pointer w-fit lg:rounded-[12px] md:rounded-[8px] rounded-[6px] bg-green-700"
                    onClick={() =>
                        setLines(prev => {
                            const newLine = createEmptyLine();

                            if (stampImage) {
                                newLine.align = "left";
                                newLine.x = stampImage.width + 20;
                            }

                            return [...prev, newLine];
                        })
                    }


                >
                    <span className="lg:text-[17px] md:text-[15px] text-[14px]">＋</span> Add line
                </div> */}
            </div>

        </>
    )
}
function FramePanel({
    frame,
    setFrame,

}: {
    frame: FrameConfig;
    setFrame: React.Dispatch<React.SetStateAction<FrameConfig>>;

}) {

    const RADIUS_STEP = 1;
    const MIN_RADIUS = 2;
    const MAX_RADIUS = 50;
    const padding = 4 + frame.strength * 2;




    return (

        <>
            <div className="mt-6 flex md:flex-row flex-col gap-8">
                {/* LEFT CONTROLS */}
                <div className="flex flex-col gap-4">

                    {/* Activated */}
                    <Row label="Aktiv:">
                        <ToggleBtn active={frame.enabled}
                            onClick={() => setFrame(f => ({ ...f, enabled: true }))}>Ja</ToggleBtn>
                        <ToggleBtn active={!frame.enabled}
                            onClick={() => setFrame(f => ({ ...f, enabled: false }))}>Nein</ToggleBtn>
                    </Row>

                    {/* Strength */}
                    <Row label="Stärke:">
                        <IconSquare
                            disabled={!frame.enabled}
                            onClick={() =>
                                setFrame(f => ({
                                    ...f,
                                    strength: Math.max(0.2, parseFloat((f.strength - 0.2).toFixed(1))),
                                }))
                            }
                        >
                            −
                        </IconSquare>

                        <IconSquare
                            disabled={!frame.enabled}
                            onClick={() =>
                                setFrame(f => ({
                                    ...f,
                                    strength: parseFloat((f.strength + 0.2).toFixed(1)),
                                }))
                            }
                        >
                            +
                        </IconSquare>
                    </Row>

                    {/* Pages */}
                    <Row label="Seiten:">
                        <IconSquare
                            disabled={!frame.enabled}
                            active={frame.pages === "single"}
                            onClick={() => setFrame(f => ({ ...f, pages: "single" }))}
                        >
                            <div className="w-4 h-4 border border-current" />
                        </IconSquare>

                        <IconSquare
                            disabled={!frame.enabled}
                            active={frame.pages === "double"}
                            onClick={() => setFrame(f => ({ ...f, pages: "double" }))}
                        >
                            <div className="flex flex-col gap-[2px]">
                                <div className="w-4 h-[2px] bg-current" />
                                <div className="w-4 h-[2px] bg-current" />
                            </div>
                        </IconSquare>

                        <IconSquare
                            disabled={!frame.enabled}
                            active={frame.pages === "all"}
                            onClick={() => setFrame(f => ({ ...f, pages: "all" }))}
                        >
                            <div className="flex gap-[2px]">
                                <div className="w-[2px] h-4 bg-current" />
                                <div className="w-[2px] h-4 bg-current" />
                            </div>
                        </IconSquare>
                    </Row>

                    {/* Type */}
                    <Row label="Typ:">

                        {/* Single */}
                        <IconSquare
                            active={frame.type === "single"}
                            disabled={!frame.enabled}
                            onClick={() => setFrame(f => ({ ...f, type: "single" }))}
                        >
                            <div className="w-[2px] h-4 bg-current" />
                        </IconSquare>

                        {/* Double */}
                        <IconSquare
                            active={frame.type === "double"}
                            disabled={!frame.enabled}
                            onClick={() => setFrame(f => ({ ...f, type: "double" }))}
                        >
                            <div className="flex gap-[2px]">
                                <div className="w-[2px] h-4 bg-current" />
                                <div className="w-[2px] h-4 bg-current" />
                            </div>
                        </IconSquare>

                        {/* Outline Thick */}
                        <IconSquare
                            active={frame.type === "outline-thick"}
                            disabled={!frame.enabled}
                            onClick={() => setFrame(f => ({ ...f, type: "outline-thick" }))}
                        >
                            <div className="flex gap-[2px]">
                                <div className="w-[2px] h-4 bg-current" />
                                <div className="w-[4px] h-4 bg-current" />
                            </div>
                        </IconSquare>

                        {/* Inline Thick */}
                        <IconSquare
                            active={frame.type === "inline-thick"}
                            disabled={!frame.enabled}
                            onClick={() => setFrame(f => ({ ...f, type: "inline-thick" }))}
                        >
                            <div className="flex gap-[2px]">
                                <div className="w-[2px] h-4 bg-current" />
                                <div className="w-[4px] h-4 bg-current" />
                            </div>
                        </IconSquare>

                    </Row>


                    {/* Style */}
                    <Row label="Stil:">
                        <IconSquare
                            active={frame.style === "round"}
                            disabled={!frame.enabled}
                            onClick={() => setFrame(f => ({ ...f, style: "round" }))}
                        >
                            <div className="w-[2px] h-4 bg-current rounded-full" />
                        </IconSquare>

                        <IconSquare
                            active={frame.style === "dash"}
                            disabled={!frame.enabled}
                            onClick={() => setFrame(f => ({ ...f, style: "dash" }))}
                        >
                            <div className="flex flex-col gap-[2px]">
                                <div className="w-[2px] h-[4px] bg-current" />
                                <div className="w-[2px] h-[4px] bg-current" />
                                <div className="w-[2px] h-[4px] bg-current" />
                            </div>
                        </IconSquare>

                        <IconSquare
                            active={frame.style === "dot"}
                            disabled={!frame.enabled}
                            onClick={() => setFrame(f => ({ ...f, style: "dot" }))}
                        >
                            <div className="flex flex-col gap-[2px]">
                                <div className="w-[2px] h-[2px] bg-current rounded-full" />
                                <div className="w-[2px] h-[2px] bg-current rounded-full" />
                                <div className="w-[2px] h-[2px] bg-current rounded-full" />
                                <div className="w-[2px] h-[2px] bg-current rounded-full" />
                                <div className="w-[2px] h-[2px] bg-current rounded-full" />
                            </div>
                        </IconSquare>

                        <IconSquare
                            active={frame.style === "mix"}
                            disabled={!frame.enabled}
                            onClick={() => setFrame(f => ({ ...f, style: "mix" }))}
                        >
                            <div className="flex flex-col gap-[2px]">
                                <div className="w-[2px] h-[4px] bg-current" />
                                <div className="w-[2px] h-[2px] bg-current rounded-full" />
                                <div className="w-[2px] h-[4px] bg-current" />
                                <div className="w-[2px] h-[2px] bg-current rounded-full" />
                            </div>
                        </IconSquare>
                    </Row>


                    {/* Shape */}
                    <Row label="Form:">

                        <IconSquare
                            active={frame.shape === "square"}
                            disabled={!frame.enabled}
                            onClick={() => setFrame(f => ({ ...f, shape: "square" }))}
                        >
                            <div className="w-4 h-4 border border-current" />
                        </IconSquare>

                        <IconSquare
                            active={frame.shape === "round"}
                            disabled={!frame.enabled}
                            onClick={() => setFrame(f => ({ ...f, shape: "round" }))}
                        >
                            <div className="w-4 h-4 border border-current rounded-full" />
                        </IconSquare>

                        <IconSquare
                            disabled={frame.shape !== "round"}
                            onClick={() =>
                                setFrame(f => ({
                                    ...f,
                                    radius: Math.max(MIN_RADIUS, f.radius - RADIUS_STEP),
                                }))
                            }
                        >
                            −
                        </IconSquare>

                        <IconSquare
                            disabled={frame.shape !== "round"}
                            onClick={() =>
                                setFrame(f => ({
                                    ...f,
                                    radius: Math.min(MAX_RADIUS, f.radius + RADIUS_STEP),
                                }))
                            }
                        >
                            +
                        </IconSquare>

                        {/* <div className="relative w-4 h-4">
                            <div className="absolute top-1/2 left-0 w-4 h-[2px] bg-current -translate-y-1/2" />
                            <div className="absolute left-1/2 top-0 h-4 w-[2px] bg-current -translate-x-1/2" />
                        </div> */}
                        {/* </IconSquare> */}
                    </Row>


                </div>
                <div className="bg-blue-50 border border-blue-200 rounded-[10px] p-4 w-[300px] h-fit  text-sm text-blue-800 flex gap-3 mt-3">
                    <div className="w-[20px] h-[20px] p-3 rounded-full bg-blue-700 text-white flex items-center justify-center font-bold">
                        i
                    </div>
                    <p>

                        Sobald Sie den Rahmen aktiviert haben, können Sie ihn nach Ihren Wünschen anpassen.
                        Sie können die Dicke, die Linienform und den Stil des Rahmens bestimmen.
                    </p>

                </div>

                {/* INFO BOX */}

            </div >

        </>
    );
}
function StampFrame({
    frame,
    STAMP_W,
    STAMP_H,
    color = "black",
}: {
    frame: FrameConfig;
    STAMP_W: number;
    STAMP_H: number;
    color?: string;
}) {
    const GAP = 1; // fixed gap between double borders

    const outerStroke = frame.strength;
    const innerStroke = frame.type === "double" ? frame.strength : 0;


    const outerOffset = outerStroke / 2 + 2;

    const outerX = outerOffset;
    const outerY = outerOffset;
    const outerW = STAMP_W - outerOffset * 2;
    const outerH = STAMP_H - outerOffset * 2;


    const innerOffset =
        outerOffset + outerStroke + GAP + innerStroke / 2;

    const innerX = innerOffset;
    const innerY = innerOffset;
    const innerW = STAMP_W - innerOffset * 2;
    const innerH = STAMP_H - innerOffset * 2;
    const x1 = outerOffset;
    const y1 = outerOffset;
    const x2 = STAMP_W - outerOffset;
    const y2 = STAMP_H - outerOffset;
    /* ================= STYLE ================= */

    let dashArray: string | undefined;
    if (frame.style === "dash") dashArray = "6 4";
    if (frame.style === "dot") dashArray = "2 3";
    if (frame.style === "mix") dashArray = "6 3 2 3";

    const SVG_MAX_RADIUS = Math.min(outerW, outerH) / 2;
    const rx =
        frame.shape === "round"
            ? Math.min(frame.radius, SVG_MAX_RADIUS)
            : 0;

    const commonStroke = {
        stroke: color,
        strokeDasharray: dashArray,
        fill: "none",
        strokeLinecap: "round" as const,
    };

    /* ================= STROKE WIDTH BY TYPE ================= */



    const getStrokePair = () => {
        const base = frame.strength; // strength controls thickness

        switch (frame.type) {
            case "single":
                return { outer: base, inner: 0 };

            case "double":
                return { outer: base, inner: base };

            case "outline-thick":
                return { outer: base + 0.5, inner: base };

            case "inline-thick":
                return { outer: base, inner: base + 0.5 };
        }
    };


    const { outer, inner } = getStrokePair();

    return (
        <>
            {/* ================= FULL FRAME ================= */}
            {frame.pages === "single" && (
                <>
                    {/* OUTER */}
                    <rect
                        x={outerX}
                        y={outerY}
                        width={outerW}
                        height={outerH}
                        rx={rx}
                        ry={rx}
                        strokeWidth={outer}
                        {...commonStroke}
                    />

                    {/* INNER */}
                    {inner > 0 && (
                        <rect
                            x={innerX}
                            y={innerY}
                            width={innerW}
                            height={innerH}
                            rx={rx}
                            ry={rx}
                            strokeWidth={inner}
                            {...commonStroke}
                        />
                    )}
                </>
            )}

            {/* ================= TOP + BOTTOM ================= */}
            {frame.pages === "double" && (
                <>
                    {/* TOP */}
                    <line
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y1}
                        strokeWidth={outer}
                        {...commonStroke}
                    />
                    {inner > 0 && (
                        <line
                            x1={x1}
                            y1={y1 + GAP}
                            x2={x2}
                            y2={y1 + GAP}
                            strokeWidth={inner}
                            {...commonStroke}
                        />
                    )}

                    {/* BOTTOM */}
                    <line
                        x1={x1}
                        y1={y2}
                        x2={x2}
                        y2={y2}
                        strokeWidth={outer}
                        {...commonStroke}
                    />
                    {inner > 0 && (
                        <line
                            x1={x1}
                            y1={y2 - GAP}
                            x2={x2}
                            y2={y2 - GAP}
                            strokeWidth={inner}
                            {...commonStroke}
                        />
                    )}
                </>
            )}

            {/* ================= LEFT + RIGHT ================= */}
            {frame.pages === "all" && (
                <>
                    {/* LEFT */}
                    <line
                        x1={x1}
                        y1={y1}
                        x2={x1}
                        y2={y2}
                        strokeWidth={outer}
                        {...commonStroke}
                    />
                    {inner > 0 && (
                        <line
                            x1={x1 + GAP}
                            y1={y1}
                            x2={x1 + GAP}
                            y2={y2}
                            strokeWidth={inner}
                            {...commonStroke}
                        />
                    )}

                    {/* RIGHT */}
                    <line
                        x1={x2}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        strokeWidth={outer}
                        {...commonStroke}
                    />
                    {inner > 0 && (
                        <line
                            x1={x2 - GAP}
                            y1={y1}
                            x2={x2 - GAP}
                            y2={y2}
                            strokeWidth={inner}
                            {...commonStroke}
                        />
                    )}
                </>
            )}
        </>
    );
}


function GraphicPanel({
    stampImage,
    setStampImage,
    onSelect,
    STAMP_W,
    STAMP_H,
    frame,
    lines,
    stampColor,
    dateArea
}: {
    stampImage: StampImage | null;
    setStampImage: React.Dispatch<React.SetStateAction<StampImage | null>>;
    onSelect: (img: StampImage) => void;
    STAMP_W: number;
    STAMP_H: number;
    frame: FrameConfig;
    lines: Line[];
    stampColor: string;
    dateArea?: { x: number; y: number; width: number; height: number } | null;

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

                // 🔥 COLOR CONVERSION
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
                    x: (() => {
                        if (!dateArea) return (STAMP_W - 20) / 2;
                        // date on left → place to the right of date area
                        if (dateArea.x === 0) return dateArea.width + 5;
                        // date on right → place to the left of date area
                        if (dateArea.x > STAMP_W * 0.6) return dateArea.x - 25;
                        // date top/bottom/center → center horizontally
                        return (STAMP_W - 20) / 2;
                    })(),
                    y: (() => {
                        if (!dateArea) return (STAMP_H - 20) / 2;
                        // date on left or right → center vertically
                        if (dateArea.x === 0 || dateArea.x > STAMP_W * 0.6) return (STAMP_H - 20) / 2;
                        // date on top → place below date
                        if (dateArea.y <= 5) return dateArea.y + dateArea.height + 5;
                        // date on bottom → place above date
                        if (dateArea.y > STAMP_H * 0.6) return dateArea.y - 25;
                        // date center → place above date
                        return dateArea.y - 25;
                    })(),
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
                const gray =
                    0.299 * data[i] +
                    0.587 * data[i + 1] +
                    0.114 * data[i + 2];

                const rgb = hexToRgb(stampColor);

                if (gray > threshold) {
                    data[i + 3] = 0;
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
            <div className="mt-6 flex md:flex-row flex-col justify-between gap-[50px]">
                {/* LEFT - Upload Area */}
                <div className="w-full h-[100px] py-[20px] border-2 border-dashed border-green-500 text-center
                 rounded-xl cursor-pointer justify-center items-center"
                    onClick={() => fileInputRef.current?.click()}>
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        hidden
                        onChange={handleFileChange}
                    />

                    <button

                        className="text-green-600 text-lg font-medium cursor-pointer"
                    >
                        Datei auswählen
                    </button>

                    <p className="text-sm text-gray-500 mt-2">
                        Oder ziehen Sie eine Datei in diesen Bereich.
                    </p>
                </div>

                {/* RIGHT - Controls */}
                {stampImage && (
                    <div className="border border-blue-900 md:p-4 p-3 rounded-lg md:w-[400px] mx-auto">

                        {/* Preview */}
                        <div className="mb-4 flex items-center justify-center h-[120px]">
                            <img
                                src={stampImage.src}
                                className="max-h-[100px] object-contain" />
                        </div>

                        {/* Alignment Grid */}
                        <div className="flex justify-between">
                            <div className="grid grid-cols-3 gap-1 w-[140px]">
                                {alignIcons.map((icon, index) => {
                                    const i = Math.floor(index / 3); // row
                                    const j = index % 3;             // column

                                    return (
                                        <button
                                            key={index}
                                            className="border"
                                            onClick={() =>
                                                setStampImage(img => {
                                                    if (!img) return img;

                                                    const padding = frame?.enabled
                                                        ? 4 + frame.strength * 2
                                                        : 0;

                                                    const safeLeft = padding;
                                                    const safeTop = padding;
                                                    const safeRight = STAMP_W - padding;
                                                    const safeBottom = STAMP_H - padding;

                                                    const availableW = safeRight - safeLeft;
                                                    const availableH = safeBottom - safeTop;

                                                    const newX =
                                                        safeLeft + (availableW - img.width) * (j / 2);

                                                    const newY =
                                                        safeTop + (availableH - img.height) * (i / 2);

                                                    return {
                                                        ...img,
                                                        x: clamp(newX, safeLeft, safeRight - img.width),
                                                        y: clamp(newY, safeTop, safeBottom - img.height),
                                                    };
                                                })
                                            }
                                        >
                                            <Image
                                                src={icon}
                                                alt="align"
                                                width={42}
                                                height={42}
                                            />
                                        </button>
                                    );
                                })}
                            </div>

                            <div>

                                {/* Move Controls */}
                                <div className="flex justify-center gap-2 mb-2">

                                    <IconBtn
                                        onClick={() =>
                                            setStampImage(img =>
                                                img && { ...img, y: img.y - 5 }
                                            )
                                        }>
                                        <Image src="/assets/Linear/Arrows/top.svg"
                                            alt="top" width={15} height={15} />

                                    </IconBtn>

                                </div>

                                <div className="flex justify-center gap-2 ">

                                    <IconBtn
                                        onClick={() =>
                                            setStampImage(img =>
                                                img && { ...img, x: img.x - 5 }
                                            )
                                        }>
                                        <Image src="/assets/Linear/Arrows/left.svg"
                                            alt="left" width={9} height={9} />

                                    </IconBtn>


                                    <IconBtn
                                        onClick={() =>
                                            setStampImage(img =>
                                                img && { ...img, x: img.x + 5 }
                                            )
                                        }>
                                        <Image src="/assets/Linear/Arrows/right.svg"
                                            alt="right" width={9} height={9} />

                                    </IconBtn>

                                </div>

                                <div className="flex justify-center mt-2">
                                    <IconBtn
                                        onClick={() =>
                                            setStampImage(img =>
                                                img && { ...img, y: img.y + 5 }
                                            )
                                        }>
                                        <Image src="/assets/Linear/Arrows/bottom.svg"
                                            alt="bottom" width={15} height={15} />

                                    </IconBtn>

                                </div>
                            </div>
                        </div>
                        {/* Size Control */}
                        <div className="flex items-center mt-4 gap-3 mb-4 text-white">

                            {/* MINUS */}
                            <button
                                onClick={() =>
                                    setStampImage(img =>
                                        img && {
                                            ...img,
                                            width: Math.max(30, img.width - 10),
                                            height: Math.max(30, img.height - 10),
                                        }
                                    )
                                }
                            >
                                <div className="w-[30px] h-[30px] bg-blue-900 flex items-center justify-center rounded-[4px] text-[22px]">
                                    –
                                </div>
                            </button>

                            {/* SLIDER */}
                            <input
                                type="range"
                                min={2}
                                max={200}
                                value={stampImage.width}
                                onChange={(e) =>
                                    setStampImage(img =>
                                        img && {
                                            ...img,
                                            width: Number(e.target.value),
                                            height: Number(e.target.value),
                                        }
                                    )
                                }
                                className="flex-1 h-[6px] bg-gray-300 rounded-full appearance-none cursor-pointer
        [&::-webkit-slider-thumb]:appearance-none
        [&::-webkit-slider-thumb]:w-5
        [&::-webkit-slider-thumb]:h-5
        [&::-webkit-slider-thumb]:bg-blue-900
        [&::-webkit-slider-thumb]:rounded-full
        [&::-webkit-slider-thumb]:cursor-pointer"
                            />

                            {/* PLUS */}
                            <button
                                onClick={() =>
                                    setStampImage(img =>
                                        img && {
                                            ...img,
                                            width: Math.min(200, img.width + 10),
                                            height: Math.min(200, img.height + 10),
                                        }
                                    )
                                }
                            >
                                <div className="w-[30px] h-[30px] bg-blue-900 flex items-center justify-center rounded-[4px] text-[22px]">
                                    +
                                </div>
                            </button>
                        </div>


                        {/* Remove */}
                        <button
                            onClick={() => setStampImage(null)}
                            className="bg-blue-900 text-white w-full py-2 rounded"
                        >
                            Bild entfernen
                        </button>
                    </div>
                )}
            </div>

            {open && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
                    <div className="bg-white p-6 rounded-xl w-[600px]">
                        <h2 className="text-lg font-semibold mb-4">
                            Wählen Sie Stempelversion
                        </h2>

                        <div className="grid grid-cols-5 gap-4">
                            {previews.map((src, index) => (
                                <button
                                    key={index}
                                    onClick={() => {
                                        onSelect((prevImg => {
                                            const defaultSize = 2;

                                            // If text exists → place image LEFT
                                            const hasText = lines.some(l => l.text.trim() !== "");

                                            if (hasText) {
                                                return {
                                                    src,
                                                    width: defaultSize,
                                                    height: defaultSize,
                                                    x: 10,
                                                    y: (STAMP_H - defaultSize) / 2,
                                                };
                                            }

                                            // If no text → center
                                            return {
                                                src,
                                                width: defaultSize,
                                                height: defaultSize,
                                                x: (STAMP_W - defaultSize) / 2,
                                                y: (STAMP_H - defaultSize) / 2,
                                            };
                                        })());

                                        setOpen(false);
                                    }}
                                    className="border p-2 hover:border-blue-500"
                                >
                                    <img
                                        src={src}
                                        className="w-full h-[80px] object-contain"
                                    />
                                    <div className="text-xs mt-2 text-center">
                                        {20 + index * 20}%
                                    </div>
                                </button>
                            ))}
                        </div>

                        <button
                            onClick={() => setOpen(false)}
                            className="mt-6 bg-gray-200 px-4 py-2 rounded"
                        >
                            Abbrechen
                        </button>
                    </div>
                </div>
            )}
        </>


    );

}

function ImageControlPanel({
    stampImage,
    setStampImage,
    STAMP_W,
    STAMP_H,
    frame,
}: {
    stampImage: StampImage | null;
    setStampImage: React.Dispatch<React.SetStateAction<StampImage | null>>;
    STAMP_W: number;
    STAMP_H: number;
    frame?: FrameConfig;
}) {
    if (!stampImage) return null;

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

    return (
        <div className="border border-blue-900 p-4 rounded-[20px] md:w-[400px] ">
            {/* Preview */}
            <div className="mb-4 flex items-center justify-center h-[120px]">
                <img
                    src={stampImage.src}
                    className="max-h-[100px] object-contain"
                />
            </div>

            {/* Alignment Grid */}
            <div className="flex justify-between">
                <div className="grid grid-cols-3 gap-1 w-[140px]">
                    {alignIcons.map((icon, index) => {
                        const i = Math.floor(index / 3);
                        const j = index % 3;

                        return (
                            <button
                                key={index}
                                className="border"
                                onClick={() =>
                                    setStampImage(img => {
                                        if (!img) return img;

                                        const padding = frame?.enabled
                                            ? 4 + frame.strength * 2
                                            : 0;

                                        const safeLeft = padding;
                                        const safeTop = padding;
                                        const safeRight = STAMP_W - padding;
                                        const safeBottom = STAMP_H - padding;

                                        const availableW = safeRight - safeLeft;
                                        const availableH = safeBottom - safeTop;

                                        const newX =
                                            safeLeft + (availableW - img.width) * (j / 2);

                                        const newY =
                                            safeTop + (availableH - img.height) * (i / 2);

                                        return {
                                            ...img,
                                            x: clamp(newX, safeLeft, safeRight - img.width),
                                            y: clamp(newY, safeTop, safeBottom - img.height),
                                        };
                                    })
                                }
                            >
                                <Image src={icon} alt="align" width={41} height={41} />
                            </button>
                        );
                    })}
                </div>

                {/* Move Buttons */}
                <div>
                    <div className="flex justify-center gap-2 mb-2">
                        <IconBtn onClick={() =>
                            setStampImage(img => img && { ...img, y: img.y - 5 })
                        }>
                            <Image src="/assets/Linear/Arrows/top.svg"
                                alt="top"
                                width={15}
                                height={15}
                            />
                        </IconBtn>
                    </div>

                    <div className="flex justify-center gap-2">
                        <IconBtn onClick={() =>
                            setStampImage(img => img && { ...img, x: img.x - 5 })
                        }>
                            <Image src="/assets/Linear/Arrows/left.svg"
                                alt="left"
                                width={9}
                                height={9}
                            />
                        </IconBtn>

                        <IconBtn onClick={() =>
                            setStampImage(img => img && { ...img, x: img.x + 5 })
                        }>
                            <Image src="/assets/Linear/Arrows/right.svg"
                                alt="right"
                                width={9}
                                height={9}
                            />
                        </IconBtn>
                    </div>

                    <div className="flex justify-center mt-2">
                        <IconBtn onClick={() =>
                            setStampImage(img => img && { ...img, y: img.y + 5 })
                        }>
                            <Image src="/assets/Linear/Arrows/bottom.svg"
                                alt="bottom"
                                width={15}
                                height={15}
                            />
                        </IconBtn>
                    </div>
                </div>
            </div>


            {/* Size Slider */}
            <SizeSlider
                stampImage={stampImage}
                setStampImage={setStampImage}
                STAMP_W={STAMP_W}
                STAMP_H={STAMP_H}
                frame={frame}
            />


            {/* Remove */}
            <button
                onClick={() => setStampImage(null)}
                className="bg-blue-900 text-white w-full py-2 rounded"
            >
                Bild entfernen
            </button>
        </div>
    );
}



function ClipartPanel({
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
    dateArea?: { x: number; y: number; width: number; height: number } | null;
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
            setStampImage({
                src: reader.result as string,
                width: 20,
                height: 20,
                x: (() => {
                    if (!dateArea) return (STAMP_W - 20) / 2;
                    // date on left → place to the right of date area
                    if (dateArea.x === 0) return dateArea.width + 5;
                    // date on right → place to the left of date area
                    if (dateArea.x > STAMP_W * 0.6) return dateArea.x - 25;
                    // date top/bottom/center → center horizontally
                    return (STAMP_W - 20) / 2;
                })(),
                y: (() => {
                    if (!dateArea) return (STAMP_H - 20) / 2;
                    // date on left or right → center vertically
                    if (dateArea.x === 0 || dateArea.x > STAMP_W * 0.6) return (STAMP_H - 20) / 2;
                    // date on top → place below date
                    if (dateArea.y <= 5) return dateArea.y + dateArea.height + 5;
                    // date on bottom → place above date
                    if (dateArea.y > STAMP_H * 0.6) return dateArea.y - 25;
                    // date center → place above date
                    return dateArea.y - 25;
                })(),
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
        <div className="mt-6   w-full">

            {/* LEFT - Category */}
            <div className="w-[250px]">
                <label className="text-sm font-medium mb-2 block">
                    Kategorie auswählen
                </label>

                <select
                    value={selectedCategory}
                    onChange={(e) =>
                        setSelectedCategory(e.target.value as ClipartCategory)
                    }
                    className="w-full border border-gray-300 px-2 py-2 rounded outline-none"
                >
                    {categories.map((cat) => (
                        <option key={cat} value={cat}>
                            {cat}
                        </option>
                    ))}
                </select>
            </div>

            {/* RIGHT - GRID */}
            <div className="flex md:flex-row flex-col justify-between mt-8 gap-8">
                <div className=" border border-black rounded-[20px] md:w-[70%]  p-3">

                    <div className="grid grid-cols-5 gap-4">
                        {CLIPART_DATA[selectedCategory].map((src, index) => (
                            <div
                                key={index}
                                onClick={() =>
                                    handleSelect(`/assets/clipart/${colorFolder}/${src.split("/").pop()}`)
                                }
                                className="border border-black  hover:bg-gray-100 transition p-1"
                            >
                                <div className="border border-gray-400 flex justify-center py-3">

                                    <Image
                                        src={`/assets/clipart/${colorFolder}/${src.split("/").pop()}`}
                                        alt="clipart"
                                        width={70}
                                        height={70}
                                        className="object-contain w-fit lg:h-[80px] md:h-[70px]"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <ImageControlPanel
                    stampImage={stampImage}
                    setStampImage={setStampImage}
                    STAMP_W={STAMP_W}
                    STAMP_H={STAMP_H}
                    frame={frame}
                />
            </div>



        </div>
    );

}


function ToggleSwitch() {
    const [enabled, setEnabled] = useState(false);

    return (
        <div className="flex items-center gap-3">

            <h1 className="lg:text-[16px] text-[14px] font-medium ">Automatic font adjustment:</h1>
            <button
                onClick={() => setEnabled(!enabled)}
                className={`relative lg:w-12 lg:h-6 w-10 h-5 rounded-full transition-colors duration-200
          ${enabled ? "bg-green-700" : "bg-gray-300"}
        `}
            >
                <span
                    className={`absolute top-0.5 left-0.5 lg:w-5 lg:h-5 w-4 h-4 bg-white rounded-full transition-transform duration-200
            ${enabled ? "translate-x-6" : "translate-x-0"}
          `}
                />
            </button>
            <span className="lg:text-[16px] text-[14px] font-medium w-[30px] ">
                {enabled ? "Yes" : "No"}
            </span>
        </div>
    );
}

function IconBtn({
    children,
    active = false,
    disabled = false,
    onClick,
}: {
    children: React.ReactNode;
    active?: boolean;
    disabled?: boolean;
    onClick?: () => void;
}) {
    return (
        <button
            onClick={onClick}
            className={`w-8 h-8 border rounded-[3px]
              flex items-center justify-center text-xs transition
              ${active
                    ? "bg-blue-900 text-white border-blue-900"
                    : "border-gray-300 hover:bg-gray-100"
                }`}
        >
            {children}
        </button>
    );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
    return (
        <div className="flex items-center gap-4">
            <span className="w-[80px] text-sm font-medium">{label}</span>
            <div className="flex gap-2">{children}</div>
        </div>
    );
}
function IconSquare({
    children,
    active = false,
    disabled = false,
    onClick,
}: {
    children: React.ReactNode;
    active?: boolean;
    disabled?: boolean;
    onClick?: () => void;
}) {
    return (
        <button
            disabled={disabled}
            onClick={!disabled ? onClick : undefined}
            className={`w-8 h-8 border rounded-[6px] flex items-center justify-center text-sm transition
        ${disabled
                    ? "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed"
                    : active
                        ? "bg-green-600 text-white border-green-600"
                        : "bg-white border-gray-300 hover:bg-gray-100"
                }
      `}
        >
            {children}
        </button>
    );
}


function ToggleBtn({
    children,
    active,
    onClick,
}: {
    children: React.ReactNode;
    active: boolean;
    onClick: () => void;
}) {
    return (
        <button
            onClick={onClick}
            className={`px-2 py-1 rounded-[5px] text-sm border
        ${active
                    ? "bg-green-600 text-white border-green-600"
                    : "bg-white border-gray-300"}
      `}
        >
            {children}
        </button>
    );
}


function FontDropdown({
    value,
    onChange,
}: {
    value: FontOption;
    onChange: (font: FontOption) => void;
}) {
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) {
                setOpen(false);
            }
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);

    return (
        <div className="relative" ref={ref}>
            {/* Trigger */}
            <button
                onClick={() => setOpen(v => !v)}
                className="w-full border border-gray-300 px-2 py-1 rounded-[3px]
        flex justify-between items-center text-sm bg-white"
            >
                <span className="truncate">{value.name}</span>
                <FaCaretDown size={12} />
            </button>

            {/* Dropdown */}
            {open && (
                <div
                    className="absolute z-[100] top-full mt-2 md:w-[520px] w-[290px]
          bg-white border border-gray-400 shadow-xl
          max-h-[300px] overflow-y-auto"
                >
                    <div className="grid md:grid-cols-2 grid-cols-2">
                        {FONTS.map(font => (
                            <button
                                key={font.name}
                                onClick={() => {
                                    onChange(font);
                                    setOpen(false);
                                }}
                                className="border md:p-3 p-2 text-left hover:bg-gray-100"
                            >
                                <div className="md:text-xs text-[12px] text-gray-600 mb-1">
                                    {font.name}
                                </div>
                                <div className={`md:text-2xl text-[20px] ${font.css}`}>
                                    Ihr Text
                                </div>
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}


function FontSizeDropdown({
    value,
    onChange,
}: {
    value: string;
    onChange: (size: string) => void;
}) {
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) {
                setOpen(false);
            }
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);

    return (
        <div className="relative" ref={ref}>
            {/* Trigger */}
            <button
                onClick={() => setOpen(v => !v)}
                className="w-full border border-gray-300 px-2 py-1 rounded-[3px]
        flex justify-between items-center text-sm bg-white"
            >
                <span className="truncate">{value}</span>
                <FaCaretDown size={12} />
            </button>

            {/* Dropdown */}
            {open && (
                <div
                    className="absolute z-[100] top-full mt-2 w-[120px]
          bg-white border border-gray-400 shadow-xl
          max-h-[260px] overflow-y-auto"
                >
                    {FONT_SIZES.map(size => (
                        <button
                            key={size}
                            onClick={() => {
                                onChange(size);
                                setOpen(false);
                            }}
                            className={`w-full px-3 py-1.5 text-left text-sm
              hover:bg-blue-50
              ${value === size ? "bg-blue-100 font-medium" : ""}`}
                        >
                            {size}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}


function getAutoFontSize(text: string, maxWidth: number) {
    if (typeof window === "undefined") {
        return 24;
    }

    let size = 80;
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    if (!ctx) return 24;

    while (size > 8) {
        ctx.font = `${size}px Arial`;
        if (ctx.measureText(text).width <= maxWidth) {
            return size;
        }
        size--;
    }
    return 8;
}

function measureTextMetrics(
    text: string,
    fontSize: number,
    fontFamily = "Arial"
) {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    if (!ctx) {
        const ascent = fontSize * 0.8;
        const descent = fontSize * 0.2;
        return { ascent, descent, height: ascent + descent };
    }

    ctx.font = `${fontSize}px ${fontFamily}`;
    const m = ctx.measureText(text);

    const ascent = m.actualBoundingBoxAscent ?? fontSize * 0.8;
    const descent = m.actualBoundingBoxDescent ?? fontSize * 0.2;

    return {
        ascent,
        descent,
        height: ascent + descent,
    };
}


function measureTextWidth(
    text: string,
    fontSize: number,
    fontFamily = "Arial"
) {
    if (typeof window === "undefined") return 0;

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    if (!ctx) return 0;

    ctx.font = `${fontSize}px ${fontFamily}`;
    return ctx.measureText(text).width;
}


function moveLine(
    line: Line,
    dx: number,
    dy: number,
    CANVAS_W: number,
    STAMP_W: number,
    STAMP_H: number,
    frame?: FrameConfig
) {
    const ONE_MM_PX = 96 / 25.4;
    const TEXT_SAFE_PADDING = ONE_MM_PX;
    const frameThickness = frame?.enabled
        ? frame.strength + (frame.type === "double" ? frame.strength + 1 : 0)
        : 0;

    // Always keep 2px padding from content
    const safePadding = TEXT_SAFE_PADDING + frameThickness;

    const safeLeft = safePadding;
    const safeRight = STAMP_W - safePadding;
    const safeTop = safePadding;
    const safeBottom = STAMP_H - safePadding;

    const fontSizePx =
        line.size === "Auto"
            ? getAutoFontSize(line.text, CANVAS_W)
            : parseFloat(line.size);

    const baseWidth = measureTextWidth(
        line.text,
        fontSizePx,
        line.font.family
    );

    const letterSpacingExtra =
        (line.text.length - 1) * line.letterSpacing;

    const textWidth = baseWidth + letterSpacingExtra;

    const metrics = measureTextMetrics(
        line.text,
        fontSizePx,
        line.font.family
    );

    const textHeight = metrics.ascent + metrics.descent;
    // always 2px left & right padding
    // ===== FRAME SAFE AREA =====


    let minX = 0;
    let maxX = 0;

    /* ---------- X LIMITS BASED ON ALIGN ---------- */

    if (line.align === "left") {
        minX = safeLeft;
        maxX = safeRight - textWidth;
    }

    if (line.align === "center") {
        minX = safeLeft + textWidth / 2 - STAMP_W / 2;
        maxX = safeRight - textWidth / 2 - STAMP_W / 2;
    }

    if (line.align === "right") {
        minX = safeLeft + textWidth - STAMP_W;
        maxX = safeRight - STAMP_W;
    }

    /* ---------- Y LIMITS ---------- */

    let minY = 0;
    let maxY = 0;

    if (line.verticalAlign === "top") {
        minY = safeTop;
        maxY = safeBottom - textHeight;
    }

    if (line.verticalAlign === "center") {
        minY = safeTop - STAMP_H / 2 + textHeight / 2;
        maxY = safeBottom - STAMP_H / 2 - textHeight / 2;
    }

    if (line.verticalAlign === "bottom") {
        minY = safeTop + textHeight - STAMP_H;
        maxY = safeBottom - STAMP_H;
    }



    return {
        ...line,
        x: clamp(line.x + dx, minX, maxX),
        y: clamp(line.y + dy, minY, maxY),
    };
}

function SizeSlider({
    stampImage,
    setStampImage,
    STAMP_W,
    STAMP_H,
    frame,
}: {
    stampImage: StampImage;
    setStampImage: React.Dispatch<React.SetStateAction<StampImage | null>>;
    STAMP_W: number;
    STAMP_H: number;
    frame?: FrameConfig;
}) {
    const padding = frame?.enabled ? 4 + frame.strength * 2 : 0;

    const safeWidth = STAMP_W - padding * 2;
    const safeHeight = STAMP_H - padding * 2;

    const MIN = 2;
    const MAX = 200;

    const handleChange = (value: number) => {
        setStampImage(img =>
            img && {
                ...img,
                width: value,
                height: value,
            }
        );
    };

    return (
        <div className="flex items-center mt-4 gap-3 mb-4 text-white">

            {/* MINUS */}
            <button
                onClick={() =>
                    handleChange(Math.max(MIN, stampImage.width - 10))
                }
            >
                <div className="w-[30px] h-[30px] bg-blue-900 flex items-center justify-center rounded-[4px] text-[22px]">
                    –
                </div>
            </button>

            {/* SLIDER */}
            <input
                type="range"
                min={MIN}
                max={MAX}
                value={stampImage.width}
                onChange={(e) => handleChange(Number(e.target.value))}
                className="flex-1 h-[6px] bg-gray-300 rounded-full appearance-none cursor-pointer
                [&::-webkit-slider-thumb]:appearance-none
                [&::-webkit-slider-thumb]:w-5
                [&::-webkit-slider-thumb]:h-5
                [&::-webkit-slider-thumb]:bg-blue-900
                [&::-webkit-slider-thumb]:rounded-full
                [&::-webkit-slider-thumb]:cursor-pointer"
            />

            {/* PLUS */}
            <button
                onClick={() =>
                    handleChange(Math.min(MAX, stampImage.width + 10))
                }
            >
                <div className="w-[30px] h-[30px] bg-blue-900 flex items-center justify-center rounded-[4px] text-[22px]">
                    +
                </div>
            </button>
        </div>
    );
}

