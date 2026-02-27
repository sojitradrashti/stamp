import { Suspense } from "react";
import RoundStampe from "./roundedStamp";



export const dynamic = "force-dynamic";

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <RoundStampe />
    </Suspense>
  );
}