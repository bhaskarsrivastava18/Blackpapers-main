import { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Grievance Redressal Policy | BlackPapers",
  description: "BlackPapers Grievance Redressal mechanism with multi-tier escalation, timelines, and contact details for the Nodal Grievance Officer.",
}

export default function GrievancePage() {
  return (
    <main className="min-h-screen pt-20">
      <section className="py-16 bg-primary text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Grievance Redressal Policy</h1>
            <p className="text-xl opacity-90">Our structured process for addressing your concerns, complaints, and feedback</p>
            <p className="text-sm opacity-70 mt-4">Effective Date: May 9, 2024 &nbsp;|&nbsp; Last Revised: May 9, 2024</p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-white p-8 md:p-14 rounded-2xl shadow-xl border border-border">
            <div className="prose prose-blue max-w-none space-y-10 text-foreground/80 leading-relaxed">

              {/* CLAUSE 1 */}
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">1. Purpose & Objective</h2>
                <p>
                  1.1. BlackPapers (a brand operated by Tributaries Unicorn LLP) is committed to maintaining the highest standards of service quality and customer satisfaction.
                </p>
                <p>
                  1.2. This Grievance Redressal Policy (&quot;Policy&quot;) establishes a transparent, structured, and time-bound mechanism for addressing complaints, disputes, and concerns raised by users (&quot;Complainants&quot;) of our Platform and services.
                </p>
                <p>
                  1.3. This Policy is published in compliance with:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>The Information Technology Act, 2000 (Section 79 read with IT Intermediary Guidelines).</li>
                  <li>The Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021.</li>
                  <li>The Consumer Protection Act, 2019.</li>
                  <li>The Consumer Protection (E-Commerce) Rules, 2020.</li>
                  <li>The Digital Personal Data Protection Act, 2023.</li>
                </ul>
              </section>

              {/* CLAUSE 2 */}
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">2. Scope of Grievances</h2>
                <p>This Policy covers complaints relating to:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>2.1. Service Quality:</strong> Dissatisfaction with the quality, accuracy, or completeness of professional services delivered.</li>
                  <li><strong>2.2. Service Delays:</strong> Unreasonable delays in the execution or delivery of services beyond committed timelines (excluding delays caused by government portals or client-side document shortfalls).</li>
                  <li><strong>2.3. Payment & Billing:</strong> Disputes related to incorrect charges, double billing, failed refunds, or unauthorised transactions.</li>
                  <li><strong>2.4. Data Privacy:</strong> Concerns regarding the collection, use, storage, or disclosure of personal data, including requests to exercise rights under the DPDP Act, 2023.</li>
                  <li><strong>2.5. Platform Issues:</strong> Technical bugs, account access problems, or security vulnerabilities on the Platform.</li>
                  <li><strong>2.6. Professional Misconduct:</strong> Allegations of misconduct, negligence, or unethical behaviour by any professional associated with BlackPapers.</li>
                  <li><strong>2.7. Content Complaints:</strong> Objections to content published on the Platform (blog articles, guides) that is perceived as inaccurate, misleading, or infringing on rights.</li>
                </ul>
              </section>

              {/* CLAUSE 3 */}
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">3. Grievance Redressal Framework</h2>
                <p>Our grievance mechanism operates on a <strong>three-tier escalation model</strong>:</p>

                {/* TIER 1 */}
                <div className="bg-muted/50 p-6 rounded-xl border border-border mt-6 mb-6">
                  <h3 className="text-xl font-bold text-primary mb-3">Tier 1: Customer Support Team</h3>
                  <p><strong>Channel:</strong></p>
                  <ul className="list-disc pl-6 space-y-1 mb-3">
                    <li>Email: <strong>connect@blackpapers.in</strong></li>
                    <li>Phone: <strong>+91 82998 24396</strong> (Mon–Sat, 10:00 AM – 7:00 PM IST)</li>
                    <li>WhatsApp: <strong>+91 82998 24396</strong></li>
                  </ul>
                  <p><strong>Acknowledgement:</strong> Within <strong>24 hours</strong> of receiving the complaint.</p>
                  <p><strong>Resolution Target:</strong> Within <strong>7 working days</strong> from acknowledgement.</p>
                  <p><strong>Scope:</strong> General service queries, status updates, minor billing issues, document requests, and routine support matters.</p>
                </div>

                {/* TIER 2 */}
                <div className="bg-muted/50 p-6 rounded-xl border border-border mb-6">
                  <h3 className="text-xl font-bold text-primary mb-3">Tier 2: Grievance Redressal Officer</h3>
                  <p>
                    If the complaint is not resolved satisfactorily at Tier 1, or if the Complainant is dissatisfied with the resolution provided, the matter may be escalated to the Nodal Grievance Redressal Officer.
                  </p>
                  <div className="bg-white p-5 rounded-lg border border-border mt-4">
                    <p><strong>Name:</strong> Mr. Vishvendra Singh</p>
                    <p><strong>Designation:</strong> Compliance Lead &amp; Nodal Grievance Officer</p>
                    <p><strong>Email:</strong> vishvendra@blackpapers.in</p>
                    <p><strong>Phone:</strong> +91 82998 24396</p>
                    <p><strong>Address:</strong> BlackPapers (A Unit of Tributaries Unicorn LLP), Delhi, India</p>
                  </div>
                  <p className="mt-4"><strong>Acknowledgement:</strong> Within <strong>48 hours</strong> of receiving the escalation.</p>
                  <p><strong>Resolution Target:</strong> Within <strong>15 working days</strong> from the date of escalation.</p>
                  <p><strong>Scope:</strong> Complex disputes, service failure investigations, refund disputes, data privacy complaints, and professional misconduct allegations.</p>
                </div>

                {/* TIER 3 */}
                <div className="bg-muted/50 p-6 rounded-xl border border-border">
                  <h3 className="text-xl font-bold text-primary mb-3">Tier 3: External Regulatory Bodies</h3>
                  <p>
                    If the Complainant is not satisfied with the resolution provided at Tier 2, they may approach the following external bodies:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 mt-3">
                    <li><strong>Consumer Forum:</strong> File a complaint under the Consumer Protection Act, 2019 via the National Consumer Helpline (NCH) at <strong>1800-11-4000</strong> or online at <strong>consumerhelpline.gov.in</strong>.</li>
                    <li><strong>Data Protection Board of India:</strong> For complaints regarding personal data processing under the DPDP Act, 2023 (once the Board is constituted).</li>
                    <li><strong>Professional Regulatory Bodies:</strong> Complaints against specific professionals (CAs, CSs, Advocates) may be filed with ICAI, ICSI, or BCI respectively.</li>
                    <li><strong>Arbitration:</strong> As outlined in our <Link href="/terms" className="text-primary underline font-semibold">Terms of Use</Link> (Clause 15).</li>
                  </ul>
                </div>
              </section>

              {/* CLAUSE 4 */}
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">4. How to File a Complaint</h2>
                <p>
                  4.1. To ensure efficient processing, all complaints should include the following information:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Full Name:</strong> As registered on the Platform.</li>
                  <li><strong>Registered Email / Phone Number:</strong> For identity verification.</li>
                  <li><strong>Order / Transaction ID:</strong> If the complaint relates to a specific service.</li>
                  <li><strong>Service Name:</strong> The specific service you purchased.</li>
                  <li><strong>Date of Purchase:</strong> When the order was placed.</li>
                  <li><strong>Detailed Description:</strong> A clear and factual description of the complaint, including dates, names of persons interacted with, and the specific resolution you are seeking.</li>
                  <li><strong>Supporting Documents:</strong> Screenshots, email threads, payment receipts, or any evidence supporting your complaint.</li>
                </ul>
                <p>
                  4.2. Complaints may be submitted via:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Email:</strong> connect@blackpapers.in (Subject: &quot;Grievance — [Your Order ID]&quot;)</li>
                  <li><strong>WhatsApp:</strong> +91 82998 24396</li>
                  <li><strong>Postal Mail:</strong> BlackPapers (A Unit of Tributaries Unicorn LLP), Delhi, India</li>
                </ul>
              </section>

              {/* CLAUSE 5 */}
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">5. Complaint Processing Workflow</h2>
                <p>Upon receipt of a complaint, the following process is followed:</p>

                <div className="overflow-x-auto mt-4">
                  <table className="min-w-full border-collapse border border-border text-sm">
                    <thead>
                      <tr className="bg-muted">
                        <th className="border border-border p-3 text-left font-bold">Step</th>
                        <th className="border border-border p-3 text-left font-bold">Action</th>
                        <th className="border border-border p-3 text-left font-bold">Timeline</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border border-border p-3 font-semibold">1. Receipt</td>
                        <td className="border border-border p-3">Complaint received and logged with a unique Ticket ID.</td>
                        <td className="border border-border p-3">Immediate</td>
                      </tr>
                      <tr className="bg-muted/50">
                        <td className="border border-border p-3 font-semibold">2. Acknowledgement</td>
                        <td className="border border-border p-3">Complainant receives confirmation email with Ticket ID and expected resolution timeline.</td>
                        <td className="border border-border p-3">Within 24–48 hours</td>
                      </tr>
                      <tr>
                        <td className="border border-border p-3 font-semibold">3. Investigation</td>
                        <td className="border border-border p-3">Internal review of the complaint. May involve contacting the assigned professional, reviewing documents, and examining service records.</td>
                        <td className="border border-border p-3">3–10 working days</td>
                      </tr>
                      <tr className="bg-muted/50">
                        <td className="border border-border p-3 font-semibold">4. Resolution</td>
                        <td className="border border-border p-3">Complainant is informed of the findings and the proposed resolution (refund, re-service, service credit, or explanation).</td>
                        <td className="border border-border p-3">Within 15 working days</td>
                      </tr>
                      <tr>
                        <td className="border border-border p-3 font-semibold">5. Closure</td>
                        <td className="border border-border p-3">If the Complainant accepts the resolution, the ticket is closed. A feedback survey may be sent.</td>
                        <td className="border border-border p-3">Upon acceptance</td>
                      </tr>
                      <tr className="bg-muted/50">
                        <td className="border border-border p-3 font-semibold">6. Escalation</td>
                        <td className="border border-border p-3">If the Complainant rejects the resolution, the matter is escalated to the next tier.</td>
                        <td className="border border-border p-3">As applicable</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>

              {/* CLAUSE 6 */}
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">6. Types of Remedies</h2>
                <p>Depending on the nature and validity of the complaint, the following remedies may be offered:</p>
                <ul className="list-disc pl-6 space-y-3">
                  <li><strong>6.1. Full or Partial Refund:</strong> As per the eligibility criteria defined in our <Link href="/refunds" className="text-primary underline font-semibold">Refund Policy</Link>.</li>
                  <li><strong>6.2. Service Re-Execution:</strong> If the service was not completed to the agreed standard, we will re-execute it at no additional cost.</li>
                  <li><strong>6.3. Service Credits:</strong> Credits of equivalent or higher value applicable to future services.</li>
                  <li><strong>6.4. Corrective Action:</strong> Internal action against the professional or team member responsible, including retraining, reassignment, or termination of association.</li>
                  <li><strong>6.5. Formal Apology:</strong> A written apology acknowledging the service failure and the steps taken to prevent recurrence.</li>
                  <li><strong>6.6. Explanation / Clarification:</strong> If the investigation finds that the complaint is based on a misunderstanding or unrealistic expectations, a detailed explanation will be provided.</li>
                </ul>
              </section>

              {/* CLAUSE 7 */}
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">7. Data Privacy Complaints</h2>
                <p>
                  7.1. If your complaint relates to the processing of your personal data, please refer to our <Link href="/privacy" className="text-primary underline font-semibold">Privacy Policy</Link> (Clause 10) for your rights as a Data Principal under the DPDP Act, 2023.
                </p>
                <p>
                  7.2. Data privacy complaints must be addressed to the Grievance Officer (Tier 2) with the subject line &quot;Data Principal Rights Request — [Your Name].&quot;
                </p>
                <p>
                  7.3. We will respond to all data privacy complaints within <strong>30 days</strong> as mandated by the DPDP Act.
                </p>
                <p>
                  7.4. If you are dissatisfied with our response, you may file a complaint with the <strong>Data Protection Board of India</strong> (once constituted).
                </p>
              </section>

              {/* CLAUSE 8 */}
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">8. Content Takedown Requests</h2>
                <p>
                  8.1. If you believe any content on the Platform infringes your intellectual property rights, violates your privacy, or is defamatory, you may submit a takedown request to the Grievance Officer.
                </p>
                <p>
                  8.2. The request must include: (a) Identification of the content in question (URL); (b) Basis of the complaint (copyright, trademark, privacy, defamation); (c) Evidence of your rights or authority to make the claim; (d) A statement of good faith.
                </p>
                <p>
                  8.3. We will review and act on valid takedown requests within <strong>36 hours</strong> for content involving privacy violations and within <strong>15 days</strong> for other content complaints, as per the IT Intermediary Guidelines, 2021.
                </p>
              </section>

              {/* CLAUSE 9 */}
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">9. Frivolous & Malicious Complaints</h2>
                <p>
                  9.1. BlackPapers reserves the right to reject complaints that are found to be frivolous, vexatious, or made in bad faith.
                </p>
                <p>
                  9.2. Repeated filing of the same complaint without new information, or complaints intended to harass or intimidate our team, may result in: (a) Rejection of the complaint; (b) Suspension of the complainant&apos;s account; (c) Legal action, including claims for damages and defamation.
                </p>
              </section>

              {/* CLAUSE 10 */}
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">10. Record Keeping & Reporting</h2>
                <p>
                  10.1. All complaints, investigations, and resolutions are documented and maintained for a period of <strong>3 (three) years</strong> from the date of closure.
                </p>
                <p>
                  10.2. The Grievance Officer shall publish a monthly compliance report summarising: (a) Number of complaints received; (b) Number of complaints resolved; (c) Average resolution time; (d) Pending complaints and reasons for pendency.
                </p>
                <p>
                  10.3. This report is available to regulatory authorities upon request.
                </p>
              </section>

              {/* CLAUSE 11 */}
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">11. Amendments</h2>
                <p>
                  BlackPapers reserves the right to amend this Policy at any time. Changes will be effective upon posting on this page with an updated revision date. We encourage you to review this Policy periodically.
                </p>
              </section>

              {/* CLAUSE 12 */}
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">12. Governing Law</h2>
                <p>
                  This Grievance Redressal Policy shall be governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of the courts in <strong>New Delhi, India</strong>.
                </p>
              </section>

            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
