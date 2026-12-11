import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { WhatsApp } from "@/components/site";
import { WHATSAPP_DIGITS, WHATSAPP_DISPLAY, WHATSAPP_URL } from "@/lib/contact";

describe("WhatsApp", () => {
  it("uses the number given by the owner", () => {
    expect(WHATSAPP_DIGITS).toBe("22941607627");
    expect(WHATSAPP_DISPLAY).toBe("+229 41 60 76 27");
    expect(WHATSAPP_URL).toContain("https://wa.me/22941607627");
  });

  it("opens a WhatsApp chat instead of showing a placeholder notice", () => {
    render(<WhatsApp />);

    const link = screen.getByRole("link", { name: /Discuter sur WhatsApp/i });
    expect(link).toHaveAttribute("href", WHATSAPP_URL);
    expect(link).toHaveAttribute("target", "_blank");
    expect(screen.queryByText(/sera disponible prochainement/i)).toBeNull();
  });

  it("keeps the floating button a real WhatsApp link", () => {
    render(<WhatsApp floating />);

    const link = screen.getByRole("link", { name: /WhatsApp/i });
    expect(link).toHaveAttribute("href", WHATSAPP_URL);
  });
});
