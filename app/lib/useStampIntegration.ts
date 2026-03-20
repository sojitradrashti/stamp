"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

function generateSessionId() {
  return "sess_" + crypto.randomUUID();
}

export function useStampIntegration() {

  const searchParams = useSearchParams();

  const articleId = searchParams.get("articleId");
  const returnUrl = searchParams.get("returnUrl")
  const designUUID = searchParams.get("designUUID");


  // ?? "1610"
  const customerId = searchParams.get("customerId");
  const orderNumberParam = searchParams.get("orderNumber");
  // const inkColor = searchParams.get("ink");
  const [sessionToken, setSessionToken] = useState<string | null>(null);
  const [width, setWidth] = useState<number | null>(null);
  const [height, setHeight] = useState<number | null>(null);
  const [design, setDesign] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [shape, setShape] = useState<string | null>(null);
  const [hasDate, setHasDate] = useState(false);
  const [datePosition, setDatePosition] = useState<
    "left" | "center" | "right" | "top" | "bottom"
  >("center");
  const [maxLines, setMaxLines] = useState<number>(0);
  const [stampDateWidth, setStampDateWidth] = useState<number | null>(null);
  const [stampDateHeight, setStampDateHeight] = useState<number | null>(null);
  const [articleName, setArticleName] = useState<string | null>(null);
  const [orderNumber, setOrderNumber] = useState<string | null>(null);
  const [variant, setVariant] = useState<number | null>(null);
  const [inkColor, setInkColor] = useState<string | null>(null);
  const [housingColor, setHousingColor] = useState<string | null>(null);
  

  //  Generate sessionId once
  useEffect(() => {
    const existing = localStorage.getItem("stampSessionId");

    if (existing) {
      setSessionToken(existing);
    } else {
      const newSession = generateSessionId();
      localStorage.setItem("stampSessionId", newSession);
      setSessionToken(newSession);
    }

  }, []);

  useEffect(() => {
    const init = async () => {
      try {
        const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

        //  Load stamp dimensions
        if (articleId) {

          const dimRes = await fetch(
            `${baseUrl}/api/stamps/dimensions/${articleId}`
          );
          const dimData = await dimRes.json();

          if (dimData.success && dimData.stampConfig) {
            const config = dimData.stampConfig;
            const article = dimData.article;

            setWidth(Number(config.widthMM));
            setHeight(Number(config.heightMM));
            setShape(config.shape);
            setMaxLines(config.maxLines);
            setHasDate(config.hasDate);
            setDatePosition(config.datePosition);
            setStampDateWidth(config.stampDateWidthMM);
            setStampDateHeight(config.stampDateHeightMM);
            setArticleName(article?.name || null);
            setOrderNumber(article?.orderNumber ?? null);
          }

          if (dimData.success && dimData.variants) {

            const variants = dimData.variants;

            const matchedVariant = variants.find(
              (v: any) => v.orderNumber === orderNumberParam
            );

            if (matchedVariant) {
              setVariant(matchedVariant.id);
              setInkColor(matchedVariant.inkColor);
              setHousingColor(matchedVariant.housingColor);
            }

          }
        }
        console.log("articleId:", articleId);

        // If designUUID exists → load saved design
        if (designUUID) {
          const designRes = await fetch(
            `${baseUrl}/api/stamps/design/${designUUID}`
          );

          if (designRes.ok) {
            const designData = await designRes.json();
            if (designData.success) {
              setDesign(designData.design);
            }
          }
        }
        console.log("designUUID:", designUUID);
      } catch (err) {
        console.error("Stamp init failed", err);
      } finally {
        setLoading(false);
      }
    };

    init();
  }, [articleId, designUUID]);



  return {
    designUUID,
    sessionToken,
    customerId,
    articleId,
    variant,
    width,
    height,
    design,
    loading,
    shape,
    hasDate,
    datePosition,
    maxLines,
    stampDateWidth,
    stampDateHeight,
    articleName,
    orderNumber,
    orderNumberParam,
    inkColor,
    housingColor,
    returnUrl,

  };
}