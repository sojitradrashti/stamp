import { Suspense } from "react";
import SquareStamp from "./SquareStamp";



export const dynamic = "force-dynamic";

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SquareStamp />
    </Suspense>
  );
}