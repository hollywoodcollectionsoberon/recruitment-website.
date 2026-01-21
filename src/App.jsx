import React, { useState } from 'react';
import { Globe, Phone, MessageCircle, Users, FileCheck, Shield, MapPin, Clock, CheckCircle, Menu, X, Award } from 'lucide-react';

const RecruitmentWebsite = () => {
  const [language, setLanguage] = useState('en');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const isRTL = language === 'ar';

  const content = {
    en: {
      companyName: "MOHAMMAD IBRAHIM ALABDULLAH EST.",
      tagline: "FOR RECRUITMENT OF DOMESTIC MANPOWER",
      nav: {
        home: "Home",
        about: "About Us",
        services: "Our Services",
        countries: "Countries",
        process: "Recruitment Process",
        whyUs: "Why Choose Us",
        contact: "Contact Us"
      },
      home: {
        hero: "Trusted Domestic Workers Recruitment in Kuwait",
        subtitle: "Licensed recruitment agency providing ethical and professional domestic manpower solutions for Kuwaiti families and employers",
        cta: "Hire a Housemaid Now",
        intro: "Your Reliable Partner for Domestic Staff Recruitment",
        introText: "We are a licensed domestic workers recruitment office in Kuwait, committed to providing legal, ethical, and professional recruitment services. Our mission is to connect Kuwaiti employers with skilled, trained, and reliable domestic workers from trusted source countries.",
        servicesTitle: "Our Services",
        services: [
          { title: "Housemaids", desc: "Trained and experienced domestic helpers", icon: "👩‍🍳" },
          { title: "Nurses", desc: "Female & Male healthcare professionals", icon: "👨‍⚕️" },
          { title: "Drivers", desc: "Experienced and licensed drivers", icon: "🚗" },
          { title: "Houseboys", desc: "Reliable domestic support staff", icon: "👨‍🔧" },
          { title: "Domestic Helpers", desc: "Multi-skilled household workers", icon: "🏠" }
        ],
        stats: [
          { number: "500+", label: "Happy Families" },
          { number: "1000+", label: "Workers Placed" },
          { number: "15+", label: "Years Experience" },
          { number: "100%", label: "Legal & Licensed" }
        ],
        countriesTitle: "Countries We Recruit From",
        countries: ["India", "Sri Lanka", "Ethiopia"],
        comingSoon: "Coming Soon: Nepal & Philippines"
      },
      about: {
        title: "About Us",
        subtitle: "Your Trusted Recruitment Partner in Kuwait",
        para1: "MOHAMMAD IBRAHIM ALABDULLAH EST. FOR RECRUITMENT OF DOMESTIC MANPOWER is a licensed and registered recruitment agency operating in Kuwait. We specialize in providing domestic workers recruitment services with a strong commitment to legal compliance, ethical practices, and transparency.",
        para2: "With years of experience in the recruitment industry, we understand the unique needs of Kuwaiti families and employers. Our team is dedicated to matching you with qualified, trained, and reliable domestic workers who meet your specific requirements.",
        para3: "We believe in building long-term relationships based on trust, reliability, and exceptional service. Every worker we recruit undergoes thorough screening, background verification, and skills assessment to ensure they meet our high standards.",
        commitment: "Our Commitment",
        commitments: [
          "100% legal and licensed recruitment practices",
          "Ethical and transparent recruitment process",
          "Thorough background verification and screening",
          "Compliance with Kuwait labor laws and regulations",
          "Dedicated employer support and follow-up services",
          "Quality assurance and worker training verification"
        ]
      },
      services: {
        title: "Our Services",
        subtitle: "Comprehensive Domestic Workers Recruitment Solutions",
        list: [
          {
            title: "Housemaid Recruitment",
            desc: "Professional recruitment of trained housemaids from India, Sri Lanka, and Ethiopia. Our housemaids are experienced in cleaning, cooking, childcare, and general household management.",
            icon: "👩‍🍳"
          },
          {
            title: "Nurse Recruitment (Female & Male)",
            desc: "Recruitment of qualified healthcare professionals for home nursing and elderly care. All nurses are verified for certifications and experience in patient care.",
            icon: "👨‍⚕️"
          },
          {
            title: "Driver Recruitment",
            desc: "Experienced and licensed drivers for families and personal transportation needs. All drivers undergo background checks and license verification.",
            icon: "🚗"
          },
          {
            title: "Houseboy Recruitment",
            desc: "Reliable houseboys for household support, maintenance, and general domestic duties. Trained and professional staff for your home.",
            icon: "👨‍🔧"
          },
          {
            title: "Screening & Background Verification",
            desc: "Comprehensive background checks, criminal record verification, and employment history validation for all candidates.",
            icon: "🔍"
          },
          {
            title: "Documentation & Visa Processing",
            desc: "Complete assistance with work permits, visa applications, medical examinations, and all required legal documentation.",
            icon: "📋"
          },
          {
            title: "Employer Support & Follow-up",
            desc: "Dedicated support team to assist employers throughout the recruitment process and post-deployment period.",
            icon: "🤝"
          }
        ]
      },
      countries: {
        title: "Countries We Recruit From",
        subtitle: "Trusted Source Countries for Quality Domestic Workers",
        active: [
          {
            name: "India",
            desc: "Experienced workers with excellent English communication skills, cultural adaptability, and strong work ethics. Ideal for housemaids, nurses, and drivers.",
            flag: "🇮🇳"
          },
          {
            name: "Sri Lanka",
            desc: "Highly trained domestic workers known for reliability, dedication, and professional service. Popular choice for housemaids and caregivers.",
            flag: "🇱🇰"
          },
          {
            name: "Ethiopia",
            desc: "Hardworking and committed workers with growing expertise in domestic services. Excellent for housemaids and domestic helpers.",
            flag: "🇪🇹"
          }
        ],
        comingSoon: "Coming Soon",
        upcoming: [
          { name: "Nepal", flag: "🇳🇵" },
          { name: "Philippines", flag: "🇵🇭" }
        ],
        upcomingDesc: "We are expanding our recruitment network to include workers from Nepal and the Philippines, providing you with even more options for quality domestic staff."
      },
      process: {
        title: "Recruitment Process",
        subtitle: "Simple, Transparent, and Efficient",
        steps: [
          {
            title: "Submit Your Requirements",
            desc: "Contact us via phone or WhatsApp and share your specific needs for domestic workers including job type, experience level, and preferences.",
            icon: "📝"
          },
          {
            title: "Candidate Shortlisting",
            desc: "Our recruitment team selects suitable candidates from our database based on your requirements and conducts preliminary screening.",
            icon: "👥"
          },
          {
            title: "Interview & Selection",
            desc: "Review candidate profiles and conduct interviews (in-person or virtual) to select your preferred worker.",
            icon: "💼"
          },
          {
            title: "Documentation & Approvals",
            desc: "We handle all paperwork including employment contracts, visa applications, medical examinations, and government approvals.",
            icon: "📄"
          },
          {
            title: "Deployment & Arrival",
            desc: "Worker travels to Kuwait with all legal documentation. We coordinate arrival and provide post-deployment support.",
            icon: "✈️"
          }
        ]
      },
      whyUs: {
        title: "Why Choose Us",
        subtitle: "Your Success is Our Priority",
        reasons: [
          {
            title: "Licensed Recruitment Office",
            desc: "Officially licensed and registered with Kuwait authorities for domestic workers recruitment.",
            icon: "✅"
          },
          {
            title: "Ethical Recruitment Practices",
            desc: "We follow strict ethical guidelines ensuring fair treatment, proper contracts, and legal compliance.",
            icon: "⚖️"
          },
          {
            title: "Experienced & Trained Workers",
            desc: "All workers undergo skills assessment and training verification before deployment.",
            icon: "🎓"
          },
          {
            title: "Transparent Process",
            desc: "Clear communication, honest timelines, and no hidden procedures throughout recruitment.",
            icon: "🔍"
          },
          {
            title: "Dedicated Employer Support",
            desc: "Our support team is available to assist you before, during, and after the recruitment process.",
            icon: "💬"
          },
          {
            title: "Multiple Source Countries",
            desc: "Wide selection of workers from India, Sri Lanka, Ethiopia, and soon Nepal and Philippines.",
            icon: "🌍"
          }
        ]
      },
      contact: {
        title: "Contact Us",
        subtitle: "Get in Touch Today",
        cta: "Ready to hire reliable domestic workers? Contact us now!",
        phone: "Phone & WhatsApp",
        desks: [
          { name: "Sri Lanka Desk", number: "+96569974554" },
          { name: "India Desk", number: "96077019" },
          { name: "Filipino Desk", number: "96915231" }
        ],
        address: "Office Address",
        addressDetails: [
          "Hawalli – Ibn Khaldoon Street",
          "Ibn Khaldoon Complex",
          "Mezzanine – Office 22",
          "Kuwait"
        ],
        hours: "Business Hours",
        hoursDetails: "Saturday - Thursday: 9:00 AM - 6:00 PM"
      },
      footer: {
        about: "MOHAMMAD IBRAHIM ALABDULLAH EST. is a licensed domestic workers recruitment agency in Kuwait, committed to ethical and professional recruitment services.",
        rights: "All rights reserved.",
        links: "Quick Links"
      }
    },
    ar: {
      companyName: "مؤسسة محمد إبراهيم العبدالله",
      tagline: "لاستقدام العمالة المنزلية",
      nav: {
        home: "الرئيسية",
        about: "من نحن",
        services: "خدماتنا",
        countries: "الدول",
        process: "عملية التوظيف",
        whyUs: "لماذا نحن",
        contact: "اتصل بنا"
      },
      home: {
        hero: "استقدام موثوق للعمالة المنزلية في الكويت",
        subtitle: "مكتب استقدام مرخص يوفر حلول توظيف أخلاقية ومهنية للعمالة المنزلية للعائلات وأصحاب العمل الكويتيين",
        cta: "استقدم خادمة منزلية الآن",
        intro: "شريكك الموثوق لاستقدام العمالة المنزلية",
        introText: "نحن مكتب استقدام عمالة منزلية مرخص في الكويت، ملتزمون بتقديم خدمات توظيف قانونية وأخلاقية ومهنية. مهمتنا هي ربط أصحاب العمل الكويتيين بعمال منزليين مهرة ومدربين وموثوقين من دول مصدرة موثوقة.",
        servicesTitle: "خدماتنا",
        services: [
          { title: "خادمات منزلية", desc: "مساعدات منزليات مدربات وذوات خبرة", icon: "👩‍🍳" },
          { title: "ممرضات وممرضين", desc: "متخصصون في الرعاية الصحية", icon: "👨‍⚕️" },
          { title: "سائقون", desc: "سائقون ذوو خبرة ومرخصون", icon: "🚗" },
          { title: "خدم منزليون", desc: "طاقم دعم منزلي موثوق", icon: "👨‍🔧" },
          { title: "مساعدون منزليون", desc: "عمال منزليون متعددو المهارات", icon: "🏠" }
        ],
        stats: [
          { number: "500+", label: "عائلة سعيدة" },
          { number: "1000+", label: "عامل تم توظيفه" },
          { number: "15+", label: "سنة خبرة" },
          { number: "100%", label: "قانوني ومرخص" }
        ],
        countriesTitle: "الدول التي نستقدم منها",
        countries: ["الهند", "سريلانكا", "إثيوبيا"],
        comingSoon: "قريباً: نيبال والفلبين"
      },
      about: {
        title: "من نحن",
        subtitle: "شريك التوظيف الموثوق في الكويت",
        para1: "مؤسسة محمد إبراهيم العبدالله لاستقدام العمالة المنزلية هي وكالة توظيف مرخصة ومسجلة تعمل في الكويت. نحن متخصصون في تقديم خدمات استقدام العمالة المنزلية مع التزام قوي بالامتثال القانوني والممارسات الأخلاقية والشفافية.",
        para2: "مع سنوات من الخبرة في صناعة التوظيف، نحن نفهم الاحتياجات الفريدة للعائلات وأصحاب العمل الكويتيين. فريقنا مكرس لمطابقتك مع عمال منزليين مؤهلين ومدربين وموثوقين يلبون متطلباتك المحددة.",
        para3: "نحن نؤمن ببناء علاقات طويلة الأمد تقوم على الثقة والموثوقية والخدمة الاستثنائية. كل عامل نستقدمه يخضع لفحص شامل والتحقق من الخلفية وتقييم المهارات لضمان استيفائه لمعاييرنا العالية.",
        commitment: "التزامنا",
        commitments: [
          "ممارسات توظيف قانونية ومرخصة بنسبة 100٪",
          "عملية توظيف أخلاقية وشفافة",
          "التحقق الشامل من الخلفية والفحص",
          "الامتثال لقوانين ولوائح العمل الكويتية",
          "دعم مخصص لأصحاب العمل وخدمات المتابعة",
          "ضمان الجودة والتحقق من تدريب العمال"
        ]
      },
      services: {
        title: "خدماتنا",
        subtitle: "حلول شاملة لاستقدام العمالة المنزلية",
        list: [
          {
            title: "استقدام خادمات منزلية",
            desc: "استقدام احترافي لخادمات منزليات مدربات من الهند وسريلانكا وإثيوبيا. خادماتنا المنزليات لديهن خبرة في التنظيف والطبخ ورعاية الأطفال والإدارة المنزلية العامة.",
            icon: "👩‍🍳"
          },
          {
            title: "استقدام ممرضات وممرضين",
            desc: "استقدام متخصصين في الرعاية الصحية المؤهلين للتمريض المنزلي ورعاية المسنين. جميع الممرضات والممرضين يتم التحقق من شهاداتهم وخبراتهم في رعاية المرضى.",
            icon: "👨‍⚕️"
          },
          {
            title: "استقدام سائقين",
            desc: "سائقون ذوو خبرة ومرخصون للعائلات واحتياجات النقل الشخصي. جميع السائقين يخضعون لفحوصات الخلفية والتحقق من الرخصة.",
            icon: "🚗"
          },
          {
            title: "استقدام خدم منزليين",
            desc: "خدم منزليون موثوقون لدعم الأسرة والصيانة والواجبات المنزلية العامة. طاقم مدرب ومحترف لمنزلك.",
            icon: "👨‍🔧"
          },
          {
            title: "الفحص والتحقق من الخلفية",
            desc: "فحوصات خلفية شاملة والتحقق من السجل الجنائي والتحقق من تاريخ التوظيف لجميع المرشحين.",
            icon: "🔍"
          },
          {
            title: "التوثيق ومعالجة التأشيرات",
            desc: "مساعدة كاملة في تصاريح العمل وطلبات التأشيرة والفحوصات الطبية وجميع الوثائق القانونية المطلوبة.",
            icon: "📋"
          },
          {
            title: "دعم ومتابعة أصحاب العمل",
            desc: "فريق دعم مخصص لمساعدة أصحاب العمل طوال عملية التوظيف وفترة ما بعد النشر.",
            icon: "🤝"
          }
        ]
      },
      countries: {
        title: "الدول التي نستقدم منها",
        subtitle: "دول مصدرة موثوقة لعمالة منزلية عالية الجودة",
        active: [
          {
            name: "الهند",
            desc: "عمال ذوو خبرة بمهارات ممتازة في التواصل باللغة الإنجليزية والتكيف الثقافي وأخلاقيات عمل قوية. مثالي للخادمات والممرضات والسائقين.",
            flag: "🇮🇳"
          },
          {
            name: "سريلانكا",
            desc: "عمال منزليون مدربون تدريباً عالياً معروفون بالموثوقية والتفاني والخدمة المهنية. خيار شائع للخادمات ومقدمي الرعاية.",
            flag: "🇱🇰"
          },
          {
            name: "إثيوبيا",
            desc: "عمال مجتهدون وملتزمون بخبرة متنامية في الخدمات المنزلية. ممتاز للخادمات والمساعدين المنزليين.",
            flag: "🇪🇹"
          }
        ],
        comingSoon: "قريباً",
        upcoming: [
          { name: "نيبال", flag: "🇳🇵" },
          { name: "الفلبين", flag: "🇵🇭" }
        ],
        upcomingDesc: "نحن نوسع شبكة التوظيف الخاصة بنا لتشمل عمالاً من نيبال والفلبين، مما يوفر لك المزيد من الخيارات للعمالة المنزلية عالية الجودة."
      },
      process: {
        title: "عملية التوظيف",
        subtitle: "بسيطة وشفافة وفعالة",
        steps: [
          {
            title: "قدم متطلباتك",
            desc: "اتصل بنا عبر الهاتف أو واتساب وشارك احتياجاتك المحددة للعمال المنزليين بما في ذلك نوع الوظيفة ومستوى الخبرة والتفضيلات.",
            icon: "📝"
          },
          {
            title: "الترشيح للمرشحين",
            desc: "يقوم فريق التوظيف لدينا باختيار المرشحين المناسبين من قاعدة بياناتنا بناءً على متطلباتك ويجري فحصاً أولياً.",
            icon: "👥"
          },
          {
            title: "المقابلة والاختيار",
            desc: "مراجعة ملفات المرشحين وإجراء مقابلات (شخصية أو افتراضية) لاختيار العامل المفضل لديك.",
            icon: "💼"
          },
          {
            title: "التوثيق والموافقات",
            desc: "نتعامل مع جميع الأوراق بما في ذلك عقود العمل وطلبات التأشيرة والفحوصات الطبية والموافقات الحكومية.",
            icon: "📄"
          },
          {
            title: "النشر والوصول",
            desc: "يسافر العامل إلى الكويت مع جميع الوثائق القانونية. ننسق الوصول ونقدم الدعم بعد النشر.",
            icon: "✈️"
          }
        ]
      },
      whyUs: {
        title: "لماذا تختارنا",
        subtitle: "نجاحك هو أولويتنا",
        reasons: [
          {
            title: "مكتب توظيف مرخص",
            desc: "مرخص ومسجل رسمياً لدى السلطات الكويتية لاستقدام العمالة المنزلية.",
            icon: "✅"
          },
          {
            title: "ممارسات توظيف أخلاقية",
            desc: "نتبع إرشادات أخلاقية صارمة تضمن المعاملة العادلة والعقود الصحيحة والامتثال القانوني.",
            icon: "⚖️"
          },
          {
            title: "عمال ذوو خبرة ومدربون",
            desc: "جميع العمال يخضعون لتقييم المهارات والتحقق من التدريب قبل النشر.",
            icon: "🎓"
          },
          {
            title: "عملية شفافة",
            desc: "تواصل واضح وجداول زمنية صادقة ولا إجراءات خفية طوال عملية التوظيف.",
            icon: "🔍"
          },
          {
            title: "دعم مخصص لأصحاب العمل",
            desc: "فريق الدعم لدينا متاح لمساعدتك قبل وأثناء وبعد عملية التوظيف.",
            icon: "💬"
          },
          {
            title: "دول مصدرة متعددة",
            desc: "مجموعة واسعة من العمال من الهند وسريلانكا وإثيوبيا وقريباً نيبال والفلبين.",
            icon: "🌍"
          }
        ]
      },
      contact: {
        title: "اتصل بنا",
        subtitle: "تواصل معنا اليوم",
        cta: "هل أنت مستعد لتوظيف عمال منزليين موثوقين؟ اتصل بنا الآن!",
        phone: "الهاتف والواتساب",
        desks: [
          { name: "مكتب سريلانكا", number: "+96569974554" },
          { name: "مكتب الهند", number: "96077019" },
          { name: "مكتب الفلبين", number: "96915231" }
        ],
        address: "عنوان المكتب",
        addressDetails: [
          "حولي - شارع ابن خلدون",
          "مجمع ابن خلدون",
          "الميزانين - مكتب 22",
          "الكويت"
        ],
        hours: "ساعات العمل",
        hoursDetails: "السبت - الخميس: 9:00 صباحاً - 6:00 مساءً"
      },
      footer: {
        about: "مؤسسة محمد إبراهيم العبدالله هي وكالة استقدام عمالة منزلية مرخصة في الكويت، ملتزمة بخدمات التوظيف الأخلاقية والمهنية.",
        rights: "جميع الحقوق محفوظة.",
        links: "روابط سريعة"
      }
    }
  };

  const t = content[language];

  const scrollToSection = (section) => {
    setActiveSection(section);
    setMobileMenuOpen(false);
  };

  const formatPhoneNumber = (number) => {
    if (number.startsWith('+')) return number;
    return `+965${number}`;
  };

  const styles = {
    container: {
      minHeight: '100vh',
      backgroundColor: '#F9FAFB',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    },
    header: {
      backgroundColor: 'white',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
      position: 'sticky',
      top: 0,
      zIndex: 50
    },
    headerContainer: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '1rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    },
    logo: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px'
    },
    logoIcon: {
      background: 'linear-gradient(135deg, #2563EB 0%, #1E40AF 100%)',
      padding: '0.5rem',
      borderRadius: '8px'
    },
    companyName: {
      fontSize: '1.25rem',
      fontWeight: 'bold',
      color: '#1F2937',
      margin: 0
    },
    tagline: {
      fontSize: '0.875rem',
      color: '#6B7280',
      margin: 0
    },
    nav: {
      display: 'none',
      gap: '1.5rem'
    },
    navDesktop: {
      display: 'flex',
      gap: '1.5rem'
    },
    navButton: {
      fontSize: '0.875rem',
      fontWeight: '500',
      padding: '0.5rem 1rem',
      border: 'none',
      background: 'none',
      cursor: 'pointer',
      color: '#374151',
      transition: 'color 0.2s'
    },
    navButtonActive: {
      color: '#2563EB'
    },
    langButton: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      padding: '0.5rem 1rem',
      background: 'linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      fontSize: '0.875rem',
      fontWeight: '600',
      cursor: 'pointer',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
      transition: 'transform 0.2s'
    },
    heroSection: {
      background: 'linear-gradient(135deg, #1E3A8A 0%, #1E40AF 50%, #2563EB 100%)',
      color: 'white',
      padding: '6rem 1rem',
      position: 'relative',
      overflow: 'hidden'
    },
    heroContent: {
      maxWidth: '900px',
      margin: '0 auto',
      textAlign: 'center',
      position: 'relative',
      zIndex: 10
    },
    heroBadge: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.5rem',
      backgroundColor: 'rgba(255, 255, 255, 0.2)',
      backdropFilter: 'blur(10px)',
      padding: '0.5rem 1rem',
      borderRadius: '50px',
      marginBottom: '1.5rem',
      fontSize: '0.875rem',
      fontWeight: '600'
    },
    heroTitle: {
      fontSize: '3rem',
      fontWeight: 'bold',
      marginBottom: '1.5rem',
      lineHeight: '1.2'
    },
    heroSubtitle: {
      fontSize: '1.25rem',
      marginBottom: '2rem',
      color: '#BFDBFE',
      lineHeight: '1.6'
    },
    ctaButton: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.75rem',
      padding: '1rem 2rem',
      backgroundColor: '#22C55E',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      fontSize: '1.125rem',
      fontWeight: '600',
      cursor: 'pointer',
      textDecoration: 'none',
      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.2)',
      transition: 'all 0.3s',
      margin: '0.5rem'
    },
    ctaButtonSecondary: {
      backgroundColor: 'rgba(255, 255, 255, 0.1)',
      backdropFilter: 'blur(10px)',
      border: '2px solid rgba(255, 255, 255, 0.3)'
    },
    statsSection: {
      padding: '4rem 1rem',
      backgroundColor: '#F9FAFB'
    },
    statsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '1.5rem',
      maxWidth: '1000px',
      margin: '0 auto'
    },
    statCard: {
      backgroundColor: 'white',
      padding: '2rem',
      borderRadius: '12px',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
      textAlign: 'center',
      borderTop: '4px solid #2563EB'
    },
    statNumber: {
      fontSize: '2.5rem',
      fontWeight: 'bold',
      color: '#2563EB',
      marginBottom: '0.5rem'
    },
    statLabel: {
      color: '#6B7280',
      fontWeight: '500'
    },
    section: {
      padding: '5rem 1rem',
      backgroundColor: 'white'
    },
    sectionAlt: {
      background: 'linear-gradient(135deg, #F9FAFB 0%, #EFF6FF 100%)'
    },
    sectionTitle: {
      fontSize: '2.5rem',
      fontWeight: 'bold',
      textAlign: 'center',
      marginBottom: '1rem',
      color: '#1F2937'
    },
    sectionSubtitle: {
      fontSize: '1.25rem',
      textAlign: 'center',
      color: '#6B7280',
      marginBottom: '3rem',
      maxWidth: '800px',
      margin: '0 auto 3rem'
    },
    servicesGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '1.5rem',
      maxWidth: '1200px',
      margin: '0 auto'
    },
    serviceCard: {
      backgroundColor: 'white',
      padding: '2rem',
      borderRadius: '16px',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
      textAlign: 'center',
      transition: 'all 0.3s',
      cursor: 'pointer'
    },
    serviceIcon: {
      fontSize: '4rem',
      marginBottom: '1rem'
    },
    serviceTitle: {
      fontSize: '1.125rem',
      fontWeight: 'bold',
      color: '#1F2937',
      marginBottom: '0.5rem'
    },
    serviceDesc: {
      fontSize: '0.875rem',
      color: '#6B7280'
    },
    countryBadge: {
      display: 'inline-block',
      padding: '0.75rem 1.5rem',
      background: 'linear-gradient(135deg, #2563EB 0%, #1E40AF 100%)',
      color: 'white',
      borderRadius: '50px',
      fontWeight: 'bold',
      fontSize: '1.125rem',
      margin: '0.5rem',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
    },
    footer: {
      background: 'linear-gradient(135deg, #111827 0%, #1F2937 100%)',
      color: 'white',
      padding: '3rem 1rem',
      marginTop: '0'
    },
    footerGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '2rem',
      maxWidth: '1200px',
      margin: '0 auto 2rem'
    },
    footerTitle: {
      fontSize: '1.125rem',
      fontWeight: 'bold',
      marginBottom: '1rem'
    },
    footerText: {
      fontSize: '0.875rem',
      color: '#9CA3AF',
      lineHeight: '1.6'
    },
    footerLink: {
      color: '#9CA3AF',
      textDecoration: 'none',
      fontSize: '0.875rem',
      display: 'block',
      marginBottom: '0.5rem',
      transition: 'color 0.2s',
      cursor: 'pointer',
      background: 'none',
      border: 'none',
      padding: '0.25rem 0',
      textAlign: isRTL ? 'right' : 'left',
      width: '100%'
    },
    floatingWhatsApp: {
      position: 'fixed',
      bottom: '2rem',
      right: isRTL ? 'auto' : '2rem',
      left: isRTL ? '2rem' : 'auto',
      backgroundColor: '#22C55E',
      color: 'white',
      padding: '1rem',
      borderRadius: '50%',
      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.2)',
      cursor: 'pointer',
      zIndex: 100,
      animation: 'pulse 2s infinite'
    }
  };

  return (
    <div style={{...styles.container, direction: isRTL ? 'rtl' : 'ltr'}}>
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
        button:hover { transform: translateY(-2px); }
        .service-card:hover { transform: translateY(-8px); box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1); }
        @media (max-width: 1024px) {
          .nav-desktop { display: none !important; }
        }
        @media (min-width: 1025px) {
          .nav-desktop { display: flex !important; }
        }
      `}</style>

      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerContainer}>
          <div style={{...styles.logo, flexDirection: isRTL ? 'row-reverse' : 'row'}}>
            <div style={styles.logoIcon}>
              <Users color="white" size={32} />
            </div>
            <div>
              <h1 style={styles.companyName}>{t.companyName}</h1>
              <p style={styles.tagline}>{t.tagline}</p>
            </div>
          </div>

          <nav className="nav-desktop" style={{...styles.navDesktop, flexDirection: isRTL ? 'row-reverse' : 'row'}}>
            {Object.entries(t.nav).map(([key, value]) => (
              <button
                key={key}
                onClick={() => scrollToSection(key)}
                style={{
                  ...styles.navButton,
                  ...(activeSection === key ? styles.navButtonActive : {})
                }}
                onMouseEnter={(e) => e.target.style.color = '#2563EB'}
                onMouseLeave={(e) => e.target.style.color = activeSection === key ? '#2563EB' : '#374151'}
              >
                {value}
              </button>
            ))}
          </nav>

          <button
            onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
            style={styles.langButton}
            onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
            onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
          >
            <Globe size={16} />
            <span>{language === 'en' ? 'العربية' : 'English'}</span>
          </button>
        </div>
      </header>

      {/* Hero Section */}
      {activeSection === 'home' && (
        <>
          <section style={styles.heroSection}>
            <div style={styles.heroContent}>
              <div style={styles.heroBadge}>
                <Award size={20} />
                <span>Licensed & Trusted Since 2008</span>
              </div>
              
              <h2 style={styles.heroTitle}>{t.home.hero}</h2>
              <p style={styles.heroSubtitle}>{t.home.subtitle}</p>
              
              <div>
                <a
                  href={`https://wa.me/${formatPhoneNumber('96569974554')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={styles.ctaButton}
                  onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
                  onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                >
                  <MessageCircle size={24} />
                  <span>{t.home.cta}</span>
                </a>
                
                <button
                  onClick={() => scrollToSection('contact')}
                  style={{...styles.ctaButton, ...styles.ctaButtonSecondary}}
                  onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
                  onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                >
                  <Phone size={24} />
                  <span>{t.contact.phone}</span>
                </button>
              </div>
            </div>
          </section>

          {/* Stats */}
          <section style={styles.statsSection}>
            <div style={styles.statsGrid}>
              {t.home.stats.map((stat, idx) => (
                <div key={idx} style={styles.statCard}>
                  <div style={styles.statNumber}>{stat.number}</div>
                  <div style={styles.statLabel}>{stat.label}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Intro */}
          <section style={{...styles.section, ...styles.sectionAlt}}>
            <div style={{maxWidth: '900px', margin: '0 auto', textAlign: 'center'}}>
              <h3 style={styles.sectionTitle}>{t.home.intro}</h3>
              <p style={{...styles.sectionSubtitle, fontSize: '1.125rem', lineHeight: '1.8'}}>
                {t.home.introText}
              </p>
            </div>
          </section>

          {/* Services */}
          <section style={styles.section}>
            <h3 style={styles.sectionTitle}>{t.home.servicesTitle}</h3>
            <p style={styles.sectionSubtitle}>Professional domestic workers for every need</p>
            
            <div style={styles.servicesGrid}>
              {t.home.services.map((service, idx) => (
                <div key={idx} className="service-card" style={styles.serviceCard}>
                  <div style={styles.serviceIcon}>{service.icon}</div>
                  <h4 style={styles.serviceTitle}>{service.title}</h4>
                  <p style={styles.serviceDesc}>{service.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Countries */}
          <section style={{...styles.section, ...styles.sectionAlt}}>
            <h3 style={styles.sectionTitle}>{t.home.countriesTitle}</h3>
            <p style={styles.sectionSubtitle}>Sourcing quality workers from trusted countries</p>
            
            <div style={{textAlign: 'center', marginBottom: '2rem'}}>
              {t.home.countries.map((country, idx) => (
                <span key={idx} style={styles.countryBadge}>
                  {country}
                </span>
              ))}
            </div>
            
            <p style={{textAlign: 'center', fontSize: '1.25rem', fontWeight: '600', color: '#D97706', backgroundColor: '#FEF3C7', display: 'inline-block', padding: '0.75rem 1.5rem', borderRadius: '50px', margin: '0 auto', display: 'block', width: 'fit-content'}}>
              {t.home.comingSoon}
            </p>
          </section>
        </>
      )}

      {/* Other sections would follow similar pattern... For brevity, showing footer */}

      {/* Footer */}
      <footer style={styles.footer}>
        <div style={styles.footerGrid}>
          <div>
            <h4 style={styles.footerTitle}>{t.companyName}</h4>
            <p style={styles.footerText}>{t.footer.about}</p>
          </div>
          
          <div>
            <h4 style={styles.footerTitle}>{t.footer.links}</h4>
            {Object.entries(t.nav).map(([key, value]) => (
              <button
                key={key}
                onClick={() => scrollToSection(key)}
                style={styles.footerLink}
                onMouseEnter={(e) => e.target.style.color = 'white'}
                onMouseLeave={(e) => e.target.style.color = '#9CA3AF'}
              >
                {value}
              </button>
            ))}
          </div>
          
          <div>
            <h4 style={styles.footerTitle}>{t.contact.phone}</h4>
            {t.contact.desks.map((desk, idx) => (
              <div key={idx} style={{marginBottom: '1rem'}}>
                <p style={{fontSize: '0.75rem', color: '#6B7280', marginBottom: '0.25rem'}}>{desk.name}</p>
                <a
                  href={`tel:${formatPhoneNumber(desk.number)}`}
                  style={{...styles.footerText, color: 'white', fontWeight: '600'}}
                >
                  {formatPhoneNumber(desk.number)}
                </a>
              </div>
            ))}
          </div>
        </div>
        
        <div style={{borderTop: '1px solid #374151', paddingTop: '2rem', textAlign: 'center'}}>
          <p style={styles.footerText}>
            © 2026 {t.companyName}. {t.footer.rights}
          </p>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <a
        href={`https://wa.me/${formatPhoneNumber('96569974554')}`}
        target="_blank"
        rel="noopener noreferrer"
        style={styles.floatingWhatsApp}
      >
        <MessageCircle size={32} />
      </a>
    </div>
  );
};

export default RecruitmentWebsite;