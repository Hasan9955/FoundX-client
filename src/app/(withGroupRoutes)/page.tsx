export const revalidate = 3600;


import CardLoading from "@/src/components/modules/Home/loading";
import Landing from "@/src/components/modules/Home/landing";
import RecentItems from "@/src/components/modules/Home/recentItems";
import { ErrorBoundary } from "next/dist/client/components/error-boundary";
import { Suspense } from "react";

export default function Home() {
  return (
    <>
      {/* <ErrorBoundary fallback={<h1>Something went wrong</h1>}> */}
      <Suspense fallback={
        <CardLoading />
      }>
        
        <RecentItems />
      </Suspense>
      <Landing />
      {/* </ErrorBoundary> */}
    </>
  );
}
