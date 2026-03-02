import { Suspense } from "react";
import StampRouter from "./stamp/page";

export default function Page() {
  return (
    <Suspense fallback={<div></div>}>
      <StampRouter/>
    </Suspense>
  );
}