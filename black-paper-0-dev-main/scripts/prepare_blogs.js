const fs = require('fs');

const rawServices = JSON.parse(fs.readFileSync('extracted_services.json', 'utf8'));

// Group into batches of 10
let batches = [];
for (let i = 0; i < rawServices.length; i += 10) {
  batches.push(rawServices.slice(i, i + 10));
}

const scriptContent = `import fs from 'fs';
import path from 'path';

// This script requires the @google/genai package or similar.
// Run: npm install @google/genai dotenv
// Create a .env file with GEMINI_API_KEY=your_key

// We have ${rawServices.length} services separated into batches of 10
const batches = ${JSON.stringify(batches, null, 2)};

const MASTER_PROMPT = \`You are an expert legal, compliance, taxation, NGO, startup and SEO content strategist for India.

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
Generate ONLY Markdown text format. Make it visually structured, engaging, and publish-ready.\`;

async function generateBlog(topic) {
  console.log(\`Generating blog for: \${topic}...\`);
  
  const prompt = MASTER_PROMPT.replace(/{{SERVICE_NAME}}/g, topic);
  
  // Example API call integration here
  /*
  const response = await model.generateContent({
    prompt: prompt
  });
  const content = response.text;
  */
  
  const content = \`# Content for \${topic}\\n\\n(This is a placeholder. Integrate your API to generate the full 6000-word content using the master prompt!)\`;
  
  const slug = topic.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
  const filePath = path.join(process.cwd(), 'data', 'blogs', \`\${slug}.md\`);
  
  fs.writeFileSync(filePath, content);
  console.log(\`Saved: \${filePath}\`);
}

async function runBatch(batchIndex) {
  const dir = path.join(process.cwd(), 'data', 'blogs');
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  if (batchIndex >= batches.length) {
    console.error(\`Batch index \${batchIndex} is out of bounds. Max batch index is \${batches.length - 1}\`);
    return;
  }

  const batch = batches[batchIndex];
  console.log(\`\\n=== STARTING BATCH \${batchIndex} (\${batch.length} services) ===\\n\`);

  for (const topic of batch) {
    try {
      await generateBlog(topic);
      // Wait to avoid rate limits (e.g. 15 seconds)
      await new Promise(resolve => setTimeout(resolve, 15000));
    } catch (err) {
      console.error(\`Error generating \${topic}:\`, err);
    }
  }
  
  console.log(\`\\n=== FINISHED BATCH \${batchIndex} ===\\n\`);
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
`;

fs.writeFileSync('scripts/generate_blogs.mjs', scriptContent);
console.log('Successfully updated generate_blogs.mjs with ' + rawServices.length + ' services in ' + batches.length + ' batches!');
