"use client";

import { useTRPC } from "@/trpc/client";
import { useSuspenseQuery } from "@tanstack/react-query";

export const HealthCheck = () => {
  const trpc = useTRPC();
  const { data } = useSuspenseQuery(trpc.health.queryOptions());
  return (
    <div>
      <h1>Health Check</h1>
      <h2>{data.status}</h2>
      <h2>{data.code}</h2>
      <h2>{data.verified && "✅"}</h2>
    </div>
  );
};
