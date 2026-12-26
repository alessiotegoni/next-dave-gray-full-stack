import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";

export default function usePolling(
  ms: number = 6_000,
  searchParam: string | null
) {
  const router = useRouter();

  useEffect(() => {
    const intervalId = setInterval(() => {
      console.log("running interval");
      if (!searchParam) router.refresh();
    }, ms);

    return () => clearInterval(intervalId);
  }, [searchParam, ms]);
}
