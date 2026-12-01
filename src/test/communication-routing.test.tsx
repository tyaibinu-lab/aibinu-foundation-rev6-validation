import { readFileSync } from "node:fs";
import { join } from "node:path";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createMemoryHistory, createRouter, RouterProvider } from "@tanstack/react-router";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const state = vi.hoisted(() => ({
  auth: {
    status: "signed_in",
    orgStatus: "ready",
    activeOrg: { id: "sample-org", name: "Sample organisation" },
    organisations: [{ id: "sample-org", name: "Sample organisation" }],
    user: { email: "preview@example.test" },
    selectOrganisation: vi.fn(),
    signOut: vi.fn(),
  },
  rpc: vi.fn(),
  from: vi.fn(),
}));

vi.mock("@/lib/auth/AuthProvider", () => ({
  useAuth: () => state.auth,
  AuthProvider: ({ children }: { children: React.ReactNode }) => children,
}));

vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    rpc: state.rpc,
    from: state.from,
    auth: { getSession: vi.fn(), onAuthStateChange: vi.fn() },
    rest: { headers: new Headers() },
  },
}));

const { routeTree } = await import("@/routeTree.gen");

beforeEach(() => {
  state.rpc.mockReset();
  state.from.mockReset();
  state.auth.status = "signed_in";
  state.auth.orgStatus = "ready";
});

afterEach(cleanup);

async function renderCommunicationRoute() {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  const router = createRouter({
    routeTree,
    context: { queryClient },
    history: createMemoryHistory({ initialEntries: ["/communication"] }),
  });
  await router.load();
  render(
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>,
  );
  return router;
}

describe("communication routing", () => {
  it("resolves the protected announcement page and renders without data calls", async () => {
    const router = await renderCommunicationRoute();
    const matchedRouteIds = router.matchRoutes("/communication").map((match) => match.routeId);

    expect(matchedRouteIds).toContain("/communication");
    expect(matchedRouteIds.at(-1)).toBe("/communication/");
    expect(
      await screen.findByRole("heading", { name: "School announcements" }),
    ).toBeInTheDocument();
    expect(state.rpc).not.toHaveBeenCalled();
    expect(state.from).not.toHaveBeenCalled();
  });

  it("uses the existing client-only TenantGate layout", () => {
    const source = readFileSync(join(process.cwd(), "src/routes/communication.tsx"), "utf8");
    expect(source).toMatch(/component:\s*TenantGate/);
    expect(source).toMatch(/ssr:\s*false/);
  });

  it("blocks the workspace when the user has no organisation membership", async () => {
    state.auth.orgStatus = "none";
    await renderCommunicationRoute();

    expect(await screen.findByText("No organisation access")).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "School announcements" })).not.toBeInTheDocument();
    expect(state.rpc).not.toHaveBeenCalled();
    expect(state.from).not.toHaveBeenCalled();
  });
});
