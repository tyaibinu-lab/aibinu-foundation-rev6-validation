import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { AnnouncementComposer } from "@/components/communication/AnnouncementComposer";

afterEach(cleanup);

describe("WhatsApp announcement preview", () => {
  it("keeps sending disabled and marks the template and recipient count as examples", () => {
    render(<AnnouncementComposer />);

    expect(screen.getByText("WhatsApp sending is off")).toBeInTheDocument();
    expect(screen.getByText("24 sample recipients")).toBeInTheDocument();
    expect(screen.getByText("Example · not WhatsApp-approved")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Send announcement" })).toBeDisabled();
    expect(
      screen.getByText("This preview uses sample content and does not send or save a message."),
    ).toBeInTheDocument();
  });

  it("changes audience counts and updates the rendered message as fields are edited", () => {
    render(<AnnouncementComposer />);

    fireEvent.click(screen.getByRole("button", { name: "Parents" }));
    expect(screen.getByText("18 sample recipients")).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Announcement"), {
      target: { value: "School will close early on Friday." },
    });
    expect(screen.getByLabelText("Rendered message preview")).toHaveTextContent(
      "School will close early on Friday.",
    );
  });
});
