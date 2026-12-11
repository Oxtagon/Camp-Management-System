"use client";

import { useEffect, useState } from "react";

export const USER_PAGE_LOADING_DELAY_MS = 650;

export function useUserPageLoading(delay = USER_PAGE_LOADING_DELAY_MS) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timeout = window.setTimeout(() => setIsLoading(false), delay);

    return () => window.clearTimeout(timeout);
  }, [delay]);

  return isLoading;
}
