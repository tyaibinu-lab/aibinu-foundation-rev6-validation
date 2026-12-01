import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Megaphone } from "lucide-react";
import { AccountBar } from "@/components/auth/TenantGate";

export function CommunicationShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b-4 border-accent bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4">
          <Link to="/" className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-accent text-sm font-bold text-accent-foreground">
              AF
            </span>
            <span className="font-semibold">Aibinu Flexiprep · Communication</span>
          </Link>
          <AccountBar />
        </div>
        <nav aria-label="Communication sections" className="mx-auto max-w-6xl px-4 pb-3">
          <Link
            to="/communication"
            className="inline-flex items-center gap-2 text-sm font-medium underline decoration-accent decoration-2 underline-offset-4"
          >
            <Megaphone aria-hidden="true" className="size-4" />
            Announcements
          </Link>
        </nav>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8">
        <h1 className="text-2xl font-bold text-foreground">{title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
        <div className="mt-6">{children}</div>
      </main>
    </div>
  );
}
