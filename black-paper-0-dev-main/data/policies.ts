export interface PolicyContent {
    title: string;
    subtitle: string;
    intro: string;
    versionHistoryTitle: string;
    versionHistoryDescription: string;
    versionHistory: {
      version: string;
      date: string;
      changes: string;
      status: string;
      statusType: number;
    }[];
    contact: {
      email: string;
      phone: string;
    };
    tabs: {
      privacy: {
        label: string;
        title: string;
        lastUpdated: string;
        effectiveFrom: string;
        welcome: string;
        sections: {
          informationWeCollect: {
            title: string;
            personalInfo: {
              title: string;
              items: string[];
            };
            nonPersonalInfo: {
              title: string;
              items: string[];
            };
          };
          howWeUseInfo: {
            title: string;
            items: string[];
          };
          sharingInfo: {
            title: string;
            description: string;
            items: string[];
          };
          security: {
            title: string;
            description: string;
          };
          yourRights: {
            title: string;
            description: string;
          };
          policyChanges: {
            title: string;
            description: string;
          };
        };
      };
      shipping: {
        label: string;
        title: string;
        description: string;
        lastUpdated: string;
        effectiveFrom: string;
        welcome: string;
        sections: {
          processingTime: {
            title: string;
            description: string;
          };
          deliveryMethods: {
            title: string;
            description: string;
            methods: {
              name: string;
              description: string;
              type: string;
            }[];
          };
          deliveryCosts: {
            title: string;
            description: string;
          };
          orderTracking: {
            title: string;
            description: string;
          };
          internationalDelivery: {
            title: string;
            description: string;
          };
          delays: {
            title: string;
            description: string;
          };
        };
      };
      refund: {
        label: string;
        title: string;
        description: string;
        lastUpdated: string;
        effectiveFrom: string;
        sections: {
          refundPolicy: {
            title: string;
            content: string;
        };
        nonReturnable: {
            title: string;
            titleTag: string;
            items: string[];
          };
          exchanges: {
            title: string;
            content: string;
          };
          howToInitiate: {
            title: string;
            steps: string[];
          };
        };
      };
      terms: {
        label: string;
        title: string;
        description: string;
        lastUpdated: string;
        effectiveFrom: string;
        sections: {
          introduction: {
            title: string;
            content: string;
          };
          acceptanceOfTerms: {
            title: string;
            content: string;
          };
          servicesAndPricing: {
            title: string;
            content: string;
          };
          orders: {
            title: string;
            content: string;
          };
          payment: {
            title: string;
            content: string;
          };
          delivery: {
            title: string;
            content: string;
          };
          refundsAndExchanges: {
            title: string;
            content: string;
          };
          intellectualProperty: {
            title: string;
            content: string;
          };
          limitationOfLiability: {
            title: string;
            content: string;
          };
          governingLaw: {
            title: string;
            content: string;
          };
          changesToTerms: {
            title: string;
            content: string;
          };
          contactInformation: {
            title: string;
            content: string;
          };
        };
      };
      mission: {
        label: string;
        title: string;
        description: string;
        sections: {
          ourMission: {
            title: string;
            content: string;
          };
          commitment: {
            title: string;
            items: string[];
          };
        };
      };
    };
  }
  
  export const policiesContent: { en: PolicyContent ,hi: PolicyContent } = {
    en: {
      title: "Policies & Legal",
      subtitle: "Transparent Policies for Trusted Partnerships",
      intro: "At MICS (founded Feb 2024, Ghazipur, Delhi | Lucknow, India), we maintain the highest standards of transparency and compliance in all our operations.",
      versionHistoryTitle: "Policy Version History",
      versionHistoryDescription: "Track changes and updates to our policies",
      versionHistory: [
        {
          version: "v1.2",
          date: "December 2024",
          changes: "Updated DPDP Act 2023 compliance, Enhanced data protection measures, Added comprehensive policy content",
          status: "Current",
          statusType:0
        },
        {
          version: "v1.1",
          date: "September 2024",
          changes: "Updated for Provir Application compliance, Added shipping and mission statement policies",
          status: "Previous",
          statusType:1
        },
        {
          version: "v1.0",
          date: "February 2024",
          changes: "Initial policy framework established at company founding",
          status: "Archive",
          statusType:2
        }
      ],
      contact: {
        email: "connect@blackpapers.in",
        phone: "+91 8299824396"
      },
      tabs: {
        privacy: {
          label: "Privacy",
          title: "Privacy Policy",
          lastUpdated: "December 2024",
          effectiveFrom: "February 2024",
          welcome: "Welcome to MAGADH IT AND CONSULTANCY SERVICES PRIVATE LIMITED. We value your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, and share your information when you use our Provir Application and visit our website.",
          sections: {
            informationWeCollect: {
              title: "Information We Collect",
              personalInfo: {
                title: "Personal Information",
                items: [
                  "Name, email address, phone number",
                  "Business details and payment information",
                  "User account credentials",
                  "Communication preferences"
                ]
              },
              nonPersonalInfo: {
                title: "Non-Personal Information",
                items: [
                  "Browser type and version",
                  "IP address and location data",
                  "Pages visited and time spent",
                  "Device and operating system info"
                ]
              }
            },
            howWeUseInfo: {
              title: "How We Use Your Information",
              items: [
                "To process your orders and payments",
                "To manage and support your use of the Provir Application",
                "To communicate with you about your orders, products, and promotions",
                "To improve our website and services",
                "To comply with legal obligations"
              ]
            },
            sharingInfo: {
              title: "Sharing Your Information",
              description: "We share your information only in the following circumstances:",
              items: [
                "With service providers who assist with payment processing, digital KYC, and customer support",
                "As required by law or to protect our rights",
                "With your explicit consent for specific purposes"
              ]
            },
            security: {
              title: "Security",
              description: "We implement various security measures to protect your personal information, including encryption and secure servers. However, no method of transmission over the internet is 100% secure."
            },
            yourRights: {
              title: "Your Rights",
              description: "You have the right to access, correct, or delete your personal information. Contact us at {{email}} or {{phone}} to exercise these rights."
            },
            policyChanges: {
              title: "Changes to This Policy",
              description: "We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated revision date."
            }
          }
        },
        shipping: {
          label: "Shipping",
          title: "Shipping Policy",
          description: "Digital services and product delivery information",
          lastUpdated: "December 2024",
          effectiveFrom: "February 2024",
          welcome: "We provide efficient shipping and delivery services for both digital and physical products. This policy outlines our shipping methods, delivery times, and related information.",
          sections: {
            processingTime: {
              title: "Processing Time",
              description: "Orders and services are processed within one business day. Processing times may vary during peak seasons or for complex custom development projects."
            },
            deliveryMethods: {
              title: "Delivery Methods and Times",
              description: "We offer various delivery methods for digital services:",
              methods: [
                {
                  name: "Standard Delivery",
                  description: "Within 24 hours estimated timeframe for most digital services and software access.",
                  type: "standard"
                },
                {
                  name: "Expedited Delivery",
                  description: "1 week for custom development projects and complex integrations.",
                  type: "expedited"
                }
              ]
            },
            deliveryCosts: {
              title: "Delivery Costs",
              description: "Delivery costs for digital services are included in the service price. Any additional costs for premium support or expedited delivery will be calculated at checkout."
            },
            orderTracking: {
              title: "Order Tracking",
              description: "For physical products, once your order is shipped, you will receive a tracking number via email to monitor your shipment. Digital services will be delivered via email with access credentials."
            },
            internationalDelivery: {
              title: "International Delivery",
              description: "We provide services and deliver products to select international destinations. Additional customs fees and import taxes may apply, which are the responsibility of the customer."
            },
            delays: {
              title: "Delays",
              description: "We are not responsible for delivery delays caused by carriers, customs, or unforeseen circumstances. We will notify customers of any significant delays and work to resolve issues promptly."
            }
          }
        },
        refund: {
          label: "Refund",
          title: "Return & Refund Policy",
          description: "Fair and transparent refund guidelines",
          lastUpdated: "December 2024",
          effectiveFrom: "February 2024",
          sections: {
            refundPolicy: {
              title: "Refund Policy",
              content: "Refunds are dealt with on a case-by-case basis. Contact us at {{email}} or {{phone}} with your order number and reason for the refund request. After approval, our finance team will process your refund within 7 working days."
            },
            nonReturnable: {
              title: "Non-Returnable Items",
              titleTag: "Certain items are not eligible for return or refund:",
              items: [
                "Personalized products and custom software",
                "Digital services after delivery",
                "Completed consultancy work",
                "Used software licenses",
                "Ongoing service subscriptions",
                "Third-party integrations"
              ]
            },
            exchanges: {
              title: "Exchanges",
              content: "We offer exchanges only for defective or incorrect items. Contact us at {{email}} or {{phone}} to initiate an exchange."
            },
            howToInitiate: {
              title: "How to Initiate a Refund or Exchange",
              steps: [
                "Contact our customer service at {{email}} or {{phone}}",
                "Provide your order number and reason for the refund or exchange",
                "We will provide instructions for proceeding with your request",
                "Follow the provided instructions to complete the process"
              ]
            }
          }
        },
        terms: {
          label: "Terms",
          title: "Terms and Conditions",
          description: "Governing the use of MICS services and products",
          lastUpdated: "December 2024",
          effectiveFrom: "February 2024",
          sections: {
            introduction: {
              title: "Introduction",
              content: "These Terms and Conditions govern your use of our website and the Provir Application provided by MAGADH IT AND CONSULTANCY SERVICES PRIVATE LIMITED."
            },
            acceptanceOfTerms: {
              title: "Acceptance of Terms",
              content: "By accessing our website or using the Provir Application, you agree to be bound by these Terms and Conditions."
            },
            servicesAndPricing: {
              title: "Services and Pricing",
              content: "All services and prices are subject to change without notice. We strive to ensure accuracy but are not responsible for typographical errors."
            },
            orders: {
              title: "Orders",
              content: "We reserve the right to refuse or cancel any order for any reason, including availability, errors in service or pricing information, or suspected fraud."
            },
            payment: {
              title: "Payment",
              content: "Payment must be made at the time of order. We accept various payment methods, including online payments, UPI, and bank transfers."
            },
            delivery: {
              title: "Delivery",
              content: "Delivery terms are outlined in our Shipping Policy. Digital services are typically delivered within 24 hours."
            },
            refundsAndExchanges: {
              title: "Refunds and Exchanges",
              content: "Refund and exchange terms are outlined in our Return & Refund Policy."
            },
            intellectualProperty: {
              title: "Intellectual Property",
              content: "All content on our website and within the Provir Application, including text, graphics, and logos, is the property of MAGADH IT AND CONSULTANCY SERVICES PRIVATE LIMITED and is protected by intellectual property laws."
            },
            limitationOfLiability: {
              title: "Limitation of Liability",
              content: "MAGADH IT AND CONSULTANCY SERVICES PRIVATE LIMITED is not liable for any direct, indirect, incidental, or consequential damages arising from your use of our website, services, or products."
            },
            governingLaw: {
              title: "Governing Law",
              content: "These Terms and Conditions are governed by the laws of Delhi | Lucknow/Bharat (India)."
            },
            changesToTerms: {
              title: "Changes to Terms",
              content: "We may update these Terms and Conditions from time to time. Changes will be posted on this page with an updated revision date."
            },
            contactInformation: {
              title: "Contact Information",
              content: "For any questions regarding these terms, contact us at {{email}} or {{phone}}."
            }
          }
        },
        mission: {
          label: "Mission",
          title: "Mission Statement",
          description: "Our commitment to technological advancement and positive impact",
          sections: {
            ourMission: {
              title: "Our Mission",
              content: "By accomplishing these goals, MAGADH IT AND CONSULTANCY SERVICES PRIVATE LIMITED aims to be at the forefront of technological advancements, creating a positive impact on businesses and communities worldwide in the realm of Security, Compliance, and Optimization."
            },
            commitment: {
              title: "Our Commitment",
              items: [
                "Delivering cutting-edge IT consulting and software solutions that drive business growth",
                "Maintaining the highest standards of data security and regulatory compliance",
                "Fostering innovation through continuous learning and technological advancement",
                "Creating positive impact in communities through responsible business practices"
              ]
            }
          }
        }
      }
    },
    hi: {
        title: "नीतियां और प्रावधान",
        subtitle: "विश्वसनीय साझेदारी के लिए पारदर्शी नीतियां",
        intro: "MICS (फरवरी 2024, गाज़ीपुर, उत्तर प्रदेश, भारत) में स्थापित, हम अपने सभी कार्यों में पारदर्शिता और अनुपालन के उच्चतम मानकों को बनाए रखते हैं।",
        versionHistoryTitle: "नीति संस्करण इतिहास",
        versionHistoryDescription: "हमारी नीतियों में हुए बदलाव और अपडेट को ट्रैक करें",
        versionHistory: [
          {
            version: "v1.2",
            date: "दिसंबर 2024",
            changes: "DPDP अधिनियम 2023 अनुपालन अपडेट किया गया, डेटा सुरक्षा उपायों को मजबूत किया गया, और व्यापक नीति सामग्री जोड़ी गई",
            status: "वर्तमान",
            statusType: 0
          },
          {
            version: "v1.1",
            date: "सितंबर 2024",
            changes: "Provir एप्लिकेशन अनुपालन अपडेट किया गया, शिपिंग और मिशन स्टेटमेंट नीतियां जोड़ी गईं",
            status: "पूर्व",
            statusType: 1   
          },
          {
            version: "v1.0",
            date: "फरवरी 2024",
            changes: "कंपनी की स्थापना पर प्रारंभिक नीति ढांचा बनाया गया",
            status: "पुराना",
            statusType: 2   
          }
        ],
        contact: {
          email: "connect@blackpapers.in",
          phone: "+91 8299824396"
        },
        tabs: {
          privacy: {
            label: "गोपनीयता",
            title: "गोपनीयता नीति",
            lastUpdated: "दिसंबर 2024",
            effectiveFrom: "फरवरी 2024",
            welcome: "MAGADH IT AND CONSULTANCY SERVICES PRIVATE LIMITED में आपका स्वागत है। हम आपकी गोपनीयता को महत्व देते हैं और आपकी व्यक्तिगत जानकारी की सुरक्षा करने के लिए प्रतिबद्ध हैं। यह गोपनीयता नीति बताती है कि हम Provir एप्लिकेशन और हमारी वेबसाइट का उपयोग करते समय आपकी जानकारी कैसे एकत्रित, उपयोग और साझा करते हैं।",
            sections: {
              informationWeCollect: {
                title: "हम कौन सी जानकारी एकत्र करते हैं",
                personalInfo: {
                  title: "व्यक्तिगत जानकारी",
                  items: [
                    "नाम, ईमेल पता, फ़ोन नंबर",
                    "व्यवसाय से संबंधित और भुगतान जानकारी",
                    "यूज़र अकाउंट क्रेडेंशियल",
                    "कम्युनिकेशन प्रेफरेंस"
                  ]
                },
                nonPersonalInfo: {
                  title: "गैर-व्यक्तिगत जानकारी",
                  items: [
                    "ब्राउज़र प्रकार और संस्करण",
                    "आईपी एड्रेस और लोकेशन डेटा",
                    "देखे गए पेज और समय",
                    "डिवाइस और ऑपरेटिंग सिस्टम की जानकारी"
                  ]
                }
              },
              howWeUseInfo: {
                title: "हम आपकी जानकारी का उपयोग कैसे करते हैं",
                items: [
                  "आपके ऑर्डर और भुगतान को प्रोसेस करने के लिए",
                  "आपके Provir एप्लिकेशन उपयोग को मैनेज और सपोर्ट करने के लिए",
                  "ऑर्डर, प्रोडक्ट्स और प्रमोशन के बारे में आपसे संवाद करने के लिए",
                  "हमारी वेबसाइट और सेवाओं को बेहतर बनाने के लिए",
                  "नियमित दायित्वों का पालन करने के लिए"
                ]
              },
              sharingInfo: {
                title: "जानकारी कब साझा करते हैं",
                description: "हम आपकी जानकारी केवल निम्न परिस्थितियों में साझा करते हैं:",
                items: [
                  "सेवा प्रदाताओं के साथ (पेमेंट प्रोसेसिंग, डिजिटल KYC और कस्टमर सपोर्ट के लिए)",
                  "कानून द्वारा आवश्यक होने पर या हमारे अधिकारों की रक्षा के लिए",
                  "विशिष्ट उद्देश्यों के लिए आपकी स्पष्ट सहमति के साथ"
                ]
              },
              security: {
                title: "सुरक्षा",
                description: "हम आपकी व्यक्तिगत जानकारी की सुरक्षा के लिए विभिन्न सुरक्षा उपाय लागू करते हैं, जैसे एन्क्रिप्शन और सुरक्षित सर्वर। हालांकि, इंटरनेट पर किसी भी ट्रांसमिशन की 100% सुरक्षा की गारंटी नहीं दी जा सकती।"
              },
              yourRights: {
                title: "आपके अधिकार",
                description: "आपको अपनी व्यक्तिगत जानकारी तक पहुँचने, उसे सुधारने या हटाने का अधिकार है। इसके लिए {{email}} या {{phone}} पर संपर्क करें।"
              },
              policyChanges: {
                title: "इस नीति में बदलाव",
                description: "हम समय-समय पर इस गोपनीयता नीति को अपडेट कर सकते हैं। बदलाव इस पेज पर अपडेटेड संशोधन तिथि के साथ प्रकाशित किए जाएंगे।"
              }
            }
          },
          shipping: {
            label: "शिपिंग",
            title: "शिपिंग नीति",
            description: "डिजिटल सेवाओं और उत्पादों की डिलीवरी जानकारी",
            lastUpdated: "दिसंबर 2024",
            effectiveFrom: "फरवरी 2024",
            welcome: "हम डिजिटल और फिजिकल दोनों प्रकार के उत्पादों के लिए तेज़ शिपिंग और डिलीवरी सेवाएं प्रदान करते हैं। यह नीति हमारे शिपिंग तरीकों, डिलीवरी समय और संबंधित जानकारी को दर्शाती है।",
            sections: {
              processingTime: {
                title: "प्रोसेसिंग समय",
                description: "ऑर्डर और सेवाएं एक कार्य दिवस में प्रोसेस हो जाती हैं। पीक सीजन या जटिल कस्टम प्रोजेक्ट्स में समय अधिक लग सकता है।"
              },
              deliveryMethods: {
                title: "डिलीवरी के तरीके और समय",
                description: "हम डिजिटल सेवाओं के लिए विभिन्न डिलीवरी विकल्प प्रदान करते हैं:",
                methods: [
                  {
                    name: "स्टैंडर्ड डिलीवरी",
                    description: "अधिकांश डिजिटल सेवाओं और सॉफ़्टवेयर एक्सेस के लिए 24 घंटे के भीतर।",
                    type: "standard"
                  },
                  {
                    name: "एक्सपेडाइटेड डिलीवरी",
                    description: "कस्टम प्रोजेक्ट्स और जटिल इंटीग्रेशन के लिए 1 सप्ताह।",
                    type: "expedited"
                  }
                ]
              },
              deliveryCosts: {
                title: "डिलीवरी की लागत",
                description: "डिजिटल सेवाओं की डिलीवरी की लागत सेवा की कीमत में शामिल होती है। प्रीमियम सपोर्ट या तेज़ डिलीवरी के लिए अतिरिक्त लागत हो सकती है।"
              },
              orderTracking: {
                title: "ऑर्डर ट्रैकिंग",
                description: "फिजिकल उत्पादों के लिए, शिपमेंट के बाद आपको ईमेल द्वारा एक ट्रैकिंग नंबर भेजा जाएगा। डिजिटल सेवाएं ईमेल के जरिए एक्सेस क्रेडेंशियल्स के साथ डिलीवर होंगी।"
              },
              internationalDelivery: {
                title: "अंतर्राष्ट्रीय डिलीवरी",
                description: "हम कुछ चुनिंदा अंतर्राष्ट्रीय स्थानों पर सेवाएं और उत्पाद डिलीवर करते हैं। कस्टम शुल्क और आयात कर ग्राहक की ज़िम्मेदारी होंगे।"
              },
              delays: {
                title: "देरी",
                description: "कैरियर्स, कस्टम्स या अप्रत्याशित परिस्थितियों से हुई देरी के लिए हम जिम्मेदार नहीं हैं। किसी भी महत्वपूर्ण देरी की सूचना ग्राहकों को दी जाएगी।"
              }
            }
          },
          refund: {
            label: "रिफंड",
            title: "रिटर्न और रिफंड नीति",
            description: "न्यायसंगत और पारदर्शी रिफंड दिशा-निर्देश",
            lastUpdated: "दिसंबर 2024",
            effectiveFrom: "फरवरी 2024",
            sections: {
              refundPolicy: {
                title: "रिफंड नीति",
                content: "रिफंड प्रत्येक मामले के आधार पर तय किया जाता है। कृपया {{email}} या {{phone}} पर अपने ऑर्डर नंबर और कारण सहित संपर्क करें। स्वीकृति के बाद हमारी वित्त टीम 7 कार्य दिवसों के भीतर आपका रिफंड प्रोसेस करेगी।"
              },
              nonReturnable: {
                title: "नॉन-रिटर्नेबल आइटम",
                titleTag: "कुछ वस्तुएं वापसी या धन वापसी के लिए पात्र नहीं हैं:",
                items: [
                  "पर्सनलाइज़्ड प्रोडक्ट्स और कस्टम सॉफ़्टवेयर",
                  "डिलीवरी के बाद डिजिटल सेवाएं",
                  "पूरा किया गया कंसल्टेंसी कार्य",
                  "यूज़ किए गए सॉफ़्टवेयर लाइसेंस",
                  "चल रही सब्सक्रिप्शन",
                  "थर्ड-पार्टी इंटीग्रेशन"
                ]
              },
              exchanges: {
                title: "एक्सचेंज",
                content: "हम केवल डिफेक्टिव या गलत उत्पादों के लिए एक्सचेंज प्रदान करते हैं। कृपया {{email}} या {{phone}} पर संपर्क करें।"
              },
              howToInitiate: {
                title: "रिफंड या एक्सचेंज कैसे शुरू करें",
                steps: [
                  "हमारे कस्टमर सर्विस से {{email}} या {{phone}} पर संपर्क करें",
                  "अपना ऑर्डर नंबर और कारण प्रदान करें",
                  "हम आपको आगे बढ़ने के निर्देश देंगे",
                  "निर्देशों का पालन करें और प्रक्रिया पूरी करें"
                ]
              }
            }
          },
          terms: {
            label: "नियम",
            title: "नीति नियम और प्रावधान",
            description: "MICS सेवाओं और उत्पादों के उपयोग को नियंत्रित करने वाले नियम",
            lastUpdated: "दिसंबर 2024",
            effectiveFrom: "फरवरी 2024",
            sections: {
              introduction: {
                title: "परिचय",
                content: "ये नियम और प्रावधान हमारी वेबसाइट और Provir एप्लिकेशन के उपयोग को नियंत्रित करती हैं, जिसे MAGADH IT AND CONSULTANCY SERVICES PRIVATE LIMITED द्वारा प्रदान किया गया है।"
              },
              acceptanceOfTerms: {
                title: "नियमों की स्वीकृति",
                content: "हमारी वेबसाइट या Provir एप्लिकेशन का उपयोग करके आप इन नियमों और शर्तों से सहमत होते हैं।"
              },
              servicesAndPricing: {
                title: "सेवाएं और मूल्य निर्धारण",
                content: "सभी सेवाएं और कीमतें बिना सूचना के बदल सकती हैं। हम सटीकता सुनिश्चित करने का प्रयास करते हैं लेकिन टाइपोग्राफिकल त्रुटियों के लिए जिम्मेदार नहीं हैं।"
              },
              orders: {
                title: "ऑर्डर",
                content: "हम किसी भी कारण से किसी भी ऑर्डर को अस्वीकार या रद्द करने का अधिकार रखते हैं, जैसे उपलब्धता, सेवा या मूल्य निर्धारण में त्रुटि, या धोखाधड़ी का संदेह।"
              },
              payment: {
                title: "भुगतान",
                content: "ऑर्डर के समय भुगतान करना आवश्यक है। हम ऑनलाइन भुगतान, UPI और बैंक ट्रांसफर सहित विभिन्न भुगतान विधियां स्वीकार करते हैं।"
              },
              delivery: {
                title: "डिलीवरी",
                content: "डिलीवरी प्रावधान हमारी शिपिंग नीति में वर्णित हैं। डिजिटल सेवाएं आमतौर पर 24 घंटों के भीतर डिलीवर की जाती हैं।"
              },
              refundsAndExchanges: {
                title: "रिफंड और एक्सचेंज",
                content: "रिफंड और एक्सचेंज का प्रावधान हमारी रिटर्न और रिफंड नीति में बताई गई हैं।"
              },
              intellectualProperty: {
                title: "बौद्धिक संपदा",
                content: "हमारी वेबसाइट और Provir एप्लिकेशन पर सभी सामग्री, जिसमें टेक्स्ट, ग्राफिक्स और लोगो शामिल हैं, MAGADH IT AND CONSULTANCY SERVICES PRIVATE LIMITED की संपत्ति है और बौद्धिक संपदा प्रावधानों द्वारा संरक्षित है।"
              },
              limitationOfLiability: {
                title: "देयता की सीमा",
                content: "MAGADH IT AND CONSULTANCY SERVICES PRIVATE LIMITED आपकी वेबसाइट, सेवाओं या उत्पादों के उपयोग से उत्पन्न किसी भी प्रत्यक्ष, अप्रत्यक्ष, आकस्मिक या परिणामी नुकसान के लिए उत्तरदायी नहीं है।"
              },
              governingLaw: {
                title: "प्रभावी कानून",
                content: "ये नियम और प्रावधान उत्तर प्रदेश/भारत (India) के प्रावधान नियमों द्वारा नियंत्रित होती हैं।"
              },
              changesToTerms: {
                title: "नियमों में बदलाव",
                content: "हम समय-समय पर इन नियमों और प्रावधानों को अपडेट कर सकते हैं। बदलाव इस पेज पर एक अपडेटेड संशोधन तिथि के साथ प्रकाशित किए जाएंगे।"
              },
              contactInformation: {
                title: "संपर्क जानकारी",
                content: "इन नियमों के संबंध में किसी भी प्रश्न के लिए, कृपया हमसे {{email}} या {{phone}} पर संपर्क करें।"
              }
            }
          },
          mission: {
            label: "मिशन",
            title: "मिशन स्टेटमेंट",
            description: "प्रौद्योगिकी उन्नति और सकारात्मक प्रभाव के प्रति हमारी प्रतिबद्धता",
            sections: {
              ourMission: {
                title: "हमारा मिशन",
                content: "इन लक्ष्यों को प्राप्त करके, MAGADH IT AND CONSULTANCY SERVICES PRIVATE LIMITED प्रौद्योगिकी उन्नति में अग्रणी बनने का लक्ष्य रखता है, और सुरक्षा, अनुपालन और अनुकूलन के क्षेत्र में व्यवसायों और समुदायों पर सकारात्मक प्रभाव डालना चाहता है।"
              },
              commitment: {
                title: "हमारी प्रतिबद्धता",
                items: [
                  "ऐसे अत्याधुनिक आईटी परामर्श और सॉफ़्टवेयर समाधान प्रदान करना जो व्यापारिक वृद्धि को बढ़ावा दें",
                  "डेटा सुरक्षा और नियामक अनुपालन के उच्चतम मानकों को बनाए रखना",
                  "लगातार सीखने और तकनीकी उन्नति के माध्यम से नवाचार को प्रोत्साहित करना",
                  "जिम्मेदार व्यापार प्रथाओं के माध्यम से समुदायों में सकारात्मक प्रभाव पैदा करना"
                ]
              }
            }
          }
        }
      }      
  };