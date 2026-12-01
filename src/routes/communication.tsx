import { createFileRoute } from "@tanstack/react-router";
import { TenantGate } from "@/components/auth/TenantGate";

// Communication stays client-only because organisation context lives in browser auth state.
export const Route = createFileRoute("/communication")({
  ssr: false,
  component: TenantGate,
});
