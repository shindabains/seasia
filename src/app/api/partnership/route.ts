import { NextRequest, NextResponse } from "next/server";
import { getDatabase } from "@/lib/db/connection";
import { sendPartnershipEmail } from "@/lib/sendPartnershipEmail";
import { sendPartnershipAcknowledgmentEmail } from "@/lib/sendPartnershipAcknowledgeEmail";
import { writePartnerToGoogleSheets } from "@/lib/partnerGoogleSheets";

// ✅ Production-safe IP extractor
function getClientIp(request: NextRequest) {
  const forwarded = request.headers.get("x-forwarded-for");
  const realIp = request.headers.get("x-real-ip");
  const cfIp = request.headers.get("cf-connecting-ip");
  const vercelIp = request.headers.get("x-vercel-forwarded-for");

  let ip =
    forwarded?.split(",")[0]?.trim() ||
    vercelIp?.split(",")[0]?.trim() ||
    cfIp ||
    realIp ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    request.headers.get("cf-connecting-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    request.headers.get("cf-connecting-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    request.headers.get("cf-connecting-ip") ||
    "";

  // Normalize localhost
  if (!ip || ip === "::1" || ip === "127.0.0.1") {
    return "localhost";
  }

  // Fix IPv6 mapped IPv4
  if (ip.startsWith("::ffff:")) {
    ip = ip.replace("::ffff:", "");
  }

  return ip;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const {
      company,
      website,
      country,
      industry,
      partnership,
      contact,
      email,
      countryCode,
      phone,
      message,
    } = body;

    // ✅ IP + User-Agent (production-level tracking)
    const ipAddress = getClientIp(request);
    const userAgent = request.headers.get("user-agent") || "unknown";

    // ⚠️ Optional debug (disable in production)
    // console.log("IP:", ipAddress, "UA:", userAgent);

    // ✅ Validation
    if (
      !company ||
      !website ||
      !country ||
      !industry ||
      !partnership ||
      !contact ||
      !email ||
      !phone ||
      !message
    ) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    // ✅ Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email format" },
        { status: 400 }
      );
    }

    // ✅ Website validation
    if (!/^https?:\/\/.+\..+/.test(website)) {
      return NextResponse.json(
        { error: "Invalid website URL" },
        { status: 400 }
      );
    }

    const timestamp = new Date();

    const submittedDate = timestamp.toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      dateStyle: "medium",
      timeStyle: "short",
    });

    // ✅ DB
    const db = await getDatabase();
    const collection = db.collection("PartnerForm");

    const newPartner = {
      company: company.trim(),
      website: website.trim(),
      country: country.trim(),
      industry: industry.trim(),
      partnership,
      contact: contact.trim(),
      email: email.toLowerCase().trim(),
      phone: `${countryCode} ${phone}`,
      message: message.trim(),

      ipAddress,
      userAgent, // ✅ production-level addition

      createdAt: timestamp,
      updatedAt: timestamp,
      submittedDate,
    };

    const result = await collection.insertOne(newPartner);

    // ✅ Google Sheets
    try {
      await writePartnerToGoogleSheets({
        submittedDate,
        company: company.trim(),
        website: website.trim(),
        country: country.trim(),
        industry: industry.trim(),
        partnership,
        contact: contact.trim(),
        email: email.toLowerCase().trim(),
        phone: `${countryCode} ${phone}`,
        message: message.trim(),

        ipAddress,
      });
    } catch (err) {
      console.error("Sheets error:", err);
    }

    // ✅ Emails (non-blocking)
      sendPartnershipEmail({
        recipients: ["info@seasiainfotech.com", "mkaur3@seasiainfotech.com", "kumaranish@seasiainfotech.com", "infotechseasia12@gmail.com", "singhsanjay@uiuxden.com"],
        company,
        website,
        country,
        industry,
        partnership,
        contact,
        email,
        phone: `${countryCode} ${phone}`,
        message,
      }).catch(console.error);

    sendPartnershipAcknowledgmentEmail({
      company,
      website,
      country,
      industry,
      partnership,
      contact,
      email,
      phone: `${countryCode} ${phone}`,
      message,
    }).catch(console.error);

    return NextResponse.json(
      {
        success: true,
        message: "Application submitted successfully",
        id: result.insertedId,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Partnership API Error:", error);

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// ✅ Health check
export async function GET() {
  return NextResponse.json({
    status: "Partnership API working",
    time: new Date().toISOString(),
  });
}