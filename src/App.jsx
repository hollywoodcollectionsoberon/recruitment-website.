import React, { useState } from 'react';
import { Globe, Phone, MessageCircle, Users, FileCheck, Shield, MapPin, Clock, CheckCircle, ChevronDown, Menu, X, Award, TrendingUp, Star, Heart } from 'lucide-react';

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

  return (
    <div className={`min-h-screen bg-gray-50 ${isRTL ? 'rtl' : 'ltr'}`} dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center space-x-3" style={isRTL ? {flexDirection: 'row-reverse', gap: '12px'} : {}}>
              <div className="bg-gradient-to-br from-blue-600 to-blue-800 p-2 rounded-lg">
                <Users className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-lg md:text-xl font-bold text-gray-800">{t.companyName}</h1>
                <p className="text-xs md:text-sm text-gray-600">{t.tagline}</p>
              </div>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden lg:flex space-x-6" style={isRTL ? {flexDirection: 'row-reverse', gap: '24px'} : {}}>
              {Object.entries(t.nav).map(([key, value]) => (
                <button
                  key={key}
                  onClick={() => scrollToSection(key)}
                  className={`text-sm font-medium transition-colors ${
                    activeSection === key ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'
                  }`}
                >
                  {value}
                </button>
              ))}
            </nav>

            <div className="flex items-center space-x-4" style={isRTL ? {flexDirection: 'row-reverse', gap: '16px'} : {}}>
              <button
                onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
                className="flex items-center space-x-2 px-3 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all text-sm shadow-md"
                style={isRTL ? {flexDirection: 'row-reverse', gap: '8px'} : {}}
              >
                <Globe className="w-4 h-4" />
                <span>{language === 'en' ? 'العربية' : 'English'}</span>
              </button>
              
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden text-gray-700"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <nav className="lg:hidden pb-4 border-t pt-4">
              {Object.entries(t.nav).map(([key, value]) => (
                <button
                  key={key}
                  onClick={() => scrollToSection(key)}
                  className={`block w-full text-${isRTL ? 'right' : 'left'} py-2 px-4 text-sm font-medium transition-colors ${
                    activeSection === key ? 'text-blue-600 bg-blue-50' : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {value}
                </button>
              ))}
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section with Background */}
      {activeSection === 'home' && (
        <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600 text-white py-24 overflow-hidden">
          {/* Decorative Background Elements */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full filter blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full filter blur-3xl"></div>
          </div>
          
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
                <Award className="w-5 h-5 mr-2" />
                <span className="text-sm font-semibold">Licensed & Trusted Since 2008</span>
              </div>
              
              <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">{t.home.hero}</h2>
              <p className="text-xl md:text-2xl mb-8 text-blue-100 leading-relaxed">{t.home.subtitle}</p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <a
                  href={`https://wa.me/${formatPhoneNumber('96569974554')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-3 bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all shadow-xl hover:shadow-2xl transform hover:scale-105"
                  style={isRTL ? {flexDirection: 'row-reverse', gap: '12px'} : {}}
                >
                  <MessageCircle className="w-6 h-6" />
                  <span>{t.home.cta}</span>
                </a>
                
                <button
                  onClick={() => scrollToSection('contact')}
                  className="inline-flex items-center space-x-3 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white border-2 border-white/30 px-8 py-4 rounded-lg text-lg font-semibold transition-all"
                  style={isRTL ? {flexDirection: 'row-reverse', gap: '12px'} : {}}
                >
                  <Phone className="w-6 h-6" />
                  <span>{t.contact.phone}</span>
                </button>
              </div>
            </div>
          </div>
          
          {/* Wave Shape Divider */}
          <div className="absolute bottom-0 left-0 w-full">
            <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 80C1200 80 1320 70 1380 65L1440 60V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="#F9FAFB"/>
            </svg>
          </div>
        </section>
      )}

      {/* Stats Section */}
      {activeSection === 'home' && (
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
              {t.home.stats.map((stat, idx) => (
                <div key={idx} className="bg-white p-6 rounded-xl shadow-lg text-center hover:shadow-xl transition-shadow border-t-4 border-blue-600">
                  <div className="text-4xl font-bold text-blue-600 mb-2">{stat.number}</div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Introduction with Image Background */}
      {activeSection === 'home' && (
        <section className="py-20 bg-white relative">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-transparent opacity-60"></div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <div className="inline-flex items-center bg-blue-100 px-4 py-2 rounded-full mb-4">
                  <Shield className="w-5 h-5 text-blue-600 mr-2" />
                  <span className="text-blue-800 font-semibold">Trusted & Reliable</span>
                </div>
                <h3 className="text-4xl font-bold text-gray-800 mb-4">{t.home.intro}</h3>
                <p className="text-xl text-gray-600 leading-relaxed">{t.home.introText}</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Services Overview with Icons */}
      {activeSection === 'home' && (
        <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
          <div className="container mx-auto px-4">
            <h3 className="text-4xl font-bold text-gray-800 mb-4 text-center">{t.home.servicesTitle}</h3>
            <p className="text-center text-gray-600 mb-12 text-lg">Professional domestic workers for every need</p>
            
            <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6 max-w-6xl mx-auto">
              {t.home.services.map((service, idx) => (
                <div key={idx} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 text-center group">
                  <div className="text-6xl mb-4 transform group-hover:scale-110 transition-transform">{service.icon}</div>
                  <h4 className="text-lg font-bold text-gray-800 mb-2">{service.title}</h4>
                  <p className="text-sm text-gray-600">{service.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Countries with Flags */}
      {activeSection === 'home' && (
        <section className="py-20 bg-white relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-transparent via-green-50 to-transparent opacity-50"></div>
          <div className="container mx-auto px-4 relative z-10">
            <h3 className="text-4xl font-bold text-gray-800 mb-4 text-center">{t.home.countriesTitle}</h3>
            <p className="text-center text-gray-600 mb-12 text-lg">Sourcing quality workers from trusted countries</p>
            
            <div className="flex flex-wrap justify-center gap-6 max-w-3xl mx-auto mb-8">
              {t.home.countries.map((country, idx) => (
                <div key={idx} className="bg-gradient-to-br from-blue-600 to-blue-800 text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all">
                  {country}
                </div>
              ))}
            </div>
            <p className="text-center text-gray-600 text-xl font-semibold bg-yellow-50 inline-block px-6 py-3 rounded-full mx-auto block w-fit">{t.home.comingSoon}</p>
          </div>
        </section>
      )}

      {/* About Us with Background Pattern */}
      {activeSection === 'about' && (
        <section className="py-20 bg-gradient-to-br from-blue-900 to-blue-700 text-white relative overflow-hidden">
          {/* Decorative Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 left-10 w-64 h-64 border-4 border-white rounded-full"></div>
            <div className="absolute bottom-10 right-10 w-96 h-96 border-4 border-white rounded-full"></div>
          </div>
          
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-5xl font-bold mb-4 text-center">{t.about.title}</h2>
              <p className="text-2xl text-blue-200 mb-12 text-center font-semibold">{t.about.subtitle}</p>
              
              <div className="space-y-6 mb-12 bg-white/10 backdrop-blur-sm p-8 rounded-2xl">
                <p className="text-lg leading-relaxed">{t.about.para1}</p>
                <p className="text-lg leading-relaxed">{t.about.para2}</p>
                <p className="text-lg leading-relaxed">{t.about.para3}</p>
              </div>

              <div className="bg-white text-gray-800 p-10 rounded-2xl shadow-2xl">
                <h3 className="text-3xl font-bold mb-8 flex items-center justify-center" style={isRTL ? {flexDirection: 'row-reverse'} : {}}>
                  <Shield className={`w-8 h-8 text-blue-600 ${isRTL ? 'mr-0 ml-3' : 'mr-3'}`} />
                  {t.about.commitment}
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {t.about.commitments.map((item, idx) => (
                    <div key={idx} className="flex items-start bg-blue-50 p-4 rounded-lg" style={isRTL ? {flexDirection: 'row-reverse', textAlign: 'right'} : {}}>
                      <CheckCircle className={`w-6 h-6 text-green-600 ${isRTL ? 'mr-0 ml-3' : 'mr-3'} flex-shrink-0 mt-0.5`} />
                      <span className="text-gray-700 font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Services Page with Enhanced Design */}
      {activeSection === 'services' && (
        <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-5xl font-bold text-gray-800 mb-4 text-center">{t.services.title}</h2>
              <p className="text-2xl text-blue-600 mb-16 text-center font-semibold">{t.services.subtitle}</p>
              
              <div className="grid md:grid-cols-2 gap-8">
                {t.services.list.map((service, idx) => (
                  <div key={idx} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-1 border-l-4 border-blue-600" style={isRTL ? {borderLeft: 'none', borderRight: '4px solid #2563eb'} : {}}>
                    <div className="flex items-start mb-4" style={isRTL ? {flexDirection: 'row-reverse'} : {}}>
                      <div className="text-5xl mr-4">{service.icon}</div>
                      <h3 className="text-2xl font-bold text-gray-800">{service.title}</h3>
                    </div>
                    <p className="text-gray-600 leading-relaxed">{service.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Countries Page with Flags */}
      {activeSection === 'countries' && (
        <section className="py-20 bg-gradient-to-br from-green-50 via-blue-50 to-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-5xl font-bold text-gray-800 mb-4 text-center">{t.countries.title}</h2>
              <p className="text-2xl text-blue-600 mb-16 text-center font-semibold">{t.countries.subtitle}</p>
              
              <div className="grid md:grid-cols-3 gap-8 mb-16">
                {t.countries.active.map((country, idx) => (
                  <div key={idx} className="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-2 border-t-4 border-green-600">
                    <div className="text-7xl text-center mb-6">{country.flag}</div>
                    <h3 className="text-3xl font-bold text-gray-800 mb-4 text-center">{country.name}</h3>
                    <p className="text-gray-600 leading-relaxed text-center">{country.desc}</p>
                  </div>
                ))}
              </div>

              <div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-10 rounded-2xl shadow-lg border-2 border-dashed border-orange-300">
                <h3 className="text-3xl font-bold text-gray-800 mb-6 text-center">{t.countries.comingSoon}</h3>
                <div className="flex flex-wrap justify-center gap-6 mb-6">
                  {t.countries.upcoming.map((country, idx) => (
                    <div key={idx} className="bg-white px-8 py-4 rounded-full font-bold text-xl text-gray-700 shadow-md">
                      <span className="text-4xl mr-3">{country.flag}</span>
                      {country.name}
                    </div>
                  ))}
                </div>
                <p className="text-gray-700 text-center text-lg">{t.countries.upcomingDesc}</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Process Page with Icons */}
      {activeSection === 'process' && (
        <section className="py-20 bg-gradient-to-br from-blue-50 to-white">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <h2 className="text-5xl font-bold text-gray-800 mb-4 text-center">{t.process.title}</h2>
              <p className="text-2xl text-blue-600 mb-16 text-center font-semibold">{t.process.subtitle}</p>
              
              <div className="relative">
                {/* Connecting Line */}
                <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-600 to-green-600"></div>
                
                <div className="space-y-12">
                  {t.process.steps.map((step, idx) => (
                    <div key={idx} className={`flex items-center gap-8 ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`} style={isRTL ? {flexDirection: idx % 2 === 0 ? 'row-reverse' : 'row'} : {}}>
                      <div className="flex-1 bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all">
                        <div className="flex items-start gap-4" style={isRTL ? {flexDirection: 'row-reverse', textAlign: 'right'} : {}}>
                          <div className="text-5xl">{step.icon}</div>
                          <div>
                            <h3 className="text-2xl font-bold text-gray-800 mb-3">{step.title}</h3>
                            <p className="text-gray-600 leading-relaxed">{step.desc}</p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-800 text-white rounded-full flex items-center justify-center font-bold text-2xl shadow-xl z-10">
                        {idx + 1}
                      </div>
                      
                      <div className="flex-1 hidden md:block"></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Why Choose Us with Icons */}
      {activeSection === 'whyUs' && (
        <section className="py-20 bg-gradient-to-br from-green-50 via-blue-50 to-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-5xl font-bold text-gray-800 mb-4 text-center">{t.whyUs.title}</h2>
              <p className="text-2xl text-blue-600 mb-16 text-center font-semibold">{t.whyUs.subtitle}</p>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {t.whyUs.reasons.map((reason, idx) => (
                  <div key={idx} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 border-t-4 border-green-600">
                    <div className="text-6xl mb-6 text-center">{reason.icon}</div>
                    <h3 className="text-xl font-bold text-gray-800 mb-3 text-center">{reason.title}</h3>
                    <p className="text-gray-600 leading-relaxed text-center">{reason.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Contact Page with Enhanced Design */}
      {activeSection === 'contact' && (
        <section className="py-20 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600 text-white relative overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full filter blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full filter blur-3xl"></div>
          </div>
          
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-5xl mx-auto">
              <h2 className="text-5xl font-bold mb-4 text-center">{t.contact.title}</h2>
              <p className="text-2xl text-blue-200 mb-8 text-center font-semibold">{t.contact.subtitle}</p>
              
              <div className="bg-green-500 p-8 mb-16 rounded-2xl shadow-2xl text-center">
                <p className="text-2xl font-bold">{t.contact.cta}</p>
              </div>

              {/* Contact Cards */}
              <div className="grid md:grid-cols-2 gap-8 mb-16">
                {/* Phone Numbers */}
                <div className="bg-white/10 backdrop-blur-sm p-10 rounded-2xl shadow-2xl border border-white/20">
                  <h3 className="text-3xl font-bold mb-8 flex items-center justify-center" style={isRTL ? {flexDirection: 'row-reverse'} : {}}>
                    <Phone className={`w-8 h-8 ${isRTL ? 'mr-0 ml-3' : 'mr-3'}`} />
                    {t.contact.phone}
                  </h3>
                  <div className="space-y-6">
                    {t.contact.desks.map((desk, idx) => (
                      <div key={idx} className="bg-white/5 p-6 rounded-xl border border-white/20">
                        <p className="text-sm text-blue-200 mb-3 font-semibold">{desk.name}</p>
                        <div className="flex gap-3" style={isRTL ? {flexDirection: 'row-reverse'} : {}}>
                          <a
                            href={`tel:${formatPhoneNumber(desk.number)}`}
                            className="flex-1 bg-white text-blue-900 hover:bg-blue-50 px-6 py-3 rounded-lg text-center font-bold transition-all flex items-center justify-center shadow-lg"
                          >
                            <Phone className={`w-5 h-5 ${isRTL ? 'mr-0 ml-2' : 'mr-2'}`} />
                            {formatPhoneNumber(desk.number)}
                          </a>
                          <a
                            href={`https://wa.me/${formatPhoneNumber(desk.number)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-bold transition-all flex items-center justify-center shadow-lg"
                          >
                            <MessageCircle className="w-6 h-6" />
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Address */}
                <div className="bg-white/10 backdrop-blur-sm p-10 rounded-2xl shadow-2xl border border-white/20">
                  <h3 className="text-3xl font-bold mb-8 flex items-center justify-center" style={isRTL ? {flexDirection: 'row-reverse'} : {}}>
                    <MapPin className={`w-8 h-8 ${isRTL ? 'mr-0 ml-3' : 'mr-3'}`} />
                    {t.contact.address}
                  </h3>
                  <div className="space-y-3 mb-8 bg-white/5 p-6 rounded-xl">
                    {t.contact.addressDetails.map((line, idx) => (
                      <p key={idx} className="text-lg">{line}</p>
                    ))}
                  </div>
                  
                  <div className="bg-white/5 p-6 rounded-xl">
                    <h4 className="text-xl font-bold mb-4 flex items-center justify-center" style={isRTL ? {flexDirection: 'row-reverse'} : {}}>
                      <Clock className={`w-6 h-6 ${isRTL ? 'mr-0 ml-2' : 'mr-2'}`} />
                      {t.contact.hours}
                    </h4>
                    <p className="text-lg text-center">{t.contact.hoursDetails}</p>
                  </div>
                </div>
              </div>

              {/* CTA Button */}
              <div className="text-center">
                <a
                  href={`https://wa.me/${formatPhoneNumber('96569974554')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-3 bg-green-500 hover:bg-green-600 text-white px-12 py-5 rounded-2xl text-2xl font-bold transition-all shadow-2xl hover:shadow-3xl transform hover:scale-105"
                  style={isRTL ? {flexDirection: 'row-reverse', gap: '12px'} : {}}
                >
                  <MessageCircle className="w-8 h-8" />
                  <span>{t.home.cta}</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Footer with Gradient */}
      <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div>
              <div className="flex items-center space-x-3 mb-6" style={isRTL ? {flexDirection: 'row-reverse', gap: '12px'} : {}}>
                <div className="bg-gradient-to-br from-blue-600 to-blue-800 p-2 rounded-lg">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">{t.companyName}</h3>
                  <p className="text-sm text-gray-400">{t.tagline}</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">{t.footer.about}</p>
            </div>
            
            <div>
              <h4 className="text-xl font-bold mb-6 flex items-center" style={isRTL ? {flexDirection: 'row-reverse'} : {}}>
                <Star className={`w-6 h-6 text-yellow-400 ${isRTL ? 'mr-0 ml-2' : 'mr-2'}`} />
                {t.footer.links}
              </h4>
              <ul className="space-y-3">
                {Object.entries(t.nav).map(([key, value]) => (
                  <li key={key}>
                    <button
                      onClick={() => scrollToSection(key)}
                      className="text-gray-400 hover:text-white transition-colors flex items-center" style={isRTL ? {flexDirection: 'row-reverse'} : {}}
                    >
                      <ChevronDown className={`w-4 h-4 transform -rotate-90 ${isRTL ? 'mr-0 ml-2' : 'mr-2'}`} />
                      {value}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="text-xl font-bold mb-6 flex items-center" style={isRTL ? {flexDirection: 'row-reverse'} : {}}>
                <Phone className={`w-6 h-6 text-green-400 ${isRTL ? 'mr-0 ml-2' : 'mr-2'}`} />
                {t.contact.phone}
              </h4>
              <div className="space-y-4">
                {t.contact.desks.map((desk, idx) => (
                  <div key={idx} className="bg-white/5 p-4 rounded-lg">
                    <p className="text-xs text-gray-500 mb-2">{desk.name}</p>
                    <a
                      href={`tel:${formatPhoneNumber(desk.number)}`}
                      className="text-white hover:text-blue-400 transition-colors font-semibold"
                    >
                      {formatPhoneNumber(desk.number)}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-700 pt-8 text-center">
            <p className="text-gray-400">
              © 2026 {t.companyName}. {t.footer.rights}
            </p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={`https://wa.me/${formatPhoneNumber('96569974554')}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl hover:shadow-3xl transition-all transform hover:scale-110 z-50 animate-pulse"
        style={isRTL ? {right: 'auto', left: '2rem'} : {}}
      >
        <MessageCircle className="w-8 h-8" />
      </a>
    </div>
  );
};

export default RecruitmentWebsite;