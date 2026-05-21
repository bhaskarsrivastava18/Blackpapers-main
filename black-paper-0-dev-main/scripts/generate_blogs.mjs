import fs from 'fs';
import path from 'path';
import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config();

// Ensure GEMINI_API_KEY is available
if (!process.env.GEMINI_API_KEY) {
  console.error("ERROR: GEMINI_API_KEY is missing in your .env file!");
  process.exit(1);
}

// Initialize Gemini API
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// We have 406 services separated into batches of 10
const batches = [
  [
    "Company Registration",
    "LLP Registration",
    "Public Limited Company Registration",
    "One Person Company Registration",
    "Partnership Firm Registration",
    "Sole Proprietorship Registration",
    "Nidhi Company Registration",
    "Producer Company Registration",
    "Sole Proprietorship to Pvt. Ltd. Company",
    "Conversion of Pvt. Ltd. to Public Limited"
  ],
  [
    "Indian Subsidiary Company Registration",
    "Shop & Establishment License",
    "CE Certification",
    "PSARA License",
    "Trade License",
    "Music License",
    "Health Trade License",
    "Factory License",
    "FDA Certification",
    "GMP Certification"
  ],
  [
    "Liquor License",
    "AYUSH License",
    "WPC Certification",
    "PESO Certification",
    "CAPEXIL Certificate",
    "TEC Certification",
    "NASSCOM Membership",
    "MSO License",
    "DOT OSP Compliance",
    "IP-1 License in India"
  ],
  [
    "HITS Operator",
    "FIFP Approval for Telecom",
    "Halal Certification",
    "Homologation Certificate in India",
    "Vehicle Type Approval Certificate in India",
    "IMEI Number Registration",
    "IMEI Certificate for Import of Mobile Handsets",
    "IMEI Certificate Generation",
    "GJEPC Certificate",
    "MSME Registration"
  ],
  [
    "IEC Registration",
    "EPF Registration",
    "RERA Registration",
    "NSIC Registration",
    "ESI Registration",
    "FIEO Registration",
    "Building NOC",
    "BOCW Act Registration",
    "RERA Registration for Agents",
    "RERA Registration For Promoters"
  ],
  [
    "APEDA Registration",
    "RNI Registration",
    "Spice Board Registration",
    "Guest House Registration",
    "Barcode Registration",
    "World Manufacturer Identifier (WMI) Code",
    "Telemarketing Registration in India",
    "Trusted Telecom Approval",
    "Uplinking or Downlinking Channels Permission",
    "PM-WANI Registration"
  ],
  [
    "Flipkart Seller Registration",
    "Sanitary Import Permit",
    "NPOP Certification",
    "Coconut Board Registration",
    "Drone Registration",
    "IEC Code Renewal",
    "Political Party Registration",
    "NGO Registration",
    "80G and 12A Registration",
    "Section 8 Company Registration"
  ],
  [
    "Society Registration",
    "FCRA Registration",
    "eAnudaan",
    "Trust Registration",
    "DARPAN/ Niti Ayog",
    "Strike off Section 8 Companies",
    "NGO CSR-1 Filing",
    "ISO Registration",
    "ISO 14001 EMS",
    "ISO 22000 FSMS"
  ],
  [
    "ISO 9001 2015",
    "ISO 50001 Energy Management",
    "ISO 45001 certification",
    "ISO 20000 Certification",
    "ISO 31000 Certification",
    "ISO 13485 Certification",
    "ISO 21101:2014 Certification",
    "ISO 37001:2016 Certification",
    "ISO 27001 ISMS Certification",
    "ISO 16001 Certification"
  ],
  [
    "ISO 39001 Certification",
    "ISO 2768-1 Certification",
    "IP & Trademark",
    "Trademark Registration",
    "Trademark Objection",
    "Trademark Assignment",
    "Design Registration",
    "Trademark Rectification",
    "Intellectual Property Dispute",
    "International Trademark Registration"
  ],
  [
    "Trademark Renewal",
    "Trademark Classes Finder",
    "Trademark Hearing",
    "Compliance Calendar",
    "Trademark Watch Services",
    "Trademark Monitoring",
    "International Trademark Registration",
    "Trademark Registration USA",
    "Trademark Registration Mauritius",
    "Trademark Registration Dubai"
  ],
  [
    "Trademark Registration France",
    "Trademark Registration Singapore",
    "UK Trademark Registration",
    "Trademark Registration Luxembourg",
    "Trademark Registration Indonesia",
    "Trademark Registration Poland",
    "Trademark Registration Japan",
    "Trademark Registration Germany",
    "Trademark Registration Sri Lanka",
    "Trademark Registration Egypt"
  ],
  [
    "Design Registration",
    "Design Registration Renewal",
    "Registration of Geographical Indication (GI)",
    "Copyright Registration",
    "Copyright Disclaimer",
    "Copyright Licensing",
    "Copyright Objection",
    "Copyright Assignment",
    "Patent Registration",
    "Indian Patent Search"
  ],
  [
    "Patent Opposition",
    "Patent Revocation",
    "Trademark Registration in USA",
    "Trademark Registration in Mauritius",
    "Trademark Registration in Dubai",
    "Trademark Registration in France",
    "Trademark Registration in Singapore",
    "UK Trademark Registration",
    "Trademark Registration in Luxembourg",
    "Trademark Registration in Indonesia"
  ],
  [
    "Trademark Registration in Poland",
    "Trademark Registration in Japan",
    "Compliance",
    "GST Registration",
    "GST Return Filing",
    "TDS Return Filing",
    "Professional Tax Registration",
    "Income Tax Return Filing",
    "GST Annual Return Filing",
    "GST LUT Form"
  ],
  [
    "Service Level Agreement",
    "Share Purchase Agreement",
    "Franchise Agreement",
    "Shareholder's Agreement",
    "Joint Venture Agreement",
    "Sale Deed Registration",
    "Gift Deed",
    "Residential Rental Agreement",
    "Commercial Rental Agreement",
    "Relinquishment Deed"
  ],
  [
    "Probate of Will",
    "Winding Up of Private Limited Company",
    "Closing a Limited Liability Partnership",
    "Annual Compliance of a Pvt. Ltd. Company",
    "Annual Filing for LLP",
    "Event Based Compliances in a Company",
    "Change in Object Clause",
    "Appointment and Resignation of Directors",
    "Change in Name Clause",
    "Removal of Director"
  ],
  [
    "Nidhi Company Compliance",
    "Section 8 Company Compliance",
    "NBFC Compliance",
    "Change in Registered Office",
    "Change in Share Capital",
    "Revival of Struck Off Companies",
    "MCA Compliance",
    "Change in Directors",
    "Change in LLP Agreement",
    "Liquidation of Company"
  ],
  [
    "AGR-Return Filing",
    "Form AOC-4",
    "Form MGT-7",
    "SPICe+ Form",
    "AGILE PRO S",
    "GST Registration",
    "GST Return Filing",
    "TDS Return Filing",
    "Professional Tax Registration",
    "Income Tax Return Filing"
  ],
  [
    "GST Annual Return Filing",
    "GST LUT Form",
    "GST Compliance Services",
    "Income Tax Compliance",
    "Due Diligence",
    "Business Plan",
    "Virtual CFO Services",
    "Accounts Payable Service",
    "Accounts Receivable Services",
    "Tax Audit"
  ],
  [
    "Forensic Audit",
    "Bookkeeping Services",
    "Fundraising Services",
    "Term sheet",
    "Manufacturing Audit",
    "Technical Audit",
    "Factory Sanitation Audit",
    "M2M Communications",
    "Ethical Audits",
    "Insurance Audit"
  ],
  [
    "Fractional CFO Services",
    "Service Level Agreement",
    "Share Purchase Agreement",
    "Franchise Agreement",
    "Sale Deed Registration",
    "Gift Deed",
    "Residential Rental Agreement",
    "Commercial Rental Agreement",
    "Relinquishment Deed",
    "Probate of Will"
  ],
  [
    "Shareholder’s Agreement",
    "Joint Venture Agreement",
    "Legal Notice",
    "RERA Complaint",
    "Cheque Bounce Notice",
    "Consumer Complaint",
    "Public Interest Litigation",
    "Caveat Petition",
    "Legal Heir Certificate",
    "Section 8-Demand Notice"
  ],
  [
    "Succession Certificate in India",
    "Lease Agreement Drafting",
    "Will Drafting",
    "Mutual Divorce",
    "Marriage Registration",
    "Divorce Notice",
    "Property Registration",
    "Property Valuation",
    "Property Verification",
    "Lease Registration"
  ],
  [
    "Will Registration",
    "Power of Attorney (POA)",
    "Vendor Agreement",
    "License Agreement",
    "Legal Notice for Defamation",
    "Legal Notice for Non-Payment of Salary",
    "Quashing of FIR",
    "Asset Purchase Agreement",
    "Writ Petition",
    "Domestic Violence"
  ],
  [
    "Defamation Law in India",
    "Legal Notice for Non-Payment of Dues",
    "Online Dispute Resolution",
    "Online Legal India Services",
    "Company Dispute Resolution",
    "Consumer Dispute Resolution",
    "Secretarial Audit",
    "Sole Proprietorship to Pvt. Ltd. Company",
    "Conversion of Pvt. Ltd. to Public Limited",
    "Conversion of LLP to Private Company"
  ],
  [
    "Partnership Firm into Pvt. Ltd. Company",
    "Regulatory",
    "Legal Metrology Act Registration",
    "Model Approval Certificate for Weights and Measures",
    "LMPC Importer License",
    "Legal Metrology Dealer License",
    "Legal Metrology Manufacturer License",
    "Legal Metrology Repairer License",
    "Packaged Commodity Registration",
    "Legal Metrology License Renewal"
  ],
  [
    "Legal Metrology Compliance & Audit",
    "BIS Registration",
    "Eco Mark Scheme Certification",
    "ISI Mark Certification",
    "BIS CRS Registration",
    "BIS LAB Recognition Scheme",
    "Hallmark Registration",
    "Assaying and Hallmarking Centre",
    "BIS CRS Certification for Power Banks",
    "AGMARK License"
  ],
  [
    "BIS Certification for Toys",
    "FMCS BIS Certification",
    "Development, Planning & Implementation of CSR Strategy",
    "Drug License",
    "Retail Drug License",
    "Manufacturing Drug License",
    "Wholesale Drug License",
    "Medical Device Registration",
    "CDSCO Registration",
    "CDSCO Cosmetic Import Registration"
  ],
  [
    "CDSCO Medical Device Import License",
    "Cosmetic Manufacturing License",
    "In Vitro Diagnostic Device Manufacturing License",
    "InVitro Diagnostic Device Import License",
    "Drug Export NOC",
    "Dual-Use NOC",
    "CDSCO Test License",
    "ADC NOC",
    "CDSCO Drugs Import License",
    "Alternative Investment Fund Registration"
  ],
  [
    "Mergers and Acquisitions",
    "Recovery of Shares",
    "Merchant Banker License",
    "AMFI Registration",
    "Collective Investment Scheme",
    "Registration of Underwriters with SEBI",
    "PMS Registration SEBI",
    "Insurance Repository Registration",
    "Insurance Company License",
    "Insurance Web Aggregator License"
  ],
  [
    "Insurance Broker License",
    "Insurance Surveyors and Loss Assessors Registration",
    "Insurance Marketing Firm",
    "Insurance Self-Network Platform",
    "FEMA Compliance",
    "Liaison Office Registration",
    "Branch Office Registration",
    "Project Office Registration",
    "UL VNO License",
    "WPC Import License"
  ],
  [
    "IPLC License",
    "Non-Network License Services",
    "Network License",
    "Access Service License Registration",
    "DPL/NDPL License",
    "Demonstration License",
    "FCC Certification",
    "Environmental",
    "Fire Department NOC",
    "Delhi Pollution Control Committee"
  ],
  [
    "Delhi | Lucknow Pollution Control Board",
    "NOC Pollution Control Board",
    "CGWA-Water Boring",
    "E-waste License for Dismantling",
    "License for charging station in UP",
    "Phase II Soil and Groundwater Investigations",
    "Consent for Establishment (CFE) from SPCB",
    "EPR Registration",
    "Refurbisher Authorization and License",
    "PRO Authorization"
  ],
  [
    "Plastic Waste Authorization",
    "E-Waste Recycling Authorization",
    "EPR Authorization for E-waste",
    "EPR Post Compliance (E-Waste)",
    "Authorization for Export of E-waste",
    "EPR Target Fulfilment",
    "EPR Authorization For Battery Waste",
    "EPR Authorization for Plastic Waste Management",
    "EPR Post Compliance – Plastic Waste",
    "Plastic Waste Recycling Plant & PWM"
  ],
  [
    "Plastic Waste Processors Authorisation",
    "EPR Fulfilment For Plastic Waste Management",
    "Solid Waste Management Authorization",
    "Hazardous Waste Management Authorization",
    "Authorization for Import of Hazardous Waste",
    "Authorization for Export of Hazardous Waste",
    "Bio Medical Waste Recycling Plant",
    "Hazardous Waste Export Authorization",
    "Land Waste Management",
    "Hazardous Waste Management and Compliance Assurance"
  ],
  [
    "Industrial Waste Management",
    "New Lead Acid Battery Import License",
    "Lithium-Ion Battery Import License",
    "Registration for Lead Acid Battery Recycling",
    "Registration for Scrap Battery Import",
    "Authorized Vehicle Scrapping Facility (AVSF)",
    "TSDF Facility Services",
    "iCAT Certification",
    "Carbon Credit Accounting",
    "LEED Zero Carbon Certification"
  ],
  [
    "LEED Zero Water Certification",
    "Green Building Certification",
    "PEFC Certification",
    "FSC Certification",
    "Vriksh Certification",
    "Carbon Footprint Calculation Consulting",
    "Environment, Social and Governance (ESG) Strategies",
    "Construction and Demolition (C&D) Waste Recycling",
    "Risk Assessment",
    "Supply Chain and Human Rights and Environmental Due Diligence"
  ],
  [
    "Carbon Credit Trading Scheme",
    "Environmental Due Diligence Services",
    "State Pollution Control Board (SPCB) - NOC",
    "Environmental Auditing",
    "Environmental Clearance",
    "Environmental Impact Assessment (EIA)",
    "Hydrogeological Survey Report",
    "Half-Yearly Environmental Compliance",
    "Social Impact Assessment",
    "Wildlife Conservation Plan"
  ],
  [
    "Environmental Management Plan Report",
    "Consent for Operation (CFO)",
    "Extended Producer Responsibility",
    "Soil Testing",
    "CDP Reporting",
    "ESDD in Food Processing Industry",
    "ESDD in Tobacco Industry",
    "ESDD in Aerospace Industry",
    "ESDD in Renewable Energy Industry",
    "ESDD in Financial & Banking Sector"
  ],
  [
    "ESDD in Dairy Industry",
    "ESDD in the Sugar Industry",
    "ESDD in Iron and Steel Industry",
    "ESDD in Agricultural Equipment Manufacturing Industry",
    "ESDD in Solar Energy Industry",
    "ESDD in Furniture and Fixtures Industry"
  ]
];

const MASTER_PROMPT = `You are an expert legal, compliance, taxation, NGO, startup and SEO content strategist for India.

Your task is to create a FULLY DETAILED, SEO-OPTIMIZED, AI-SEARCH-FRIENDLY, HUMAN-FRIENDLY, HIGH-CONVERTING BLOG ARTICLE for BlackPapers Sarthies Private Limited.

IMPORTANT OBJECTIVE:
The blog should:
1. Rank on Google
2. Rank in AI search engines
3. Build trust & authority
4. Generate leads organically
5. Educate users deeply
6. Improve EEAT signals
7. Increase website retention time
8. Encourage users to contact BlackPapers
9. Encourage internal page navigation
10. Become one of the best resources on the topic in India

==================================================
BLOG INPUTS
==================================================

SERVICE NAME:
{{SERVICE_NAME}}

PRIMARY KEYWORD:
{{SERVICE_NAME}} Registration/Compliance in India

SECONDARY KEYWORDS:
{{SERVICE_NAME}} process, {{SERVICE_NAME}} fees, how to apply for {{SERVICE_NAME}}, {{SERVICE_NAME}} documents required, BlackPapers consultancy

TARGET AUDIENCE:
NGOs / Startups / Businesses / LLP / Private Limited / Founders / MSMEs / Trusts / Societies / Section 8 Companies etc.

SEARCH INTENT:
Informational / Commercial / Transactional

BLOG LENGTH:
Minimum 3500–6000 words

LANGUAGE:
Simple professional English with easy readability.
Use Indian business/legal terminology wherever required.

==================================================
CONTENT WRITING RULES
==================================================

1. Content must be:
- 100% plagiarism free
- Human sounding
- SEO optimized
- AI-search optimized
- Conversational
- Highly informative
- Properly formatted
- Trust building
- Deeply researched

2. Avoid:
- Robotic tone
- Keyword stuffing
- Very long paragraphs
- Generic AI writing
- Repetition

3. Use:
- Tables
- Bullet points
- Step-by-step explanations
- Practical examples
- Government references
- Expert insights
- FAQs
- Comparison tables
- Pro tips
- Common mistakes
- Checklists

4. Add proper transition sentences between sections.
5. Every major section should be separated using horizontal separators.
6. Mention latest rules, applicability, compliance requirements, penalties, timelines and practical business implications wherever required.
7. Include practical scenarios and examples.
8. Use proper heading hierarchy (H1, H2, H3, H4).
9. Include NLP keywords naturally throughout the article.
10. Add CTA naturally throughout the article instead of aggressive selling.

==================================================
BLOG STRUCTURE
==================================================

# 1. SEO TITLE (Emotional + keyword rich, Under 60 characters)
# 2. META DESCRIPTION (150–160 characters, High CTR)
# 3. URL SLUG
# 4. FEATURED SNIPPET SUMMARY (40–60 words)
# 5. INTRODUCTION (Hook emotionally, pain points, keyword in first 100 words)
# 6. QUICK HIGHLIGHTS SECTION (Table: Processing Time, Authority, Applicability, Benefits, Penalties, Fees, Validity, Renewal)
# 7. TABLE OF CONTENTS
# 8. WHAT IS {{SERVICE_NAME}}
# 9. OBJECTIVE / PURPOSE
# 10. WHO SHOULD APPLY / APPLICABILITY
# 11. ELIGIBILITY CRITERIA
# 12. BENEFITS (legal + business + funding + branding + operational)
# 13. FEATURES / KEY HIGHLIGHTS
# 14. DOCUMENTS REQUIRED (Table: Name, Purpose, Mandatory/Optional)
# 15. STEP-BY-STEP PROCESS
# 16. GOVERNMENT DEPARTMENTS / PORTALS INVOLVED
# 17. TIMELINE
# 18. GOVERNMENT FEES / PROFESSIONAL FEES
# 19. COMPLIANCES AFTER REGISTRATION
# 20. PENALTIES / LEGAL RISKS
# 21. COMMON MISTAKES PEOPLE MAKE
# 22. WHY MOST APPLICATIONS GET REJECTED
# 23. HOW TO AVOID REJECTION
# 24. PRACTICAL TIPS FROM PROFESSIONALS
# 25. COMPARISON TABLES (e.g. Trust vs Society, Proprietorship vs LLP)
# 26. CASE STUDY / PRACTICAL EXAMPLE
# 27. WHO SHOULD NOT APPLY
# 28. RECENT UPDATES / AMENDMENTS
# 29. IMPORTANT LEGAL SECTIONS / ACTS
# 30. CHECKLIST BEFORE APPLYING
# 31. HOW BLACKPAPERS HELPS (Expert support, end-to-end, WhatsApp updates)
# 32. WHY CHOOSE BLACKPAPERS (Transparency, in-house experts, affordable)
# 33. FREE RESOURCES (Checklists, templates, community)
# 34. FAQs (Minimum 10–15 practical SEO-optimized FAQs)
# 35. PEOPLE ALSO READ (Internal link ideas)
# 36. SOURCES & REFERENCES (MCA, Income Tax, GST, RBI, DPIIT, etc.)
# 37. CONCLUSION (Strong summary, encourage action)

==================================================
FINAL OUTPUT FORMAT
==================================================
Generate ONLY Markdown text format. Make it visually structured, engaging, and publish-ready.`;

async function generateBlog(topic) {
  const slug = topic.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
  const filePath = path.join(process.cwd(), 'data', 'blogs', `${slug}.md`);

  if (fs.existsSync(filePath)) {
    console.log(`Skipping ${topic}: File already exists.`);
    return false;
  }

  console.log(`Generating blog for: ${topic}...`);
  const prompt = MASTER_PROMPT.replace(/{{SERVICE_NAME}}/g, topic);
  
  let attempts = 0;
  const maxAttempts = 3;

  while (attempts < maxAttempts) {
    try {
      const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" }); 
      const result = await model.generateContent(prompt);
      let content = result.response.text();
      
      if (content.startsWith('```markdown')) {
         content = content.substring(11, content.length - 3);
      } else if (content.startsWith('```')) {
         content = content.substring(3, content.length - 3);
      }
      
      fs.writeFileSync(filePath, content.trim());
      console.log(`Saved: ${filePath}`);
      return true; // Success
    } catch (error) {
      if (error.message.includes('429') || error.message.includes('Too Many Requests')) {
        attempts++;
        const waitTime = attempts * 60000; // Wait 1, 2, 3 minutes
        console.warn(`Rate limit hit for ${topic}. Attempt ${attempts}/${maxAttempts}. Waiting ${waitTime/1000}s...`);
        await new Promise(resolve => setTimeout(resolve, waitTime));
      } else {
        console.error(`Failed to generate blog for ${topic}:`, error);
        return false; // Non-rate-limit error, skip
      }
    }
  }

  return false;
}

async function runBatch(batchIndex) {
  const dir = path.join(process.cwd(), 'data', 'blogs');
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  if (batchIndex >= batches.length) {
    console.error(`Batch index ${batchIndex} is out of bounds. Max batch index is ${batches.length - 1}`);
    return;
  }

  const batch = batches[batchIndex];
  console.log(`\n=== STARTING BATCH ${batchIndex} (${batch.length} services) ===\n`);

  for (const topic of batch) {
    try {
      const generated = await generateBlog(topic);
      if (generated) {
        // Wait to avoid rate limits only after an API generation call.
        await new Promise(resolve => setTimeout(resolve, 15000));
      }
    } catch (err) {
      console.error(`Error generating ${topic}:`, err);
    }
  }
  
  console.log(`\n=== FINISHED BATCH ${batchIndex} ===\n`);
}

// Pass batch number as an argument, e.g., 'node scripts/generate_blogs.mjs 0'
const args = process.argv.slice(2);
if (args.length > 0) {
  const batchNum = parseInt(args[0], 10);
  if (!isNaN(batchNum)) {
    runBatch(batchNum);
  } else {
    console.log('Please provide a valid batch number (0 to ' + (batches.length - 1) + ')');
  }
} else {
  console.log('Usage: node scripts/generate_blogs.mjs <batch_number>');
  console.log('Example: node scripts/generate_blogs.mjs 0');
  console.log('Total batches available: ' + batches.length);
}
