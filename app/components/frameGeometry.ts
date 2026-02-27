import { FrameConfig, FrameBorderType } from "./types";

export function getFrameGeometry(
  frame: FrameConfig,
  STAMP_W: number
) {
  const EDGE_GAP = 0;
  const TEXT_GAP = 0;
  const INNER_FRAME_GAP = 15;
  const DOUBLE_LINE_GAP = 1;

  const baseRadius = STAMP_W / 2;

  const getStrokePair = (
    strength: number,
    type: FrameBorderType
  ) => {
    switch (type) {
      case "single":
        return { outer: strength, inner: 0 };
      case "double": 
        return { outer: strength, inner: strength };
      case "outline-thick":
        return { outer: strength * 2, inner: strength };
      case "inline-thick":
        return { outer: strength, inner: strength * 2 };
      default:
        return { outer: strength, inner: 0 };
    }
  };

  const outerPair = frame.outerEnabled
    ? getStrokePair(frame.outerStrength, frame.outerType)
    : null;

  const innerPair = frame.innerEnabled
    ? getStrokePair(frame.innerStrength, frame.innerType)
    : null;

  const outerRadius =
    baseRadius - EDGE_GAP - (outerPair?.outer ?? 0) / 2;

  const outerInnerEdge =
    outerRadius - (outerPair?.outer ?? 0) / 2;

  let innerOuterEdge;

  if (frame.innerEnabled && innerPair) {
    const innerRadius =
      outerRadius -
      (outerPair?.outer ?? 0) / 2 -
      TEXT_GAP -
      INNER_FRAME_GAP -
      innerPair.outer / 2;

    innerOuterEdge =
      innerRadius + innerPair.outer / 2;
  } else {
    innerOuterEdge =
      outerInnerEdge - TEXT_GAP - INNER_FRAME_GAP;
  }

  return {
    outerRadius,
    outerInnerEdge,
    innerOuterEdge,
    ringCenter:
      (outerInnerEdge + innerOuterEdge) / 2,
  };
}
