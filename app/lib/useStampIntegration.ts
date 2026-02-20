"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

export function useStampIntegration() {
    const searchParams = useSearchParams();

    const customerId = searchParams.get("customerId") ?? "160";
    const articleId = searchParams.get("articleId") ?? "8";

    const [loading, setLoading] = useState(true);
    const [stampType] = useState<"square" | "round" | "oval">("square");
    const [width, setWidth] = useState<number | null>(null);
    const [height, setHeight] = useState<number | null>(null);
    const [design, setDesign] = useState<any>(null);

    useEffect(() => {
        const fetchDesign = async () => {
            try {
                const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

                const res = await fetch(
                    `${baseUrl}/api/stamps/dimensions/${articleId}`
                );

                const data = await res.json();

                if (data.success) {
                    setWidth(Number(data.width));
                    setHeight(Number(data.height));
                }

            } catch (err) {
                console.error("Failed to load stamp dimensions", err);
            } finally {
                setLoading(false);
            }
        };

        fetchDesign();
    }, [articleId]);

    return {
        customerId,
        articleId,
        width,
        height,
        design,
        stampType,
        loading,
    };
}