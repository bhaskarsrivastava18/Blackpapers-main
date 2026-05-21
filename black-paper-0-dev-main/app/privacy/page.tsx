import { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Privacy Policy | BlackPapers",
  description: "Comprehensive Privacy Policy of BlackPapers (Tributaries Unicorn LLP) detailing data collection, processing, storage, and your rights under DPDP Act 2023.",
}

export default function PrivacyPage() {
  return (
    <main className="min-h-screen pt-20">
      <section className="py-16 bg-primary text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Privacy Policy</h1>
            <p className="text-xl opacity-90">How we collect, use, protect, and handle your personal data</p>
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
                <h2 className="text-2xl font-bold text-primary mb-4">1. Introduction & Scope</h2>
                <p>
                  1.1. This Privacy Policy (&quot;Policy&quot;) is published in compliance with Section 43A of the Information Technology Act, 2000, the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011, and the Digital Personal Data Protection Act, 2023 (&quot;DPDP Act&quot;).
                </p>
                <p>
                  1.2. This Policy applies to all users (&quot;You,&quot; &quot;Your,&quot; &quot;User&quot;) who access or use the website <strong>www.blackpapers.in</strong> (&quot;Platform&quot;), mobile applications, and all services offered by <strong>BlackPapers</strong>, a brand operated by <strong>Tributaries Unicorn LLP</strong> (LLP Identification Number: To be updated), having its registered office in Delhi, India (&quot;We,&quot; &quot;Us,&quot; &quot;Our,&quot; &quot;Company&quot;).
                </p>
                <p>
                  1.3. By accessing or using the Platform, you expressly consent to the collection, use, storage, disclosure, and processing of your information (including personal data) in accordance with this Policy. If you do not agree with any provision herein, you must immediately cease use of the Platform.
                </p>
                <p>
                  1.4. This Policy must be read in conjunction with our <Link href="/terms" className="text-primary underline font-semibold">Terms of Use</Link> and <Link href="/refunds" className="text-primary underline font-semibold">Refund Policy</Link>.
                </p>
              </section>

              {/* CLAUSE 2 */}
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">2. Definitions</h2>
                <p>For the purposes of this Policy:</p>
                <ul className="list-disc pl-6 space-y-3">
                  <li><strong>&quot;Personal Data&quot;</strong> means any data about an individual who is identifiable by or in relation to such data, as defined under Section 2(t) of the DPDP Act, 2023.</li>
                  <li><strong>&quot;Sensitive Personal Data or Information&quot; (SPDI)</strong> includes financial information (bank account details, credit/debit card data), passwords, biometric data, health data, sexual orientation, and any data as specified under Rule 3 of the IT (SPDI) Rules, 2011.</li>
                  <li><strong>&quot;Data Fiduciary&quot;</strong> means BlackPapers / Tributaries Unicorn LLP, which determines the purpose and means of processing personal data.</li>
                  <li><strong>&quot;Data Principal&quot;</strong> means the individual (You) to whom the personal data relates.</li>
                  <li><strong>&quot;Data Processor&quot;</strong> means any person or entity that processes personal data on behalf of the Data Fiduciary, including third-party service providers.</li>
                  <li><strong>&quot;Processing&quot;</strong> includes collection, recording, organisation, structuring, storage, adaptation, retrieval, consultation, use, disclosure, dissemination, restriction, erasure, or destruction of data.</li>
                  <li><strong>&quot;Cookies&quot;</strong> means small text files placed on your device by the Platform to store browsing preferences and session data.</li>
                </ul>
              </section>

              {/* CLAUSE 3 */}
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">3. Information We Collect</h2>
                
                <h3 className="text-xl font-semibold text-primary/80 mt-6 mb-3">3.1. Information You Provide Directly</h3>
                <p>When you register, place an order, or interact with our team, we collect:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Identity Data:</strong> Full legal name, date of birth, gender, father&apos;s/spouse&apos;s name, nationality, photographs, and signatures.</li>
                  <li><strong>Contact Data:</strong> Email address, phone number(s), residential address, and registered office address.</li>
                  <li><strong>Government Identifiers:</strong> PAN (Permanent Account Number), Aadhaar Number (where legally mandated for government filings), DIN (Director Identification Number), DPIN, GSTIN, TAN, CIN, and LLPIN.</li>
                  <li><strong>Financial Data:</strong> Bank account details, cancelled cheque images, income tax returns, balance sheets, profit &amp; loss accounts, and other financial statements required for statutory compliance.</li>
                  <li><strong>Business Data:</strong> Memorandum of Association (MOA), Articles of Association (AOA), partnership deeds, board resolutions, share certificates, cap tables, and other corporate documents.</li>
                  <li><strong>Communication Data:</strong> Emails, chat transcripts, call recordings (with prior notice), feedback, and any other correspondence exchanged between You and BlackPapers.</li>
                </ul>

                <h3 className="text-xl font-semibold text-primary/80 mt-6 mb-3">3.2. Information Collected Automatically</h3>
                <p>When you browse our Platform, we automatically collect:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Device Information:</strong> Device type, operating system, unique device identifiers, and mobile network information.</li>
                  <li><strong>Log Data:</strong> IP address, browser type and version, time zone setting, browser plug-in types and versions, access dates and times, and referring URLs.</li>
                  <li><strong>Usage Data:</strong> Pages visited, time spent on pages, click-through rates, search queries, and navigation paths.</li>
                  <li><strong>Location Data:</strong> Approximate geographic location derived from IP address.</li>
                </ul>

                <h3 className="text-xl font-semibold text-primary/80 mt-6 mb-3">3.3. Information from Third Parties</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Payment Processors:</strong> Transaction status and payment confirmations from Razorpay or other gateway partners.</li>
                  <li><strong>Government Portals:</strong> Data fetched from MCA, GSTN, Income Tax e-Filing portals, and DPIIT Startup India portal on your behalf with your consent.</li>
                  <li><strong>Professional Partners:</strong> Reports, certificates, and filings prepared by our network of Chartered Accountants, Company Secretaries, and Advocates.</li>
                </ul>
              </section>

              {/* CLAUSE 4 */}
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">4. Purpose of Data Collection</h2>
                <p>We process your personal data strictly for the following lawful purposes:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>4.1. Service Delivery:</strong> To execute the compliance, registration, taxation, and legal services you have engaged us for, including filing documents with MCA, Income Tax Department, GST Network, Trademark Registry, and other statutory authorities.</li>
                  <li><strong>4.2. Account Management:</strong> To create and manage your user account, verify your identity, and enable secure login.</li>
                  <li><strong>4.3. Payment Processing:</strong> To process payments, issue invoices, manage subscriptions, and handle refunds through our payment gateway partners.</li>
                  <li><strong>4.4. Communication:</strong> To send transactional updates (order confirmations, filing status, compliance deadlines), respond to inquiries, and provide customer support.</li>
                  <li><strong>4.5. Marketing (with Consent):</strong> To send promotional materials, newsletters, blog updates, and service offers. You may opt out at any time by clicking &quot;Unsubscribe&quot; in any email or emailing us at connect@blackpapers.in.</li>
                  <li><strong>4.6. Legal Compliance:</strong> To comply with applicable laws, regulations, legal proceedings, or enforceable governmental requests, including KYC/AML obligations.</li>
                  <li><strong>4.7. Analytics &amp; Improvement:</strong> To analyse usage patterns, improve Platform functionality, personalise user experience, and develop new features.</li>
                  <li><strong>4.8. Dispute Resolution:</strong> To resolve disputes, enforce our agreements, and protect the rights and safety of BlackPapers and its users.</li>
                </ul>
              </section>

              {/* CLAUSE 5 */}
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">5. Lawful Basis for Processing</h2>
                <p>Under the DPDP Act, 2023, we process your data based on the following grounds:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>5.1. Consent:</strong> Where you have provided explicit consent for the processing of your personal data (e.g., marketing emails, cookie preferences).</li>
                  <li><strong>5.2. Contractual Necessity:</strong> Where processing is necessary for the performance of a contract to which you are a party (e.g., service agreements).</li>
                  <li><strong>5.3. Legal Obligation:</strong> Where processing is necessary for compliance with a legal obligation (e.g., filing returns, maintaining records under the Companies Act, 2013).</li>
                  <li><strong>5.4. Legitimate Uses:</strong> As specified under Section 7 of the DPDP Act, including processing necessary for the State, compliance with judgments, and medical emergencies.</li>
                </ul>
              </section>

              {/* CLAUSE 6 */}
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">6. Cookies & Tracking Technologies</h2>
                <p>
                  6.1. Our Platform uses cookies and similar tracking technologies (web beacons, pixels, local storage) to enhance your browsing experience.
                </p>
                <p>6.2. <strong>Types of Cookies Used:</strong></p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Strictly Necessary Cookies:</strong> Essential for the Platform to function (session management, authentication). These cannot be disabled.</li>
                  <li><strong>Analytics Cookies:</strong> Collect anonymous data about how visitors use the Platform (powered by Vercel Analytics). Helps us understand traffic patterns.</li>
                  <li><strong>Functional Cookies:</strong> Remember your preferences (language, region, theme).</li>
                  <li><strong>Marketing Cookies:</strong> Track your activity across websites to deliver targeted advertisements. These are only enabled with your explicit consent.</li>
                </ul>
                <p>
                  6.3. You can manage cookie preferences through your browser settings. Disabling certain cookies may affect Platform functionality.
                </p>
              </section>

              {/* CLAUSE 7 */}
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">7. Data Sharing & Third-Party Disclosure</h2>
                <p>
                  7.1. <strong>We do not sell, rent, or trade your personal data</strong> to any third party for their independent marketing purposes.
                </p>
                <p>7.2. We may share your data with the following categories of recipients, strictly on a need-to-know basis:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Professional Service Providers:</strong> Chartered Accountants (CAs), Company Secretaries (CS), Advocates, Tax Consultants, and Registered Valuers who execute services on your behalf.</li>
                  <li><strong>Payment Processors:</strong> Razorpay, banks, and financial institutions for processing payments. We do not store your credit/debit card numbers on our servers.</li>
                  <li><strong>Government Authorities:</strong> MCA, Income Tax Department, GST Network, DPIIT, RBI, SEBI, Trademark Registry, and any other regulatory body where filing is required as part of our service.</li>
                  <li><strong>Technology Partners:</strong> Cloud hosting providers, email service providers, and analytics platforms that process data on our behalf under strict data processing agreements.</li>
                  <li><strong>Legal Requirements:</strong> When required by law, court order, subpoena, or government investigation.</li>
                </ul>
                <p>
                  7.3. All third-party processors are contractually bound to maintain the confidentiality and security of your data and are prohibited from using it for any purpose other than the service for which they are engaged.
                </p>
              </section>

              {/* CLAUSE 8 */}
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">8. Data Retention</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>8.1.</strong> We retain your personal data only for as long as necessary to fulfill the purposes for which it was collected, or as required by applicable law.</li>
                  <li><strong>8.2.</strong> Financial records and compliance documents are retained for a minimum period of <strong>8 (eight) years</strong> from the date of the relevant transaction, in accordance with the Income Tax Act, 1961 (Section 44AA) and the Companies Act, 2013.</li>
                  <li><strong>8.3.</strong> Communication records (emails, chat logs) are retained for <strong>3 (three) years</strong> from the date of the last interaction.</li>
                  <li><strong>8.4.</strong> Upon expiry of the retention period, or upon a valid erasure request (where no legal obligation overrides), data is securely deleted or anonymised.</li>
                </ul>
              </section>

              {/* CLAUSE 9 */}
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">9. Data Security Measures</h2>
                <p>We implement comprehensive technical and organizational measures to protect your data:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>9.1. Encryption:</strong> All data transmitted between your browser and our servers is encrypted using TLS 1.2/1.3 (HTTPS). Sensitive documents at rest are encrypted using AES-256 encryption.</li>
                  <li><strong>9.2. Access Controls:</strong> Role-based access control (RBAC) ensures that only authorised personnel can access your data, strictly on a need-to-know basis.</li>
                  <li><strong>9.3. Authentication:</strong> Multi-factor authentication is available for user accounts. Passwords are stored using industry-standard bcrypt hashing algorithms and are never stored in plaintext.</li>
                  <li><strong>9.4. Infrastructure:</strong> Our Platform is hosted on enterprise-grade cloud infrastructure with firewalls, intrusion detection systems, and regular security patches.</li>
                  <li><strong>9.5. Incident Response:</strong> We maintain a data breach response plan. In the event of a breach, affected users and the Data Protection Board of India will be notified within 72 hours, as required under the DPDP Act.</li>
                  <li><strong>9.6. Employee Training:</strong> All employees and contractors with access to personal data undergo regular training on data privacy and security best practices.</li>
                </ul>
              </section>

              {/* CLAUSE 10 */}
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">10. Your Rights as a Data Principal</h2>
                <p>Under the DPDP Act, 2023, you have the following rights:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>10.1. Right to Access:</strong> You have the right to obtain a summary of your personal data being processed and the processing activities undertaken.</li>
                  <li><strong>10.2. Right to Correction:</strong> You have the right to request correction of inaccurate or misleading personal data, and completion of incomplete data.</li>
                  <li><strong>10.3. Right to Erasure:</strong> You have the right to request erasure of your personal data where it is no longer necessary for the purpose for which it was collected, subject to legal retention requirements.</li>
                  <li><strong>10.4. Right to Withdraw Consent:</strong> Where processing is based on your consent, you may withdraw consent at any time. Withdrawal of consent shall not affect the lawfulness of processing carried out prior to such withdrawal.</li>
                  <li><strong>10.5. Right to Grievance Redressal:</strong> You have the right to file a complaint with our Grievance Officer (details in Clause 13) and, if unresolved, with the Data Protection Board of India.</li>
                  <li><strong>10.6. Right to Nominate:</strong> You have the right to nominate another individual to exercise your rights in case of your death or incapacity, as provided under Section 14 of the DPDP Act.</li>
                </ul>
                <p className="mt-4">
                  To exercise any of these rights, please email us at <strong>connect@blackpapers.in</strong> with the subject line &quot;Data Principal Rights Request.&quot; We will respond within <strong>30 days</strong>.
                </p>
              </section>

              {/* CLAUSE 11 */}
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">11. Cross-Border Data Transfers</h2>
                <p>
                  11.1. Your personal data is primarily stored and processed within the territory of India.
                </p>
                <p>
                  11.2. In limited circumstances, data may be transferred to servers located outside India (e.g., cloud hosting providers with global infrastructure). Such transfers are only made to countries or entities that the Central Government has not restricted under Section 16(1) of the DPDP Act, 2023.
                </p>
                <p>
                  11.3. We ensure that any cross-border transfer is subject to appropriate contractual safeguards, including Standard Contractual Clauses (SCCs) or equivalent data protection agreements.
                </p>
              </section>

              {/* CLAUSE 12 */}
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">12. Children&apos;s Privacy</h2>
                <p>
                  12.1. Our Platform and services are not directed at individuals below the age of <strong>18 years</strong>. We do not knowingly collect personal data from minors.
                </p>
                <p>
                  12.2. If we become aware that we have inadvertently collected personal data from a child without verifiable parental consent, we will take immediate steps to delete such data.
                </p>
                <p>
                  12.3. In accordance with Section 9 of the DPDP Act, processing of a child&apos;s personal data shall only be done with verifiable consent from the parent or lawful guardian.
                </p>
              </section>

              {/* CLAUSE 13 */}
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">13. Grievance Officer</h2>
                <p>In accordance with the IT Act, 2000 and DPDP Act, 2023, the details of our Grievance Officer are:</p>
                <div className="bg-muted p-6 rounded-xl border border-border mt-4">
                  <p><strong>Name:</strong> Mr. Vishvendra Singh</p>
                  <p><strong>Designation:</strong> Compliance Lead &amp; Grievance Officer</p>
                  <p><strong>Email:</strong> connect@blackpapers.in</p>
                  <p><strong>Phone:</strong> +91 82998 24396</p>
                  <p><strong>Address:</strong> BlackPapers (A Unit of Tributaries Unicorn LLP), Delhi, India</p>
                  <p className="mt-2 text-sm text-muted-foreground">Response time: Within 48 hours of receipt of complaint. Resolution within 30 days.</p>
                </div>
              </section>

              {/* CLAUSE 14 */}
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">14. Changes to This Policy</h2>
                <p>
                  14.1. We reserve the right to update or modify this Privacy Policy at any time. Any changes will be posted on this page with an updated &quot;Last Revised&quot; date.
                </p>
                <p>
                  14.2. Material changes (such as changes in the types of data collected or new third-party sharing) will be communicated to registered users via email at least <strong>15 days</strong> prior to the change taking effect.
                </p>
                <p>
                  14.3. Continued use of the Platform after any modifications constitutes your acceptance of the revised Policy.
                </p>
              </section>

              {/* CLAUSE 15 */}
              <section>
                <h2 className="text-2xl font-bold text-primary mb-4">15. Governing Law & Jurisdiction</h2>
                <p>
                  This Privacy Policy shall be governed by and construed in accordance with the laws of India. Any disputes arising out of or in connection with this Policy shall be subject to the exclusive jurisdiction of the courts in <strong>New Delhi, India</strong>.
                </p>
              </section>

            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
