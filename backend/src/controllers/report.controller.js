import { Report } from "../models/Report.js";
import { detectCountryFromIp } from "../utils/ipCountry.js";

function getRequestIp(req) {
  return (
    req.headers["x-forwarded-for"]?.split(",")[0]?.trim() ||
    req.socket?.remoteAddress ||
    "unknown"
  );
}

export async function createReport(req, res) {
  const { reporterSocketId, reportedSocketId, reason } = req.body;

  if (!reporterSocketId || !reportedSocketId) {
    return res.status(400).json({ error: "Missing reporter/reported socket id." });
  }

  const ip = getRequestIp(req);
  const report = await Report.create({
    reporterSocketId,
    reportedSocketId,
    reason: reason || "unspecified",
    metadata: {
      country: detectCountryFromIp(ip),
      ip,
      source: "rest",
    },
  });

  return res.status(201).json({ id: report._id, status: report.moderationStatus });
}
