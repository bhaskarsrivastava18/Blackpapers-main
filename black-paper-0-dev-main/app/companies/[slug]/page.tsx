// "use client";

// import { Card } from "@/components/ui/card";
// import {
//   ChevronDown,
//   ChevronUp,
//   Building2,
//   FileText,
//   Users,
//   Shield,
//   Info,
// } from "lucide-react";
// import { useParams } from "next/navigation";
// import { useEffect, useState } from "react";

// export default function BlackpapersFAQ() {
//    const { slug } = useParams(); //  get slug from URL
//   const [companyData, setCompanyData] = useState<any>(null);
//   const [loading, setLoading] = useState(true);
//   const [openIndex, setOpenIndex] = useState(0);

//   const toggleFAQ = (index: any) => {
//     setOpenIndex(openIndex === index ? -1 : index);
//   };

//   useEffect(() => {
//     if (!slug) return;

//     const fetchCompany = async () => {
//       try {
//         const res = await fetch(
//           `http://localhost:2201/api/company-directories?filters[slug][$eq]=${slug}`
//         );
//         const data = await res.json();

//         setCompanyData(data?.[0]); // API returns array
//       } catch (error) {
//         console.error("API Error:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchCompany();
//   }, [slug]);

//     if (loading) {
//     return <p className="text-center pt-20">Loading company details...</p>;
//   }

//   if (!companyData) {
//     return <p className="text-center pt-20">No company found</p>;
//   }

//   const info = companyData.data;

//   const faqs = [
//     {
//       question:
//         "What is the registered address of Blackpapers Sarthies Private Limited",
//       answer: ", Delhi, New Delhi, 110092",
//     },
//     {
//       question: "When was Blackpapers Sarthies Private Limited incorporated?",
//       answer: "19/10/2023",
//     },
//     {
//       question:
//         "What is the Corporate Identification Number (CIN) of Blackpapers Sarthies Private Limited?",
//       answer: "U70200DL2023PTC421680",
//     },
//     {
//       question: "What is the financial structure of the company?",
//       answer:
//         "Authorized Capital: ₹100000, Paid up Capital: ₹100000, Subscribed Capital: ₹100000",
//     },
//   ];

//   const directors = [
//     {
//       sno: 1,
//       din: "10364443",
//       name: "Saurabh Rai",
//       designation: "Director",
//       date: "19-Oct-2023",
//     },
//     {
//       sno: 2,
//       din: "10490707",
//       name: "Rituraj Shukla",
//       designation: "Director",
//       date: "19-Oct-2023",
//     },
//     {
//       sno: 3,
//       din: "10364442",
//       name: "Vishvendra Tripathi",
//       designation: "Director",
//       date: "19-Oct-2023",
//     },
//     {
//       sno: 4,
//       din: "10364444",
//       name: "Sahil Bansal",
//       designation: "Director",
//       date: "19-Oct-2023",
//     },
//   ];

//   const companyInfo = [
//     { label: "CIN", value: "U70200DL2023PTC421680", icon: FileText },
//     {
//       label: "Company Name",
//       value: "Blackpapers Sarthies Private Limited",
//       icon: Building2,
//     },
//     { label: "Date of Incorporation", value: "19/10/2023", icon: FileText },
//     { label: "Activity Code", value: "70", icon: Info },
//     {
//       label: "Activity Description",
//       value: "ACTIVITIESOFHEADOFFICES;MANAGEMENTCONSULTANCYACTIVITIES",
//       icon: Info,
//     },
//     { label: "Authorized Capital", value: "100000", icon: FileText },
//     { label: "Paid up Capital", value: "100000", icon: FileText },
//     { label: "Subscribed Capital", value: "100000", icon: FileText },
//     { label: "City", value: "New Delhi", icon: Building2 },
//     { label: "State", value: "Delhi", icon: Building2 },
//     { label: "Postal Code", value: "110092", icon: Building2 },
//     { label: "Age of Company", value: "2 years, 1 months, 6 days", icon: Info },
//   ];

//   return (
//     <main className="min-h-screen bg-gradient-to-b from-background to-muted/20 pt-20">
//       {/* Hero Section */}
//       <section className="pt-20 pb-16 bg-primary text-primary-foreground overflow-hidden">
//         {/* <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzBoLTEydjEyaDEyVjMwem0wIDI0aC0xMnYxMmgxMlY1NHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-20"></div> */}
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
//           <div className="flex items-center justify-center gap-4 mb-6">
//             <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-lg">
//               <Building2 className="w-8 h-8 text-white" />
//             </div>
//           </div>
//           <h1 className="text-3xl md:text-5xl font-bold text-center mb-4 leading-tight">
//             Company <span className="text-gradient">Information</span>
//           </h1>
//           <p className="text-center text-xl text-white/90 max-w-3xl mx-auto">
//             Blackpapers Sarthies Private Limited
//           </p>
//         </div>
//       </section>

//       {/* Company Information Section */}
//       <section className="py-20 bg-background relative">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex items-center gap-3 mb-12">
//             <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg">
//               <Info className="w-6 h-6 text-white" />
//             </div>
//             <h2 className="text-3xl md:text-4xl font-bold text-foreground">
//               Company Details
//             </h2>
//           </div>

//           <Card className="card-shadow overflow-hidden border-0 bg-gradient-to-br from-card to-muted/30">
//             <div className="overflow-x-auto">
//               <table className="w-full">
//                 <tbody>
//                   {companyInfo.map((info, index) => {
//                     const Icon = info.icon;
//                     return (
//                       <tr
//                         key={index}
//                         className={`border-b border-border/50 hover:bg-muted/50 transition-colors ${
//                           index % 2 === 0 ? "bg-muted/20" : "bg-background/50"
//                         }`}
//                       >
//                         <td className="px-6 py-4 font-semibold text-foreground w-1/3">
//                           <div className="flex items-center gap-3">
//                             <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent/20 to-accent/10 flex items-center justify-center">
//                               <Icon className="w-4 h-4 text-accent" />
//                             </div>
//                             {info.label}
//                           </div>
//                         </td>
//                         <td className="px-6 py-4 text-muted-foreground">
//                           {info.value}
//                         </td>
//                       </tr>
//                     );
//                   })}
//                 </tbody>
//               </table>
//             </div>
//           </Card>
//         </div>
//       </section>

//       {/* Disclaimer Section */}
//       <section className="py-16 bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/20">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <Card className="card-shadow bg-white/80 dark:bg-card/80 backdrop-blur-sm border-l-4 border-amber-500 p-8">
//             <div className="flex items-start gap-4">
//               <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center flex-shrink-0 shadow-lg">
//                 <Shield className="w-6 h-6 text-white" />
//               </div>
//               <div>
//                 <h2 className="text-2xl font-bold mb-4 text-foreground">
//                   DISCLAIMER
//                 </h2>
//                 <p className="text-muted-foreground leading-relaxed text-lg">
//                   This information is sourced from publicly available records
//                   from the Ministry of Corporate Affairs (MCA). For the latest
//                   updates, please verify on the official MCA portal or consult
//                   authorized professionals for confirmation.
//                 </p>
//               </div>
//             </div>
//           </Card>
//         </div>
//       </section>

{
  /* Regulatory Filings Section */
}
//   <section className="py-20 bg-gradient-to-br from-red-50 via-pink-50 to-rose-50 dark:from-red-950/20 dark:via-pink-950/20 dark:to-rose-950/20">
//     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//       <div className="flex items-center gap-3 mb-8">
//         <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-500 to-rose-500 flex items-center justify-center shadow-lg">
//           <FileText className="w-6 h-6 text-white" />
//         </div>
//         <h2 className="text-3xl md:text-4xl font-bold text-foreground">
//           Regulatory Filings
//         </h2>
//       </div>

//       <Card className="card-shadow bg-white/80 dark:bg-card/80 backdrop-blur-sm p-8 border-t-4 border-red-500">
//         <p className="text-foreground leading-relaxed text-lg">
//           Established under the Companies Act, Blackpapers Sarthies Private
//           Limited is registered with the Delhi and currently holds an active
//           status according to the Ministry of Corporate Affairs (MCA)
//           records. The company was officially incorporated on{" "}
//           <span className="font-semibold text-accent">19-Oct-2023</span> and
//           is identified by its unique Corporate Identification Number (CIN){" "}
//           <span className="font-semibold text-accent">
//             U70200DL2023PTC421680
//           </span>
//           . Recognized as a non-government entity, Blackpapers Sarthies
//           Private Limited operates with a defined focus on
//           ACTIVITIESOFHEADOFFICES;MANAGEMENTCONSULTANCYACTIVITIES, aligning
//           its goals with the standards of India's evolving corporate
//           ecosystem. With an authorized share capital of{" "}
//           <span className="font-semibold text-accent">₹100000</span> and a
//           fully paid-up capital of the same amount, the company demonstrates
//           a sound and balanced financial foundation. Headquartered at Delhi,
//           New Delhi, 110092, Blackpapers Sarthies Private Limited is guided
//           by its registered directors and aims to establish a strong
//           presence in the 70 sector. Its operational model emphasizes
//           regulatory compliance, financial discipline, and a commitment to
//           sustainable growth.
//         </p>
//       </Card>
//     </div>
//   </section>

{
  /* Directors Section */
}
//   <section className="py-20 bg-gradient-to-b from-background to-muted/30">
//     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//       <div className="flex items-center gap-3 mb-6">
//         <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg">
//           <Users className="w-6 h-6 text-white" />
//         </div>
//         <div>
//           <h2 className="text-3xl md:text-4xl font-bold text-foreground">
//             Directors & Key Personnel
//           </h2>
//         </div>
//       </div>
//       <h3 className="text-xl font-semibold mb-8 text-muted-foreground ml-15">
//         Current Directors & Key Managerial Personnel of Blackpapers Sarthies
//         Private Limited
//       </h3>

//       <Card className="card-shadow overflow-hidden border-0 bg-gradient-to-br from-card to-muted/30">
//         <div className="overflow-x-auto">
//           <table className="w-full">
//             <thead>
//               <tr className="bg-gradient-to-r from-muted to-muted/50">
//                 <th className="px-6 py-4 text-left font-bold text-foreground border-b-2 border-accent">
//                   SNo.
//                 </th>
//                 <th className="px-6 py-4 text-left font-bold text-foreground border-b-2 border-accent">
//                   DIN
//                 </th>
//                 <th className="px-6 py-4 text-left font-bold text-foreground border-b-2 border-accent">
//                   Director Name
//                 </th>
//                 <th className="px-6 py-4 text-left font-bold text-foreground border-b-2 border-accent">
//                   Designation
//                 </th>
//                 <th className="px-6 py-4 text-left font-bold text-foreground border-b-2 border-accent">
//                   Appointment Date
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {directors.map((director, index) => (
//                 <tr
//                   key={index}
//                   className={`border-b border-border/50 hover:bg-accent/5 transition-colors ${
//                     index % 2 === 0 ? "bg-background/50" : "bg-muted/20"
//                   }`}
//                 >
//                   <td className="px-6 py-4 text-foreground font-semibold">
//                     {director.sno}
//                   </td>
//                   <td className="px-6 py-4 text-muted-foreground font-mono text-sm">
//                     {director.din}
//                   </td>
//                   <td className="px-6 py-4 text-foreground font-semibold">
//                     {director.name}
//                   </td>
//                   <td className="px-6 py-4">
//                     <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gradient-to-r from-blue-500/10 to-cyan-500/10 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
//                       {director.designation}
//                     </span>
//                   </td>
//                   <td className="px-6 py-4 text-muted-foreground">
//                     {director.date}
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </Card>
//     </div>
//   </section>

{
  /* FAQ Section */
}
import CompanyFAQ from "@/components/CompanyFAQ";
//   <section className="py-20 bg-gradient-to-b from-muted/30 to-background">
//     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//       <div className="text-center mb-12">
//         <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
//           Frequently Asked Questions
//         </h2>
//         <p className="text-muted-foreground text-lg">
//           Common questions about Blackpapers Sarthies Private Limited
//         </p>
//       </div>

//       <div className="space-y-4 max-w-4xl mx-auto">
//         {faqs.map((faq, index) => (
//           <Card
//             key={index}
//             className="card-shadow border-l-4 border-accent overflow-hidden hover:shadow-xl transition-all bg-gradient-to-br from-card to-muted/20"
//           >
//             <button
//               onClick={() => toggleFAQ(index)}
//               className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-muted/30 transition-colors group"
//             >
//               <h3 className="text-lg font-bold text-foreground pr-4 group-hover:text-accent transition-colors">
//                 {faq.question}
//               </h3>
//               <div
//                 className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 transition-all ${
//                   openIndex === index
//                     ? "bg-gradient-to-br from-accent to-secondary shadow-lg"
//                     : "bg-muted group-hover:bg-accent/20"
//                 }`}
//               >
//                 {openIndex === index ? (
//                   <ChevronUp className="w-5 h-5 text-white" />
//                 ) : (
//                   <ChevronDown className="w-5 h-5 text-foreground group-hover:text-accent transition-colors" />
//                 )}
//               </div>
//             </button>
//             {openIndex === index && (
//               <div className="px-6 pb-5 pt-2 bg-gradient-to-br from-muted/50 to-muted/30 border-t border-accent/20">
//                 <p className="text-foreground leading-relaxed text-lg">
//                   {faq.answer}
//                 </p>
//               </div>
//             )}
//           </Card>
//         ))}
//       </div>
//     </div>
//   </section>
//     </main>
//   );
// }

import { Card } from "@/components/ui/card";
import { Building2, FileText, Users, Shield, Info } from "lucide-react";
import { notFound } from "next/navigation";

interface PageProps {
  params: {
    slug: string;
  };
}

/* ===============================
   SERVER SIDE DATA FETCH
================================ */
async function getCompany(slug: string) {
  const res = await fetch(
    `http://72.61.78.86:2201/api/company-directories?filters[slug][$eq]=${slug}`,
    {
      cache: "no-store", 
    },
  );

  console.log(">>response", res);

  if (!res.ok) return null;

  const data = await res.json();
  console.log(">>data>>", data);
  return data?.[0] ?? null;
}

export default async function CompanyPage({ params }: PageProps) {
  const company = await getCompany(params.slug);
  console.log(">>>>>", params.slug);
  if (!company) {
    notFound();
  }


  /* ===============================
     NORMALIZED DATA
  ================================ */
    const info = company.companyData;
  const address = info.address;
  const directorsApi = company.directors || [];


const companyInfo = [
  { label: "CIN", value: info.cin, icon: FileText },
  { label: "Company Name", value: company.companyName, icon: Building2 },
  {
    label: "Date of Incorporation",
    value: new Date(info.dateOfIncorporation * 86400000)
      .toISOString()
      .split("T")[0],
    icon: FileText,
  },
  { label: "ROC", value: info.rocName, icon: Info },
  {
    label: "Activity Description",
    value: info.mainDivisionDescription,
    icon: Info,
  },
  {
    label: "Authorized Capital",
    value: `₹${info.authorisedCapital.toLocaleString("en-IN")}`,
    icon: FileText,
  },
  {
    label: "Paid up Capital",
    value: `₹${info.paidUpCapital.toLocaleString("en-IN")}`,
    icon: FileText,
  },
  { label: "City", value: address.city, icon: Building2 },
  { label: "State", value: address.state, icon: Building2 },
  { label: "Postal Code", value: address.pincode, icon: Building2 },
];


  const directors = directorsApi.map((d: any, index: number) => ({
    sno: index + 1,
    din: d.DirectorDIN,
    name: `${d.firstName} ${d.lastName}`,
    designation: "Director",
    date: "—",
  }));


const faqs = [
    {
      question: `What is the registered address of ${company.companyName}?`,
      answer: `${address.street1}${
        address.street2 ? `, ${address.street2}` : ""
      }, ${address.city}, ${address.state}, ${address.pincode}`,
    },
    {
      question: `When was ${company.companyName} incorporated?`,
      answer: new Date(info.dateOfIncorporation * 86400000)
        .toISOString()
        .split("T")[0],
    },
    {
      question: `What is the Corporate Identification Number (CIN) of ${company.companyName}?`,
      answer: info.cin,
    },
    {
      question: `What is the financial structure of ${company.companyName}?`,
      answer: `Authorized Capital: ₹${info.authorisedCapital.toLocaleString(
        "en-IN"
      )}, Paid up Capital: ₹${info.paidUpCapital.toLocaleString("en-IN")}`,
    },
  ];

  /* ===============================
     UI
  ================================ */

  return (
    <main className="min-h-screen bg-background pt-20">
      {/* HERO */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center">
              <Building2 className="w-8 h-8" />
            </div>
          </div>

          <h1 className="text-4xl font-bold">{company.companyName}</h1>

          <p className="opacity-90 mt-2">CIN: {info.cin}</p>
        </div>
      </section>

      {/* COMPANY DETAILS */}
      <section className="py-20 bg-background relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg">
              <Info className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Company Details
            </h2>
          </div>

          <Card className="card-shadow overflow-hidden border-0 bg-gradient-to-br from-card to-muted/30">
            <div className="overflow-x-auto">
              <table className="w-full">
                <tbody>
                  {companyInfo.map((info, index) => {
                    const Icon = info.icon;
                    return (
                      <tr
                        key={index}
                        className={`border-b border-border/50 hover:bg-muted/50 transition-colors ${
                          index % 2 === 0 ? "bg-muted/20" : "bg-background/50"
                        }`}
                      >
                        <td className="px-6 py-4 font-semibold text-foreground w-1/3">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent/20 to-accent/10 flex items-center justify-center">
                              <Icon className="w-4 h-4 text-accent" />
                            </div>
                            {info.label}
                          </div>
                        </td>
                        <td className="px-6 py-4 text-muted-foreground">
                          {info.value}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </section>

      {/* Disclaimer Section */}
      <section className="py-16 bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="card-shadow bg-white/80 dark:bg-card/80 backdrop-blur-sm border-l-4 border-amber-500 p-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center flex-shrink-0 shadow-lg">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold mb-4 text-foreground">
                  DISCLAIMER
                </h2>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  This information is sourced from publicly available records
                  from the Ministry of Corporate Affairs (MCA). For the latest
                  updates, please verify on the official MCA portal or consult
                  authorized professionals for confirmation.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* DIRECTORS */}
      <section className="py-20 bg-gradient-to-b from-background to-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg">
              <Users className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                Directors & Key Personnel
              </h2>
            </div>
          </div>

          <h3 className="text-xl font-semibold mb-8 text-muted-foreground ml-15">
            Current Directors & Key Managerial Personnel of{" "}
            <span className="text-foreground font-bold">{company.companyName}</span>
          </h3>

          <Card className="card-shadow overflow-hidden border-0 bg-gradient-to-br from-card to-muted/30">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gradient-to-r from-muted to-muted/50">
                    <th className="px-6 py-4 text-left font-bold text-foreground border-b-2 border-accent">
                      SNo.
                    </th>
                    <th className="px-6 py-4 text-left font-bold text-foreground border-b-2 border-accent">
                      DIN
                    </th>
                    <th className="px-6 py-4 text-left font-bold text-foreground border-b-2 border-accent">
                      Director Name
                    </th>
                    <th className="px-6 py-4 text-left font-bold text-foreground border-b-2 border-accent">
                      Designation
                    </th>
                    {/* <th className="px-6 py-4 text-left font-bold text-foreground border-b-2 border-accent">
                      Appointment Date
                    </th> */}
                  </tr>
                </thead>

                <tbody>
                  {directors.map((director:any, index:any) => (
                    <tr
                      key={index}
                      className={`border-b border-border/50 hover:bg-accent/5 transition-colors ${
                        index % 2 === 0 ? "bg-background/50" : "bg-muted/20"
                      }`}
                    >
                      <td className="px-6 py-4 text-foreground font-semibold">
                        {director.sno}
                      </td>

                      <td className="px-6 py-4 text-muted-foreground font-mono text-sm">
                        {director.din}
                      </td>

                      <td className="px-6 py-4 text-foreground font-semibold">
                        {director.name}
                      </td>

                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gradient-to-r from-blue-500/10 to-cyan-500/10 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                          {director.designation}
                        </span>
                      </td>

                      {/* <td className="px-6 py-4 text-muted-foreground">
                        {director.date || "—"}
                      </td> */}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </section>

      {/* REGULATORY FILINGS */}
      <section className="py-20 bg-gradient-to-br from-red-50 via-pink-50 to-rose-50 dark:from-red-950/20 dark:via-pink-950/20 dark:to-rose-950/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-500 to-rose-500 flex items-center justify-center shadow-lg">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Regulatory Filings
            </h2>
          </div>

          <Card className="card-shadow bg-white/80 dark:bg-card/80 backdrop-blur-sm p-8 border-t-4 border-red-500">
            <p className="text-foreground leading-relaxed text-lg">
              Established under the Companies Act,{" "}
              <span className="font-semibold text-accent">{company.companyName}</span>{" "}
              is registered with the{" "}
              <span className="font-semibold text-accent">{info.rocName}</span>{" "}
              and currently holds an active status according to the Ministry of
              Corporate Affairs (MCA) records. The company was officially
              incorporated on{" "}
              <span className="font-semibold text-accent">
                {
                  new Date(info.dateOfIncorporation * 86400000)
                    .toISOString()
                    .split("T")[0]
                }
              </span>{" "}
              and is identified by its unique Corporate Identification Number
              (CIN){" "}
              <span className="font-semibold text-accent">{info.cin}</span>.
              Recognized as a{" "}
              <span className="font-semibold text-accent">
                {info.companySubcategory}
              </span>
              , {company.companyName} operates with a defined focus on{" "}
              <span className="font-semibold text-accent">
                {info.mainDivisionDescription}
              </span>
              , aligning its goals with the standards of India's evolving
              corporate ecosystem. With an authorized share capital of{" "}
              <span className="font-semibold text-accent">
                ₹{info.authorisedCapital.toLocaleString("en-IN")}
              </span>{" "}
              and a fully paid-up capital of{" "}
              <span className="font-semibold text-accent">
                ₹{info.paidUpCapital.toLocaleString("en-IN")}
              </span>
              , the company demonstrates a sound and balanced financial
              foundation. Headquartered at{" "}
              <span className="font-semibold text-accent">
                {address.street1}
                {address.street2 ? `, ${address.street2}` : ""},{" "}
                {address.city}, {address.state}, {address.pincode}
              </span>
              , {company.companyName} is guided by its registered directors and aims to
              establish a strong presence in the{" "}
              <span className="font-semibold text-accent">
                {info.mainDivision}
              </span>{" "}
              sector. Its operational model emphasizes regulatory compliance,
              financial discipline, and a commitment to sustainable growth.
            </p>
          </Card>
        </div>
      </section>

      <CompanyFAQ faqs={faqs} companyName={company.companyName} />
    </main>
  );
}
