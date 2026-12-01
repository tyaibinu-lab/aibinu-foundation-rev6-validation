import { createFileRoute } from "@tanstack/react-router";
import { AnnouncementComposer } from "@/components/communication/AnnouncementComposer";
import { CommunicationShell } from "@/components/communication/CommunicationShell";

export const Route = createFileRoute("/communication/")({
  head: () => ({
    meta: [
      { title: "School Announcements — Aibinu Flexiprep" },
      {
        name: "description",
        content:
          "Prepare school announcements for students and parents with sample WhatsApp templates.",
      },
      { property: "og:title", content: "School Announcements — Aibinu Flexiprep" },
      {
        property: "og:description",
        content:
          "Prepare school announcements for students and parents with sample WhatsApp templates.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: CommunicationPage,
});

function CommunicationPage() {
  return (
    <CommunicationShell
      title="School announcements"
      subtitle="Prepare a message for students, parents, or both."
    >
      <AnnouncementComposer />
    </CommunicationShell>
  );
}
