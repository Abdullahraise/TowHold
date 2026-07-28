export async function reverseGeocode(
  latitude: number,
  longitude: number
): Promise<string> {
  try {
    const res = await fetch(
      `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`,
      { signal: AbortSignal.timeout(4000) }
    );
    if (!res.ok) return "";
    const data = await res.json();
    const parts = [data.locality, data.city, data.principalSubdivision].filter(
      (part) => Boolean(part) && typeof part === "string"
    );
    return parts.length > 0 ? parts.slice(0, 2).join(", ") : "";
  } catch {
    return "";
  }
}
