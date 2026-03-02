export const dynamic = "force-dynamic";

import { Suspense } from "react";
import StampRouter from "./StampRouter";

export default function Page() {
  return (
    <Suspense fallback={<div></div>}>
      <StampRouter />
    </Suspense>
  );
}