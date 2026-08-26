import { NextRequest, NextResponse } from "next/server";
import { contactSchema } from "@/lib/validations";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Honeypot check
    if (body.honeypot && body.honeypot.trim() !== "") {
      return NextResponse.json(
        { success: false, message: "Spam detected" },
        { status: 400 }
      );
    }

    // Server-side Zod validation
    const result = contactSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          errors: result.error.flatten().fieldErrors,
          message: "Invalid contact form data",
        },
        { status: 422 }
      );
    }

    const validatedData = result.data;

    console.log("[New Contact Message]", {
      name: validatedData.name,
      phone: validatedData.phone,
      email: validatedData.email,
      subject: validatedData.subject,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Message received successfully. We will get back to you shortly.",
        data: validatedData,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact API Error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong. Please try again or call us directly.",
      },
      { status: 500 }
    );
  }
}
