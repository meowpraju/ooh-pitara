import { NextRequest, NextResponse } from "next/server";
import { reservationSchema } from "@/lib/validations";
import { generateBookingReference } from "@/lib/utils";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Honeypot spam check
    if (body.honeypot && body.honeypot.trim() !== "") {
      return NextResponse.json(
        { success: false, message: "Spam detected" },
        { status: 400 }
      );
    }

    // Server-side Zod validation
    const result = reservationSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          errors: result.error.flatten().fieldErrors,
          message: "Invalid reservation data",
        },
        { status: 422 }
      );
    }

    const validatedData = result.data;
    const referenceId = generateBookingReference();

    // In production with RESEND_API_KEY, send email dispatch
    const resendApiKey = process.env.RESEND_API_KEY;
    const restaurantEmail = process.env.RESTAURANT_EMAIL || "hello@oohpitara.in";

    if (resendApiKey) {
      // Future Resend integration hook:
      // await resend.emails.send({ ... })
    }

    // Log the reservation booking on server console
    console.log(`[New Reservation: ${referenceId}]`, {
      name: validatedData.name,
      phone: validatedData.phone,
      date: validatedData.date,
      time: validatedData.time,
      guests: validatedData.guests,
      seatingArea: validatedData.seatingArea,
    });

    return NextResponse.json(
      {
        success: true,
        referenceId,
        message: "Reservation request received successfully",
        data: {
          referenceId,
          ...validatedData,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Reservation API Error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong. Please try again or call us directly.",
      },
      { status: 500 }
    );
  }
}
