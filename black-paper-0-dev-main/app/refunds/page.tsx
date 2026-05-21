import { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy | BlackPapers",
  description: "Comprehensive Refund and Cancellation Policy for BlackPapers professional compliance, legal, and taxation services.",
}

export default function RefundPage() {
  return (
    <main className="min-h-screen pt-20">
      <section className="py-16 bg-primary text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Refund &amp; Cancellation Policy</h1>
            <p className="text-xl opacity-90">Understanding our cancellation, refund, and service credit framework</p>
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
                <h2 className="text-2xl font-bold text-primary mb-4">1. Scope & Applicability</h2>
                <p>
                  1.1. This Refund &amp; Cancellation Policy (&quot;Policy&quot;) governs all services provided by <strong>BlackPapers</strong> (a brand operated by Tributaries Unicorn LLP), including but not limited to company registrations, annual compliances, trademark filings, tax advisory, GST services, FSSAI licensing, import-export code registrations, and all other professional services listed on our Platform.
                </p>
                <p>
                  1.2. By purchasing any service from BlackPapers, you acknowledge that you have read, understood, and agree to be bound by this Policy.
                </p>
                <p>
                  1.3. This Policy must be read in conjunction with our <Link href="/terms" className="text-primary underline font-semibold">Terms of Use</Link> and <Link href="/privacy" className="text-primary underline font-semibold">Privacy Policy</Link>.
                </p>
              </section>

              {/* CLAUSE 2 */}
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">2. Nature of Services</h2>
                <p>
                  2.1. BlackPapers provides specialised professional services that involve significant intellectual effort, document preparation, government interactions, and statutory filings. The nature of these services is fundamentally different from physical goods and standard e-commerce products.
                </p>
                <p>
                  2.2. Each service engagement typically involves multiple stages, including:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Stage 1 — Consultation &amp; Scope Definition:</strong> Understanding your requirements and defining the service scope.</li>
                  <li><strong>Stage 2 — Document Collection &amp; Verification:</strong> Collecting necessary documents, verifying their accuracy, and preparing them for submission.</li>
                  <li><strong>Stage 3 — Drafting &amp; Review:</strong> Preparing legal documents, applications, or financial statements for your review.</li>
                  <li><strong>Stage 4 — Government Filing &amp; Submission:</strong> Submitting applications/forms to the relevant government authority and paying statutory fees.</li>
                  <li><strong>Stage 5 — Follow-Up &amp; Completion:</strong> Following up with the authority, responding to queries, and delivering the final output (certificate, registration number, etc.).</li>
                </ul>
                <p>
                  2.3. Refund eligibility depends on which stage the service has reached at the time of your cancellation request.
                </p>
              </section>

              {/* CLAUSE 3 */}
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">3. Strictly Non-Refundable Components</h2>
                <p>The following charges are <strong>strictly non-refundable</strong> under all circumstances:</p>
                <ul className="list-disc pl-6 space-y-3">
                  <li><strong>3.1. Government Fees:</strong> All statutory fees paid to the Ministry of Corporate Affairs (MCA), Income Tax Department, Goods &amp; Services Tax Network (GSTN), Trademark Registry (IP India), FSSAI, DGFT, RBI, SEBI, IRDAI, RERA, or any other regulatory body on your behalf. These fees are paid directly to the government and are non-recoverable.</li>
                  <li><strong>3.2. Stamp Duty:</strong> Payments made towards judicial or non-judicial stamp papers, e-stamps, or franking charges required for legal documents.</li>
                  <li><strong>3.3. Digital Signature Certificate (DSC):</strong> Costs incurred for the issuance of Class 2/Class 3 Digital Signature Certificates from licensed Certifying Authorities. Once issued, DSCs are non-transferable and non-refundable.</li>
                  <li><strong>3.4. Director Identification Number (DIN):</strong> Fees paid to MCA for DIN applications. Once a DIN is allotted, the fee is non-refundable.</li>
                  <li><strong>3.5. Name Reservation Fees:</strong> Fees paid for RUN (Reserve Unique Name) or SPICe+ name reservations with MCA or trademark search fees.</li>
                  <li><strong>3.6. Third-Party Professional Fees:</strong> Fees already disbursed to Chartered Accountants, Company Secretaries, Advocates, or Registered Valuers who have commenced work on your engagement.</li>
                </ul>
              </section>

              {/* CLAUSE 4 */}
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">4. Refund Eligibility Matrix</h2>
                <p>Professional service fees (excluding non-refundable components above) are governed by the following matrix:</p>

                <div className="overflow-x-auto mt-4">
                  <table className="min-w-full border-collapse border border-border text-sm">
                    <thead>
                      <tr className="bg-muted">
                        <th className="border border-border p-3 text-left font-bold">Cancellation Timing</th>
                        <th className="border border-border p-3 text-left font-bold">Service Stage</th>
                        <th className="border border-border p-3 text-left font-bold">Refund Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border border-border p-3">Within 24 hours of payment</td>
                        <td className="border border-border p-3">No work initiated</td>
                        <td className="border border-border p-3 font-semibold text-green-700">100% of professional fees</td>
                      </tr>
                      <tr className="bg-muted/50">
                        <td className="border border-border p-3">24–48 hours after payment</td>
                        <td className="border border-border p-3">Stage 1 (Consultation only)</td>
                        <td className="border border-border p-3 font-semibold text-green-700">90% of professional fees</td>
                      </tr>
                      <tr>
                        <td className="border border-border p-3">48 hours – 7 days</td>
                        <td className="border border-border p-3">Stage 2 (Documents collected)</td>
                        <td className="border border-border p-3 font-semibold text-yellow-700">50% of professional fees</td>
                      </tr>
                      <tr className="bg-muted/50">
                        <td className="border border-border p-3">After 7 days</td>
                        <td className="border border-border p-3">Stage 3+ (Drafting begun / Filing done)</td>
                        <td className="border border-border p-3 font-semibold text-red-700">No refund</td>
                      </tr>
                      <tr>
                        <td className="border border-border p-3">Any time</td>
                        <td className="border border-border p-3">Government fees already paid</td>
                        <td className="border border-border p-3 font-semibold text-red-700">No refund</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>

              {/* CLAUSE 5 */}
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">5. Cancellation by the Client</h2>
                <p>
                  5.1. You may request cancellation of a service by emailing <strong>connect@blackpapers.in</strong> with the subject line &quot;Service Cancellation Request — [Your Order ID].&quot;
                </p>
                <p>
                  5.2. Cancellation requests must include: (a) Your registered name; (b) Order/Transaction ID; (c) Service name; (d) Reason for cancellation.
                </p>
                <p>
                  5.3. Upon receipt, our team will assess the current stage of the service and respond within <strong>48 business hours</strong> with a determination on refund eligibility.
                </p>
                <p>
                  5.4. <strong>Important:</strong> If you fail to provide required documents within <strong>30 days</strong> of placing an order despite repeated follow-ups, the order will be considered abandoned. No refund will be issued for abandoned orders, as our team&apos;s time and resources have been allocated to your engagement.
                </p>
              </section>

              {/* CLAUSE 6 */}
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">6. Cancellation / Rejection by BlackPapers</h2>
                <p>
                  6.1. BlackPapers reserves the right to cancel a service engagement if: (a) The client provides false, misleading, or fraudulent documents; (b) The client&apos;s request involves illegal activity; (c) The service becomes impossible due to changes in law or government policy.
                </p>
                <p>
                  6.2. In such cases, BlackPapers will refund the professional fee (after deducting government fees already paid and work already completed) within <strong>15 working days</strong>.
                </p>
                <p>
                  6.3. If a government application filed on your behalf is <strong>rejected by the authority</strong> (e.g., name rejection by MCA, trademark objection by the Registry), this does not constitute a failure of service by BlackPapers. Government fees paid for rejected applications are non-refundable. However, we will assist you in re-filing at a discounted professional fee.
                </p>
              </section>

              {/* CLAUSE 7 */}
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">7. Service Credits & Re-Allocation</h2>
                <p>
                  7.1. In lieu of a monetary refund, BlackPapers may offer <strong>Service Credits</strong> of equivalent or higher value, which can be applied towards any other BlackPapers service within <strong>12 months</strong>.
                </p>
                <p>
                  7.2. Service Credits are non-transferable and cannot be exchanged for cash.
                </p>
                <p>
                  7.3. If you wish to switch from one service to another before work has begun, we will accommodate this as a <strong>Service Re-Allocation</strong> at no additional cost (provided the new service is of equal or lesser value). Any price difference for a higher-value service must be paid upfront.
                </p>
              </section>

              {/* CLAUSE 8 */}
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">8. Refund Processing</h2>
                <p>
                  8.1. Approved refunds will be processed to the <strong>original payment method</strong> (bank account, UPI, or card) via our payment gateway partner, Razorpay.
                </p>
                <p>
                  8.2. Refund processing timelines:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>UPI / Wallets:</strong> 3–5 business days</li>
                  <li><strong>Debit / Credit Cards:</strong> 5–7 business days</li>
                  <li><strong>Net Banking / NEFT:</strong> 7–10 business days</li>
                </ul>
                <p>
                  8.3. Refund timelines are dependent on the policies of the issuing bank or payment processor. BlackPapers is not responsible for delays caused by third-party financial institutions.
                </p>
              </section>

              {/* CLAUSE 9 */}
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">9. Delays Due to External Factors</h2>
                <p>
                  9.1. Delays in service delivery caused by the following factors do <strong>not</strong> constitute grounds for a refund:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Government processing times (MCA portal downtime, GSTN server issues, Trademark Registry backlogs).</li>
                  <li>Delay or failure by the client to provide required documents, signatures, or approvals.</li>
                  <li>Additional queries or objections raised by the government authority requiring supplementary documentation.</li>
                  <li>Force majeure events including natural disasters, pandemics, government orders, or systemic internet failures.</li>
                </ul>
                <p>
                  9.2. In cases of genuine government-side delays, we will keep you informed of the status and provide estimated timelines.
                </p>
              </section>

              {/* CLAUSE 10 */}
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">10. Subscription & Recurring Services</h2>
                <p>
                  10.1. For subscription-based services (e.g., annual compliance packages, virtual CFO retainers), cancellation must be requested at least <strong>15 days</strong> before the next billing cycle.
                </p>
                <p>
                  10.2. Cancellation after the billing date will not result in a refund for the current billing period, but the subscription will not renew for subsequent periods.
                </p>
                <p>
                  10.3. Any compliance filings or returns already initiated within the current billing period will be completed regardless of cancellation.
                </p>
              </section>

              {/* CLAUSE 11 */}
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">11. Dispute Resolution</h2>
                <p>
                  11.1. Any disputes regarding payments, refunds, or service delivery must first be raised with our customer support team at <strong>connect@blackpapers.in</strong>.
                </p>
                <p>
                  11.2. If unresolved within 7 working days, the complaint may be escalated to our <Link href="/grievance" className="text-primary underline font-semibold">Grievance Redressal Officer</Link>.
                </p>
                <p>
                  11.3. All disputes shall be governed by Indian law and subject to the exclusive jurisdiction of the courts in New Delhi, India.
                </p>
              </section>

            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
