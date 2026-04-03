export function detectCountryFromIp(ipAddress) {
  // For MVP this is intentionally lightweight.
  // Swap with GeoIP provider (MaxMind/IP2Location/etc.) later.
  if (!ipAddress) return "unknown";
  if (ipAddress.includes("127.0.0.1") || ipAddress.includes("::1")) return "local";
  return "unknown";
}
