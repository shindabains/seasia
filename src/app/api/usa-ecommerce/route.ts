import { NextRequest, NextResponse } from "next/server";
import { getDatabase } from "@/lib/db/connection";
import { writeToGoogleSheets } from "@/lib/googleSheets";
import {
  sendDubaiUaeAcknowledgmentEmail,
  sendDubaiUaeEmail,
} from "@/lib/sendDubaiUaeEmail";

const PROJECT_TYPES = new Set([
  "Custom Storefront / Headless App",
  "Marketplace Platform",
  "Magento / Shopify Custom Build",
  "D2C Commerce Platform",
  "Commerce Migration / Integration",
  "Other",
]);

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const phone = String(body.phone || "").trim();
    const projectType = String(body.projectType || "").trim();
    const message = String(body.message || "").trim();
    const nda = Boolean(body.nda);
    const smsConsent = Boolean(body.smsConsent);
    const formLocation = body.formLocation === "cta" ? "cta" : "hero";
    const sourcePage = String(body.sourcePage || "").trim();

    if (name.length < 2) {
      return NextResponse.json(
        { error: "Name must be at least 2 characters" },
        { status: 400 },
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Invalid email format" }, { status: 400 });
    }

    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10) {
      return NextResponse.json(
        { error: "Please enter a valid phone number" },
        { status: 400 },
      );
    }

    if (!PROJECT_TYPES.has(projectType)) {
      return NextResponse.json(
        { error: "Please select what you are building" },
        { status: 400 },
      );
    }

    if (formLocation === "hero" && message.length < 10) {
      return NextResponse.json(
        { error: "Please share a short project scope" },
        { status: 400 },
      );
    }

    const timestamp = new Date();
    const nameParts = name.split(" ");
    const firstName = nameParts[0];
    const lastName = nameParts.slice(1).join(" ");
    const composedMessage = [
      `What they're building: ${projectType}`,
      message || "No project brief provided.",
    ].join("\n\n");

    const db = await getDatabase();
    const record = {
      name,
      firstName,
      lastName,
      email,
      phone,
      projectType,
      message,
      nda,
      smsConsent,
      formLocation,
      sourcePage,
      source: "usa_ecommerce_form",
      status: "new",
      createdAt: timestamp,
      updatedAt: timestamp,
    };

    const usaResult = await db.collection("UsaEcommerceForm").insertOne(record);

    await db.collection("contacts").insertOne({
      firstName,
      lastName,
      email,
      phone,
      budget: projectType,
      message: composedMessage,
      nda,
      smsConsent,
      sourcePage,
      source: "usa_ecommerce_form",
      status: "new",
      createdAt: timestamp,
      updatedAt: timestamp,
    });

    const emailData = {
      name,
      email,
      phone,
      projectType,
      message,
      nda,
      smsConsent,
      formLocation: formLocation as "hero" | "cta",
      sourcePage,
    };

    sendDubaiUaeEmail(emailData).catch((error) => {
      console.error("USA ecommerce team email failed:", error);
    });
    sendDubaiUaeAcknowledgmentEmail(emailData).catch((error) => {
      console.error("USA ecommerce acknowledgment email failed:", error);
    });

    writeToGoogleSheets({
      firstName,
      lastName,
      email,
      phone,
      budget: projectType,
      message: composedMessage,
      nda,
      smsConsent,
      sourcePage,
    }).catch((error) => {
      console.error("USA ecommerce Google Sheets write failed:", error);
    });

    return NextResponse.json(
      {
        success: true,
        message: "Consultation request submitted successfully",
        id: usaResult.insertedId,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("USA ecommerce form API error:", error);
    return NextResponse.json(
      { error: "Internal server error. Please try again later." },
      { status: 500 },
    );
  }
}
