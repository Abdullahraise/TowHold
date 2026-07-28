import { Coordinates } from "./types";

// Replace with TowHold dispatch WhatsApp number in international format, no + or leading zeros.
export const DISPATCH_WHATSAPP_NUMBER = "918122290945";

interface BuildMessageParams {
  serviceLabel: string;
  bikeModel: string;
  coords: Coordinates;
  area: string;
}

function formatTimestamp(date: Date): string {
  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

export function buildWhatsAppMessage({
  serviceLabel,
  bikeModel,
  coords,
  area,
}: BuildMessageParams): string {
  const mapsLink = `https://maps.google.com/?q=${coords.latitude},${coords.longitude}`;
  const timestamp = formatTimestamp(new Date());

  const lines = [
    "🚨 TowHold SOS",
    "",
    "I need roadside assistance.",
    "",
    "Problem:",
    serviceLabel,
    "",
    "Bike:",
    bikeModel ? bikeModel : "Not specified",
    "",
    "Google Maps:",
    mapsLink,
    "",
    "Time:",
    timestamp,
    "",
    "Area:",
    area || "Not available",
    "",
    "Please help.",
  ];

  return lines.join("\n");
}

export function buildWhatsAppLink(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${DISPATCH_WHATSAPP_NUMBER}?text=${encoded}`;
}
