"use client";

import Ovalstamp from "./components/ovalStamp/Ovalstamp";
import RoundStampe from "./components/roundedStamp/roundedStamp";
import SquareStamp from "./components/squareStamp/SquareStamp";
import { useStampIntegration } from "./lib/useStampIntegration";

export default function StampRouter() {
  const { shape, loading } = useStampIntegration();

  if (loading) {
    return <div></div>;
  }

  if (!shape) {
    return <div></div>;
  }

  if (shape === "round") {
    return <RoundStampe />;
  }

  if (shape === "oval") {
    return <Ovalstamp />;
  }

  if (shape === "rect") {
    return <SquareStamp />;
  }

  return <div>Unsupported shape</div>;
}