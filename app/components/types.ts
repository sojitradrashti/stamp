"use client"

import jsPDF from "jspdf";

export type FontOption = {
    name: string;
    css: string;
    family: string;
};

export type Line = {
    text: string;
    font: FontOption;
    size: string;
    bold: boolean;
    italic: boolean;
    underline: boolean;
    inverted: boolean;
    invertPadding: number;
    align: "left" | "center" | "right";
    verticalAlign: "top" | "center" | "bottom";
    letterSpacing: number;
    x: number;
    y: number;
    angleOffset?: number;
    radiusOffset?: number;


};
export type FrameBorderType =
    | "single"
    | "double"
    | "outline-thick"
    | "inline-thick";

export type FrameConfig = {
    strength: number;

    outerStrength: number;
    innerStrength: number;

    outerType: FrameBorderType;
    innerType: FrameBorderType;


    outerStyle: "round" | "dash" | "dot" | "mix";
    innerStyle: "round" | "dash" | "dot" | "mix";

    shape: "square" | "round" | "oval";


    outerEnabled: boolean;
    innerEnabled: boolean;
    innerOffset: number;
    radius?: number;
    rx?: number;
    ry?: number;
    frameColor?: string;

};




export type StampImage = {
    src: string;
    width: number;
    height: number;
    x: number;
    y: number;
};


export const FONTS: FontOption[] = [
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

export const FONT_SIZES = [
    // 6 to 12 (0.5 step)
    ...Array.from({ length: 13 }, (_, i) => (6 + i * 0.5).toFixed(1))
        .map(n => `${parseFloat(n)}pt`),

    // 13 to 196 (1 step)
    ...Array.from({ length: 184 }, (_, i) => `${13 + i}pt`)
];

export const CLIPART_DATA = {
    Blumen: [
        "/assets/clipart/flowers-1.svg",
        "/assets/clipart/flowers-2.svg",
        "/assets/clipart/flowers-3.svg",
        "/assets/clipart/flowers-4.svg",
        "/assets/clipart/flowers-5.svg",
        "/assets/clipart/flowers-6.svg",
    ],
    Komisch: [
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

export const MIN_INVERT_PADDING = 2;
export const MAX_INVERT_PADDING = 16;
export const LINE_GAP_PX = 4;

export const createEmptyLine = (): Line => ({
    text: "",
    font: FONTS[0],
    size: "12pt",
    bold: false,
    italic: false,
    underline: false,
    inverted: false,
    invertPadding: 6,
    align: "center",
    verticalAlign: "center",
    letterSpacing: 0,
    x: 0,
    y: 0,
});

export function clamp(value: number, min: number, max: number) {
    return Math.max(min, Math.min(max, value));
}

export function getAutoFontSize(text: string, maxWidth: number) {
    if (typeof window === "undefined") {
        return 24;
    }

    let size = 10;
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    if (!ctx) return 0;

    while (size > 8) {
        ctx.font = `${size}px Arial`;
        if (ctx.measureText(text).width <= maxWidth) {
            return size;
        }
        size--;
    }
    return 8;
}

export function getMaxFontSizeForCircular(
    text: string,
    textRadius: number,
    fontFamily: string = "Arial"
) {
    if (typeof window === "undefined") {
        return 24;
    }

    const INNER_PADDING = 12;
    const maxAvailableHeight = textRadius * 0.6; // Conservative estimate to prevent overflow

    let size = 80;
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    if (!ctx) return 24;

    while (size > 8) {
        ctx.font = `${size}px ${fontFamily}`;
        const metrics = ctx.measureText(text);
        const height = (metrics.actualBoundingBoxAscent ?? size * 0.8) +
            (metrics.actualBoundingBoxDescent ?? size * 0.2);

        if (height <= maxAvailableHeight) {
            return size;
        }
        size--;
    }
    return 8;
}

export function shouldAutoSizeFitInCircular(
    text: string,
    requestedSize: string,
    textRadius: number,
    fontFamily: string = "Arial"
): boolean {
    if (text.trim() === "" || requestedSize === "Auto") {
        return true;
    }

    const maxSize = getMaxFontSizeForCircular(text, textRadius, fontFamily);
    const requestedInPx = parseFloat(requestedSize);

    return requestedInPx <= maxSize;
}

export function measureTextMetrics(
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

export function measureTextWidth(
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

export function moveLine(
    line: Line,
    dx: number,
    dy: number,
    CANVAS_W: number,
    STAMP_W: number,
    STAMP_H: number
) {
    const fontSizePx =
        line.size === "Auto"
            ? getAutoFontSize(line.text, CANVAS_W)
            : parseFloat(line.size);

    const textWidth = measureTextWidth(
        line.text,
        fontSizePx,
        line.font.family
    );

    const metrics = measureTextMetrics(
        line.text,
        fontSizePx,
        line.font.family
    );

    const textHeight = metrics.ascent + metrics.descent;

    const safeLeft = 0;
    const safeRight = STAMP_W;
    const safeTop = 0;
    const safeBottom = STAMP_H;


    let minX = 0;
    let maxX = 0;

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

    let minY = 0;
    let maxY = 0;

    if (line.verticalAlign === "top") {
        minY = 0;
        maxY = STAMP_H - textHeight;
    }

    if (line.verticalAlign === "center") {
        minY = - (STAMP_H / 2 - textHeight / 2);
        maxY = STAMP_H / 2 - textHeight / 2;
    }

    if (line.verticalAlign === "bottom") {
        minY = - (STAMP_H - textHeight);
        maxY = 0;
    }

    return {
        ...line,
        x: clamp(line.x + dx, minX, maxX),
        y: clamp(line.y + dy, minY, maxY),
    };
}
export function getCircularAutoFontSize(
    text: string,
    textRadius: number,
    fontFamily: string = "Arial"
) {
    if (typeof window === "undefined") return 24;

    const maxArcLength = Math.PI * textRadius * 0.95;

    let size = 22;
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    if (!ctx) return 0;

    while (size > 8) {
        ctx.font = `${size}px ${fontFamily}`;
        const width = ctx.measureText(text).width;

        if (width <= maxArcLength) {
            return size;
        }

        size--;
    }

    return 8;
}


export default {} as any;
