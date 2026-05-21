import { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Terms of Use | BlackPapers",
  description: "Comprehensive Terms and Conditions governing use of BlackPapers hybrid legal-tech marketplace and professional compliance services.",
}

export default function TermsPage() {
  return (
    <main className="min-h-screen pt-20">
      <section className="py-16 bg-primary text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Terms of Use</h1>
            <p className="text-xl opacity-90">Legal terms governing your use of BlackPapers platform and services</p>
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
                <h2 className="text-2xl font-bold text-primary mb-4">1. Acceptance of Terms</h2>
                <p>
                  1.1. These Terms of Use (&quot;Terms&quot;) constitute a legally binding agreement between you (&quot;User,&quot; &quot;You,&quot; &quot;Your&quot;) and <strong>Tributaries Unicorn LLP</strong>, operating under the brand name <strong>BlackPapers</strong> (&quot;Company,&quot; &quot;We,&quot; &quot;Us,&quot; &quot;Our&quot;), governing your access to and use of <strong>www.blackpapers.in</strong> (&quot;Platform&quot;) and all related services.
                </p>
                <p>
                  1.2. By accessing, browsing, or using the Platform, you confirm that you have read, understood, and agree to be bound by these Terms, our <Link href="/privacy" className="text-primary underline font-semibold">Privacy Policy</Link>, <Link href="/refunds" className="text-primary underline font-semibold">Refund Policy</Link>, and <Link href="/grievance" className="text-primary underline font-semibold">Grievance Redressal Policy</Link>.
                </p>
                <p>
                  1.3. If you do not agree to any provision of these Terms, you must immediately discontinue use of the Platform.
                </p>
                <p>
                  1.4. We reserve the right to amend these Terms at any time. Updated Terms will be posted on this page with a revised &quot;Last Revised&quot; date. Your continued use after such changes constitutes acceptance.
                </p>
              </section>

              {/* CLAUSE 2 */}
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">2. Eligibility</h2>
                <p>
                  2.1. You must be at least <strong>18 years of age</strong> and legally competent to enter into a binding contract under the Indian Contract Act, 1872, to use the Platform.
                </p>
                <p>
                  2.2. If you are using the Platform on behalf of a business entity, you represent and warrant that you have the authority to bind such entity to these Terms.
                </p>
                <p>
                  2.3. We reserve the right to refuse service, terminate accounts, or cancel orders at our sole discretion if we believe you are in violation of these Terms or applicable law.
                </p>
              </section>

              {/* CLAUSE 3 */}
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">3. Description of Services</h2>
                <p>
                  3.1. BlackPapers operates as a <strong>hybrid legal-tech marketplace</strong> that connects businesses, startups, and MSMEs with qualified professionals for compliance, taxation, legal, accounting, and financial services.
                </p>
                <p>
                  3.2. Our services include, but are not limited to:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Company Registration:</strong> Private Limited, LLP, OPC, Section 8, Partnership Firm, and Sole Proprietorship registrations.</li>
                  <li><strong>Annual Compliances:</strong> ROC filings (MGT-7, AOC-4), Board Minutes, Annual Returns, and Statutory Audits.</li>
                  <li><strong>Taxation Services:</strong> Income Tax Return (ITR) filing, GST registration &amp; returns, TDS compliance, and Tax Audit.</li>
                  <li><strong>Intellectual Property:</strong> Trademark registration, copyright filing, patent applications, and design registration.</li>
                  <li><strong>Licensing:</strong> FSSAI, IEC, Drug License, NBFC, Payment Aggregator, RERA, and other sectoral licenses.</li>
                  <li><strong>Legal Advisory:</strong> Founders&apos; agreements, SHA/SSA drafting, ESOP structuring, and due diligence preparation.</li>
                  <li><strong>Fundraising Support:</strong> Cap table management, valuation reports, CCPS issuance, and investor documentation.</li>
                </ul>
                <p>
                  3.3. BlackPapers acts as a <strong>facilitator and intermediary</strong>. The actual professional work (e.g., signing audit reports, certifying documents) may be performed by licensed professionals including Chartered Accountants, Company Secretaries, and Advocates who are independently regulated by their respective professional bodies (ICAI, ICSI, BCI).
                </p>
              </section>

              {/* CLAUSE 4 */}
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">4. User Account & Registration</h2>
                <p>
                  4.1. To access certain services, you must create an account by providing accurate, complete, and current information.
                </p>
                <p>
                  4.2. You are solely responsible for maintaining the confidentiality of your account credentials (username, password, OTP). Any activity conducted through your account will be deemed to have been authorised by you.
                </p>
                <p>
                  4.3. You must immediately notify us at <strong>connect@blackpapers.in</strong> of any unauthorised access to or use of your account.
                </p>
                <p>
                  4.4. BlackPapers shall not be liable for any loss or damage arising from your failure to safeguard your account credentials.
                </p>
              </section>

              {/* CLAUSE 5 */}
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">5. User Obligations & Responsibilities</h2>
                <p>
                  5.1. You agree to provide <strong>true, accurate, and complete</strong> information and documents as required for the services. Any penalties, fines, prosecution, or legal consequences arising from submission of false, forged, or misleading documents shall be your sole responsibility.
                </p>
                <p>
                  5.2. You must cooperate in a timely manner by providing requested documents, signatures, authorisations, and approvals. Failure to do so may result in delays or cancellation of services as per our <Link href="/refunds" className="text-primary underline font-semibold">Refund Policy</Link>.
                </p>
                <p>
                  5.3. You shall not use the Platform for any purpose that is unlawful, fraudulent, or prohibited by these Terms.
                </p>
                <p>5.4. You agree NOT to:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Attempt to gain unauthorised access to any part of the Platform or its infrastructure.</li>
                  <li>Interfere with or disrupt the Platform&apos;s servers, networks, or security features.</li>
                  <li>Use automated bots, scrapers, or crawlers to extract data from the Platform.</li>
                  <li>Reverse-engineer, decompile, or disassemble any software or code on the Platform.</li>
                  <li>Upload viruses, malware, or any other malicious code.</li>
                  <li>Impersonate another person or misrepresent your affiliation with any entity.</li>
                  <li>Use the Platform to engage in money laundering, tax evasion, or any financial crime.</li>
                </ul>
              </section>

              {/* CLAUSE 6 */}
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">6. Payment Terms</h2>
                <p>
                  6.1. All prices listed on the Platform are in <strong>Indian Rupees (INR)</strong> and are exclusive of applicable Goods &amp; Services Tax (GST) unless explicitly stated otherwise.
                </p>
                <p>
                  6.2. Payment must be made in full at the time of placing the order, unless a specific instalment plan has been agreed upon in writing.
                </p>
                <p>
                  6.3. Payments are processed securely through our payment gateway partner, <strong>Razorpay</strong>. We accept UPI, Net Banking, Debit Cards, Credit Cards, and Wallets.
                </p>
                <p>
                  6.4. BlackPapers does not store your credit/debit card details. All payment data is handled by Razorpay in compliance with PCI-DSS standards.
                </p>
                <p>
                  6.5. In case of payment failure, your order will not be confirmed. You may retry payment or contact our support team for assistance.
                </p>
                <p>
                  6.6. BlackPapers reserves the right to revise pricing at any time. Price changes will not affect orders already confirmed and paid for.
                </p>
              </section>

              {/* CLAUSE 7 */}
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">7. Professional Disclaimer</h2>
                <p>
                  7.1. <strong>No Attorney-Client Relationship:</strong> The information provided on this Platform (including blog articles, guides, calculators, and FAQ content) is for general informational and educational purposes only. It does not constitute legal, financial, or tax advice, and does not create a professional-client relationship.
                </p>
                <p>
                  7.2. <strong>Formal Engagement:</strong> A formal professional-client relationship is established only upon: (a) Execution of a service agreement or placement of a confirmed order; (b) Payment of the required professional fees; and (c) Assignment of the matter to a qualified professional.
                </p>
                <p>
                  7.3. <strong>No Guarantee of Outcome:</strong> While we employ our best efforts to ensure successful filing and registration, we do not guarantee approval by any government authority. Government decisions are at the sole discretion of the respective authority and are beyond our control.
                </p>
                <p>
                  7.4. <strong>Regulatory Changes:</strong> Laws, regulations, and government procedures change frequently. BlackPapers shall not be held liable for any adverse outcome resulting from regulatory changes that occur after the commencement of a service.
                </p>
              </section>

              {/* CLAUSE 8 */}
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">8. Intellectual Property Rights</h2>
                <p>
                  8.1. All content on the Platform — including text, graphics, logos, icons, images, audio clips, digital downloads, data compilations, software, and the compilation thereof — is the property of <strong>Tributaries Unicorn LLP</strong> and is protected by Indian and international copyright, trademark, and intellectual property laws.
                </p>
                <p>
                  8.2. The &quot;BlackPapers&quot; name, logo, taglines, and all related marks are trademarks of Tributaries Unicorn LLP. Unauthorised use is strictly prohibited and may result in legal action.
                </p>
                <p>
                  8.3. You are granted a limited, non-exclusive, non-transferable, revocable license to access and use the Platform for personal, non-commercial purposes only.
                </p>
                <p>
                  8.4. You may not reproduce, distribute, modify, create derivative works from, publicly display, or commercially exploit any content from the Platform without prior written consent.
                </p>
                <p>
                  8.5. Blog articles and educational content may be shared on social media with proper attribution and a backlink to the original page. Bulk reproduction or republication is prohibited.
                </p>
              </section>

              {/* CLAUSE 9 */}
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">9. Confidentiality</h2>
                <p>
                  9.1. BlackPapers acknowledges that in the course of providing services, we will have access to your confidential business and financial information (&quot;Confidential Information&quot;).
                </p>
                <p>
                  9.2. We undertake to maintain strict confidentiality of all Confidential Information and shall not disclose it to any third party except: (a) To our authorised professional partners for service execution; (b) To government authorities as required for statutory filings; (c) As required by law, court order, or regulatory directive.
                </p>
                <p>
                  9.3. This confidentiality obligation shall survive the termination of the service engagement for a period of <strong>5 (five) years</strong>.
                </p>
              </section>

              {/* CLAUSE 10 */}
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">10. Limitation of Liability</h2>
                <p>
                  10.1. <strong>To the maximum extent permitted by applicable law</strong>, BlackPapers and its directors, partners, employees, agents, and professional partners shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to loss of profits, loss of data, loss of business opportunity, or loss of goodwill.
                </p>
                <p>
                  10.2. Our total aggregate liability for any claim arising out of or relating to these Terms or the services shall not exceed the <strong>total professional fees actually paid by you</strong> for the specific service giving rise to the claim.
                </p>
                <p>
                  10.3. BlackPapers shall not be liable for: (a) Delays caused by government portal downtime or processing backlogs; (b) Rejection of applications by any government authority; (c) Losses arising from inaccurate information provided by the User; (d) Third-party acts, including banking or payment processing failures.
                </p>
                <p>
                  10.4. Nothing in these Terms shall exclude or limit liability for fraud, wilful misconduct, or any liability that cannot be excluded under applicable law.
                </p>
              </section>

              {/* CLAUSE 11 */}
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">11. Indemnification</h2>
                <p>
                  11.1. You agree to indemnify, defend, and hold harmless BlackPapers, its partners, directors, employees, and agents from and against any and all claims, liabilities, damages, losses, costs, and expenses (including reasonable legal fees) arising from:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Your violation of these Terms or any applicable law.</li>
                  <li>Your submission of false, fraudulent, or misleading documents or information.</li>
                  <li>Any third-party claim arising from your use of the services.</li>
                  <li>Your infringement of any intellectual property or other rights of any person or entity.</li>
                </ul>
              </section>

              {/* CLAUSE 12 */}
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">12. Third-Party Links & Services</h2>
                <p>
                  12.1. The Platform may contain links to third-party websites, portals, or services (e.g., MCA portal, GSTN, Income Tax e-Filing) that are not operated or controlled by BlackPapers.
                </p>
                <p>
                  12.2. We do not endorse, guarantee, or assume responsibility for the content, privacy practices, or functionality of any third-party websites.
                </p>
                <p>
                  12.3. Your interactions with third-party websites are governed by their respective terms and policies. We encourage you to review them before engaging.
                </p>
              </section>

              {/* CLAUSE 13 */}
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">13. Force Majeure</h2>
                <p>
                  13.1. BlackPapers shall not be liable for any failure or delay in performing its obligations under these Terms if such failure or delay results from circumstances beyond our reasonable control, including but not limited to:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Natural disasters (floods, earthquakes, epidemics, pandemics).</li>
                  <li>Acts of government (new regulations, lockdowns, embargoes, sanctions).</li>
                  <li>War, terrorism, civil unrest, or strikes.</li>
                  <li>Failure of telecommunications, internet, or power infrastructure.</li>
                  <li>Cyberattacks, hacking, or systemic software failures.</li>
                  <li>Government portal outages or prolonged downtime (MCA, GSTN, IT portals).</li>
                </ul>
              </section>

              {/* CLAUSE 14 */}
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">14. Termination</h2>
                <p>
                  14.1. BlackPapers may terminate or suspend your account and access to the Platform immediately, without prior notice, if: (a) You breach any provision of these Terms; (b) We are required to do so by law; (c) We decide to discontinue the Platform or any service.
                </p>
                <p>
                  14.2. Upon termination: (a) Your right to access the Platform ceases immediately; (b) We may delete your account data after the expiry of the retention period specified in our Privacy Policy; (c) Clauses that by their nature should survive termination (including Confidentiality, Limitation of Liability, Indemnification, and Governing Law) shall continue to apply.
                </p>
              </section>

              {/* CLAUSE 15 */}
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">15. Dispute Resolution & Arbitration</h2>
                <p>
                  15.1. In the event of any dispute arising out of or in connection with these Terms, both parties shall first attempt to resolve the matter amicably through <strong>good-faith negotiation</strong> for a period of 30 days.
                </p>
                <p>
                  15.2. If the dispute is not resolved through negotiation, it shall be referred to <strong>binding arbitration</strong> under the Arbitration and Conciliation Act, 1996, as amended.
                </p>
                <p>
                  15.3. The arbitration shall be conducted by a <strong>sole arbitrator</strong> mutually appointed by the parties. The seat of arbitration shall be <strong>New Delhi, India</strong>. The language of arbitration shall be English.
                </p>
                <p>
                  15.4. The arbitrator&apos;s decision shall be final and binding on both parties. Each party shall bear its own costs of arbitration unless the arbitrator directs otherwise.
                </p>
              </section>

              {/* CLAUSE 16 */}
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">16. Severability</h2>
                <p>
                  If any provision of these Terms is found to be invalid, illegal, or unenforceable by a court of competent jurisdiction, such invalidity shall not affect the remaining provisions, which shall continue in full force and effect.
                </p>
              </section>

              {/* CLAUSE 17 */}
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">17. Waiver</h2>
                <p>
                  No failure or delay by BlackPapers in exercising any right or remedy under these Terms shall constitute a waiver of such right or remedy. A waiver of any right on one occasion shall not be construed as a waiver of that right on any subsequent occasion.
                </p>
              </section>

              {/* CLAUSE 18 */}
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">18. Entire Agreement</h2>
                <p>
                  These Terms, together with the Privacy Policy, Refund Policy, and Grievance Redressal Policy, constitute the entire agreement between you and BlackPapers with respect to the use of the Platform and supersede all prior or contemporaneous agreements, communications, and proposals, whether oral or written.
                </p>
              </section>

              {/* CLAUSE 19 */}
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">19. Governing Law & Jurisdiction</h2>
                <p>
                  These Terms shall be governed by and construed in accordance with the laws of India. Subject to Clause 15 (Arbitration), any disputes shall be subject to the exclusive jurisdiction of the courts in <strong>New Delhi, India</strong>.
                </p>
              </section>

              {/* CLAUSE 20 */}
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">20. Contact Information</h2>
                <p>For any questions or concerns regarding these Terms, please contact us:</p>
                <div className="bg-muted p-6 rounded-xl border border-border mt-4">
                  <p><strong>BlackPapers</strong> (A Unit of Tributaries Unicorn LLP)</p>
                  <p><strong>Email:</strong> connect@blackpapers.in</p>
                  <p><strong>Phone:</strong> +91 82998 24396</p>
                  <p><strong>Address:</strong> Delhi, India</p>
                </div>
              </section>

            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
