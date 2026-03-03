import { Suspense } from "react";
import StampClient from "./StampClient";

export default function Page() {
  return (
    <Suspense fallback={<div></div>}>
      <StampClient />
    </Suspense>
  );
}