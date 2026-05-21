export default adminInquiryEmailTemplate({
          clientInfo: { ...data, date: inquiryDate },
          services: onlyServices.map(s => ({ ...s, type: "service" as const })),
          products: onlyProducts.map(s => ({ ...s, type: "product" as const })),
          totalINR,
          totalUSD,
          selectionLabel,
        });