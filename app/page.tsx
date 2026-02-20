import { Suspense } from "react";
import SquareStamp from "./squareStamp/SquareStamp";

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SquareStamp />
    </Suspense>
  );
}