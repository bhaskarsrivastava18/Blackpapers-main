// lib/emailService.ts
/**
 * Email Service using Nodemailer
 * ------------------------------------------
 * This module provides a reusable email sending service.
 * It includes:
 *  - Transporter creation for SMTP configuration
 *  - SMTP connection verification
 *  - A sendEmail() function to send emails with support for attachments
 *
 * Nodemailer handles sending emails through an SMTP server.
 */

import nodemailer, { Transporter, SendMailOptions } from "nodemailer";

// Global timeout values for SMTP connections (in milliseconds)
const TIMEOUT: number = 30000; // 30 seconds

/**
 * Create and configure a Nodemailer transporter.
 *
 * @returns A configured Nodemailer Transporter instance
 */
function createTransporter(): Transporter {
  return nodemailer.createTransport({
    host: "smtp.hostinger.com", // SMTP server host
    port: 587,                  // Port for TLS (STARTTLS)
    secure: false,              // false = STARTTLS; true = SSL on port 465
    auth: {
      user: "connect@blackpapers.in",  // SMTP username
      pass: "PA$$w0rd",         // SMTP password
    },
    tls: { rejectUnauthorized: false }, // Allow insecure/self-signed certs
    connectionTimeout: TIMEOUT,
    greetingTimeout: TIMEOUT,
    socketTimeout: TIMEOUT,
    debug: true,
    logger: true,
  });
}

/**
 * Result type returned by verifySMTPConnection
 */
interface SMTPVerificationResult {
  success: boolean;
  error?: {
    message: string;
    code?: string;
    command?: string;
    response?: string;
    details?: string;
  };
}

/**
 * Verify the SMTP connection before sending any emails.
 *
 * @param transporter - Nodemailer Transporter instance
 * @returns Success or error details
 */
async function verifySMTPConnection(transporter: Transporter): Promise<SMTPVerificationResult> {
  try {
    await transporter.verify();
    console.log("✅ SMTP server is ready to take messages");
    return { success: true };
  } catch (error: any) {
    console.error("❌ SMTP Connection Error:", {
      message: error.message,
      code: error.code,
      command: error.command,
      response: error.response,
      stack: error.stack,
    });

    // Default error message
    let errorMessage = "Failed to connect to email server";

    // More specific error handling
    switch (error.code) {
      case "EAUTH":
        errorMessage = "Authentication failed. Please check your email credentials.";
        break;
      case "ECONNECTION":
        errorMessage = "Could not connect to the email server. Please check your network connection.";
        break;
      case "ETIMEDOUT":
        errorMessage = "Connection to email server timed out. Please try again later.";
        break;
    }

    return {
      success: false,
      error: {
        message: errorMessage,
        code: error.code,
        command: error.command,
        response: error.response,
        details: error.message,
      },
    };
  }
}

/**
 * Send an email using the configured transporter.
 *
 * @param mailOptions - Nodemailer SendMailOptions object
 * Supports:
 *  - from: Sender email
 *  - to: Recipient email(s)
 *  - subject: Email subject line
 *  - text: Plain text body
 *  - html: HTML formatted body
 *  - attachments: Array of attachments (files, inline images, etc.)
 *
 * Example:
 * await sendEmail({
 *   from: '"MICS Asia" <connect@blackpapers.in>',
 *   to: "recipient@example.com",
 *   subject: "Test Email",
 *   text: "Hello World!",
 *   attachments: [
 *     { filename: "file.txt", content: "Hello from file!" },
 *     { filename: "report.pdf", path: "./report.pdf" }
 *   ]
 * });
 */
export async function sendEmail(mailOptions: SendMailOptions): Promise<{ success: boolean; messageId?: string }> {
  const transporter = createTransporter();

  // Step 1: Verify SMTP connection
  const connectionResult = await verifySMTPConnection(transporter);
  if (!connectionResult.success) {
    throw new Error(connectionResult.error?.message);
  }

  // Step 2: Send the email
  try {
    const result = await transporter.sendMail({
      ...mailOptions,
      attachments: mailOptions.attachments || [], // Ensure attachments array is always included
    });

    console.log("✅ Email sent successfully:", result.messageId);
    return { success: true, messageId: result.messageId };
  } catch (error: any) {
    console.error("❌ Email sending error:", {
      message: error.message,
      code: error.code,
      response: error.response,
    });

    throw new Error(`Failed to send email: ${error.message}`);
  }
}
