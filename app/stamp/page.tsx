"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useStampIntegration } from "../lib/useStampIntegration";

export default function StampRouter() {
  const router = useRouter();
  const { shape, loading } = useStampIntegration();

  useEffect(() => {
    if (!loading && shape) {
      if (shape === "rect") {
        router.replace("/squareStamp");
      }

      if (shape === "round") {
        router.replace("/roundedStamp");
      }

      if (shape === "oval") {
        router.replace("/ovalStamp");
      }
    }
  }, [shape, loading]);

  return <div>Loading stamp...</div>;
}