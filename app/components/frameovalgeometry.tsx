import { FrameConfig } from "./types";

export function getOvalRingCenter(
  frame: FrameConfig,
  STAMP_W: number,
  STAMP_H: number,
  textHeight: number = 0
) {
  const baseRx = STAMP_W / 2;
  const baseRy = STAMP_H / 2;

  const EDGE_GAP = 2;
  const TEXT_PADDING = 0;

  const outerStroke = frame.outerEnabled ? frame.outerStrength : 0;
  const innerStroke = frame.innerEnabled ? frame.innerStrength : 0;

  // OUTER FRAME INNER EDGE
  const outerInnerRx = baseRx - EDGE_GAP - outerStroke;
  const outerInnerRy = baseRy - EDGE_GAP - outerStroke;

  // If no text → normal gap
  if (!textHeight) {
    return {
      safeRx: outerInnerRx - 8,
      safeRy: outerInnerRy - 8
    };
  }

  // Text based safe ring center
  const safeRx =
    outerInnerRx - textHeight / 2 - TEXT_PADDING;

  const safeRy =
    outerInnerRy - textHeight / 2 - TEXT_PADDING;

  return { safeRx, safeRy };
}