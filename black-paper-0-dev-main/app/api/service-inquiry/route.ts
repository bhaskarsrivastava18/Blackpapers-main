import { NextResponse } from "next/server";

export interface Service {
  id: number | string;
  name: string;
  priceINR: number;
  priceUSD: number;
  features: string[];
  popular: boolean;
  type: string;
}

export interface FormDataPayload {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  services: Service[];
}

export interface MailRequest {
  mailType: string;
  data: FormDataPayload;
}

// Function to save data to database
const saveToDatabase = async (data: any) => {
  try {
    console.log("Saving to database...")
    const selectedServiceNames = data.services.map((service: Service) => service.name).join(', ');
    console.log("Selected services:", selectedServiceNames)

    const payload = {
      data: {
        Name: data.name,
        ServiceRequirement: selectedServiceNames,
        Phone: data.phone,
        Email: data.email,
        Message: data.message,
        subject: data.subject,
        leadFor: "black"
      }
    };

    console.log("Payload:", payload)

    const response = await fetch('http://localhost:2201/api/contact-forms', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    console.log("Response status:", response.status)

    if (!response.ok) {
      const errorText = await response.text()
      console.error("Error response:", errorText)
      throw new Error(`Save failed: ${response.status}`);
    }

    const result = await response.json()
    console.log("Save successful:", result)
    return result;
  } catch (error) {
    console.error("Error saving to database:", error);
    throw error;
  }
};

export async function POST(request: Request) {
  try {
    console.log("API route called")
    const { data, mailType }: MailRequest = await request.json();
    console.log("Received data:", data);
    console.log("Mail type:", mailType);

    // Validation
    if (!data.services || data.services.length === 0) {
      console.log("Validation failed: No services selected")
      return NextResponse.json(
        { success: false, message: "At least one service is required" },
        { status: 400 }
      );
    }

    console.log("Validation passed, saving to database...")
    // Save to database
    await saveToDatabase(data);
    console.log("Successfully saved to database")

    return NextResponse.json({
      success: true,
      message: "Data saved successfully",
    });

  } catch (error: any) {
    console.error("Error in service inquiry API:", {
      message: error.message,
      stack: error.stack,
    });

    return NextResponse.json(
      {
        success: false,
        message: "Failed to save data",
        error: {
          code: error.code || "SAVE_ERROR",
          details: error.message,
        },
      },
      { status: 500 }
    );
  }
}

