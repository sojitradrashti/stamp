import { Suspense } from "react";
import Ovalstamp from "./Ovalstamp";


export const dynamic = "force-dynamic";

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Ovalstamp />
    </Suspense>
  );
}