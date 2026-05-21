interface ServiceItem {
  name: string;
  priceINR: number;
  priceUSD: number;
  type: "service" | "product";
  popular?: boolean;
  features?: string[];
}

interface ClientInfo {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
  date: string;
}

interface InquiryEmailData {
  clientInfo: ClientInfo;
  services: ServiceItem[];
  products: ServiceItem[];
  totalINR: number;
  totalUSD: number;
  selectionLabel: string;
}

interface CustomerEmailData {
  name: string;
  services: ServiceItem[];
  products: ServiceItem[];
  totalINR: number;
  totalUSD: number;
  selectionLabel: string;
}

// ====================
// HELPER COMPONENTS
// ====================

/**
 * Renders a service/product card
 */
function renderServiceCard(item: ServiceItem): string {
  return `
    <div style="flex:1 1 260px;max-width:260px;background:#fff;border:1px solid #e0e0e0;border-radius:10px;padding:20px;margin:10px;box-shadow:0 2px 6px rgba(0,0,0,0.08);">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
        <h4 style="margin:0;font-size:16px;color:#00695C;display:flex;align-items:center;gap:6px;">
          <span style="font-size:18px;">💻</span> 
          <span>${item.name}</span>
        </h4>
        ${item.popular ? `<span style="background:#ef5350;color:white;font-size:11px;padding:4px 8px;border-radius:12px;">Popular</span>` : ""}
      </div>
      <p style="margin:0;font-size:14px;color:#444;">
        <b>₹${item.priceINR.toLocaleString("en-IN")}</b> / $${item.priceUSD}
      </p>
      ${
        item.features && item.features.length > 0
          ? `
        <ul style="margin:12px 0;padding-left:18px;font-size:13px;color:#555;line-height:1.5;">
          ${item.features.map((f) => `<li>${f}</li>`).join("")}
        </ul>
      `
          : ""
      }
      <div style="text-align:center;margin-top:15px;">
        <a href="https://mics.asia/services" style="display:inline-block;padding:8px 18px;background:#00897B;color:white;text-decoration:none;border-radius:6px;font-size:13px;font-weight:500;">Buy Now</a>
      </div>
    </div>
  `;
}

/**
 * Renders a section of service cards
 */
function renderServiceSection(
  items: ServiceItem[],
  title: string,
  color: string,
  align: "flex-start" | "center" = "flex-start"
): string {
  if (items.length === 0) return "";

  const cardsHtml = items.map(renderServiceCard).join("");

  return `
    <h4 style="margin:10px 0 0;color:${color};">${title}</h4>
    <div style="display:flex;flex-wrap:wrap;justify-content:${align};">
      ${cardsHtml}
    </div>
  `;
}

/**
 * Base email wrapper with MICS branding
 */
function emailWrapper(content: string): string {
  return `
    <div style="font-family:Arial,sans-serif;background:#f5f7fa;padding:20px;">
      <div style="max-width:750px;margin:auto;background:white;border-radius:10px;box-shadow:0 3px 10px rgba(0,0,0,0.1);overflow:hidden;">
        ${content}
      </div>
    </div>
  `;
}

/**
 * Email header component
 */
function emailHeader(title: string, subtitle?: string): string {
  return `
    <div style="background:linear-gradient(135deg,#00897B,#00695C);color:white;text-align:center;padding:40px 20px;">
      <h1 style="margin:0;font-size:24px;">${title}</h1>
      ${subtitle ? `<p style="margin-top:10px;font-size:15px;">${subtitle}</p>` : ""}
    </div>
  `;
}

/**
 * Email footer component
 */
function emailFooter(): string {
  return `
    <div style="background:#f1f1f1;text-align:center;padding:15px;font-size:12px;color:#777;">
      © ${new Date().getFullYear()} MICS. All Rights Reserved.
    </div>
  `;
}

/**
 * Price disclaimer note (bilingual)
 */
function priceDisclaimer(): string {
  return `
    <p style="margin-top:8px;font-size:12px;color:#5c5c5c;text-align:center;line-height:1.6;background:#fff8e1;padding:8px 10px;border-radius:6px;font-style:italic;border:1px solid #ffe0a3;">
      Note: Displayed prices are approximate and may change (increase or decrease). Final detailed pricing will be provided after discussion with our sales team.<br/>
      नोट: दिखाई गई कीमतें अनुमानित हैं और बदल सकती हैं (कम या ज़्यादा)। अंतिम विस्तृत कीमत हमारी सेल्स टीम से चर्चा के बाद दी जाएगी।
    </p>
  `;
}

// ====================
// MAIN TEMPLATES
// ====================

/**
 * Admin Inquiry Email Template
 * Sent to admins when a new inquiry is received
 */
export function adminInquiryEmailTemplate(data: InquiryEmailData): string {
  const { clientInfo, services, products, totalINR, totalUSD, selectionLabel } = data;

  const content = `
    <div style="background:linear-gradient(135deg,#00897B,#00695C);color:white;padding:20px;text-align:center;">
      <h2 style="margin:0;">New Client Inquiry</h2>
      <div style="margin-top:6px;font-size:13px;opacity:.9;">${selectionLabel}</div>
    </div>
    
    <div style="padding:25px;">
      <h3 style="color:#00695C;margin-top:0;">Client Info</h3>
      <p><b>Name:</b> ${clientInfo.name}</p>
      <p><b>Email:</b> <a href="mailto:${clientInfo.email}" style="color:#00897B;">${clientInfo.email}</a></p>
      <p><b>Phone:</b> ${clientInfo.phone || "Not provided"}</p>
      <p><b>Subject:</b> ${clientInfo.subject || "Not provided"}</p>
      <p><b>Date:</b> ${clientInfo.date}</p>

      <h3 style="color:#00695C;margin-top:25px;">Requested Items</h3>
      ${renderServiceSection(services, "Services", "#1967d2")}
      ${renderServiceSection(products, "Products", "#0f9d58")}
      
      <p style="font-weight:bold;color:#2e7d32;margin-top:15px;">
        Total: ₹${totalINR.toLocaleString("en-IN")} / $${totalUSD}
      </p>

      <h3 style="color:#00695C;margin-top:25px;">Client Message</h3>
      <blockquote style="border-left:4px solid #00897B;padding-left:15px;color:#444;">
        ${clientInfo.message.replace(/\n/g, "<br>")}
      </blockquote>
    </div>
    
    <div style="background:#f0f0f0;padding:12px;text-align:center;font-size:12px;color:#666;">
      Auto-generated by MICS Website
    </div>
  `;

  return emailWrapper(content);
}

/**
 * Customer Thank You Email Template
 * Sent to customers after they submit an inquiry
 */
export function customerThankYouEmailTemplate(data: CustomerEmailData): string {
  const { name, services, products, totalINR, totalUSD } = data;

  const content = `
    ${emailHeader("We've Received Your Inquiry 🚀", "Our team will connect with you within 24-48 hours")}
    
    <div style="padding:30px;">
      <p style="font-size:15px;color:#444;">Hello <b>${name}</b>,</p>
      <p style="font-size:15px;color:#444;">
        Thank you for choosing <b>MICS</b>. Here's a summary of your requested items:
      </p>

      ${renderServiceSection(services, "Services", "#1967d2", "center")}
      ${renderServiceSection(products, "Products", "#0f9d58", "center")}
      
      <p style="margin-top:15px;font-weight:bold;color:#2e7d32;text-align:center;">
        Total: ₹${totalINR.toLocaleString("en-IN")} / $${totalUSD}
      </p>

      ${priceDisclaimer()}

      <div style="margin:30px 0;text-align:center;">
        <a href="https://mics.asia/services" style="display:inline-block;margin:10px;padding:12px 25px;background:#00897B;color:white;text-decoration:none;border-radius:6px;font-weight:500;">Explore More Services</a>
        <a href="https://mics.asia/policies" style="display:inline-block;margin:10px;padding:12px 25px;background:#e0f2f1;color:#00695C;text-decoration:none;border-radius:6px;font-weight:500;">View Policies</a>
      </div>

      <p style="font-size:14px;color:#555;line-height:1.6;text-align:center;">
        Need urgent help? Call us at <a href="tel:+918299824396" style="color:#00695C;">+91 93552 73535</a>  
        or mail <a href="mailto:support@mics.asia" style="color:#00695C;">support@mics.asia</a>
      </p>
    </div>

    ${emailFooter()}
  `;

  return emailWrapper(content);
}

/**
 * Generate plain text version of services list
 */
export function generateServicesListText(services: ServiceItem[], products: ServiceItem[]): string {
  const servicesList = services
    .map((s) => `- ${s.name} (₹${s.priceINR.toLocaleString("en-IN")} / $${s.priceUSD})`)
    .join("\n");

  const productsList = products
    .map((p) => `- ${p.name} (₹${p.priceINR.toLocaleString("en-IN")} / $${p.priceUSD})`)
    .join("\n");

  const parts = [];
  if (services.length > 0) parts.push(`SERVICES:\n${servicesList}`);
  if (products.length > 0) parts.push(`PRODUCTS:\n${productsList}`);

  return parts.join("\n\n");
}

/**
 * Generate plain text customer email
 */
export function customerThankYouTextTemplate(
  name: string,
  servicesText: string,
  totalINR: number,
  totalUSD: number,
  servicesCount: number
): string {
  return `Hello ${name},

Thank you for reaching out to MICS. We have received your inquiry and our team will get back to you within 24-48 hours.

Here's a summary of your inquiry:
SERVICES REQUESTED (${servicesCount}):
${servicesText}

TOTAL: ₹${totalINR.toLocaleString("en-IN")} / $${totalUSD}

Note: Displayed prices are approximate and may change (increase or decrease). Final detailed pricing will be provided after discussion with our sales team.
नोट: दिखाई गई कीमतें अनुमानित हैं और बदल सकती हैं (कम या ज़्यादा)। अंतिम विस्तृत कीमत हमारी सेल्स टीम से चर्चा के बाद दी जाएगी।

If you have any urgent questions, feel free to reply to this email or call us at +91-8299824396.

Best regards,
MICS Team`;
}