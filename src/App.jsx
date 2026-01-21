import React, { useState } from 'react';
import { Globe, Phone, MessageCircle, Users, FileCheck, Shield, MapPin, Clock, CheckCircle, ChevronDown, Menu, X } from 'lucide-react';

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
          { title: "Housemaids", desc: "Trained and experienced domestic helpers" },
          { title: "Nurses", desc: "Female & Male healthcare professionals" },
          { title: "Drivers", desc: "Experienced and licensed drivers" },
          { title: "Houseboys", desc: "Reliable domestic support staff" },
          { title: "Domestic Helpers", desc: "Multi-skilled household workers" }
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
            desc: "Professional recruitment of trained housemaids from India, Sri Lanka, and Ethiopia. Our housemaids are experienced in cleaning, cooking, childcare, and general household management."
          },
          {
            title: "Nurse Recruitment (Female & Male)",
            desc: "Recruitment of qualified healthcare professionals for home nursing and elderly care. All nurses are verified for certifications and experience in patient care."
          },
          {
            title: "Driver Recruitment",
            desc: "Experienced and licensed drivers for families and personal transportation needs. All drivers undergo background checks and license verification."
          },
          {
            title: "Houseboy Recruitment",
            desc: "Reliable houseboys for household support, maintenance, and general domestic duties. Trained and professional staff for your home."
          },
          {
            title: "Screening & Background Verification",
            desc: "Comprehensive background checks, criminal record verification, and employment history validation for all candidates."
          },
          {
            title: "Documentation & Visa Processing",
            desc: "Complete assistance with work permits, visa applications, medical examinations, and all required legal documentation."
          },
          {
            title: "Employer Support & Follow-up",
            desc: "Dedicated support team to assist employers throughout the recruitment process and post-deployment period."
          }
        ]
      },
      countries: {
        title: "Countries We Recruit From",
        subtitle: "Trusted Source Countries for Quality Domestic Workers",
        active: [
          {
            name: "India",
            desc: "Experienced workers with excellent English communication skills, cultural adaptability, and strong work ethics. Ideal for housemaids, nurses, and drivers."
          },
          {
            name: "Sri Lanka",
            desc: "Highly trained domestic workers known for reliability, dedication, and professional service. Popular choice for housemaids and caregivers."
          },
          {
            name: "Ethiopia",
            desc: "Hardworking and committed workers with growing expertise in domestic services. Excellent for housemaids and domestic helpers."
          }
        ],
        comingSoon: "Coming Soon",
        upcoming: ["Nepal", "Philippines"],
        upcomingDesc: "We are expanding our recruitment network to include workers from Nepal and the Philippines, providing you with even more options for quality domestic staff."
      },
      process: {
        title: "Recruitment Process",
        subtitle: "Simple, Transparent, and Efficient",
        steps: [
          {
            title: "Submit Your Requirements",
            desc: "Contact us via phone or WhatsApp and share your specific needs for domestic workers including job type, experience level, and preferences."
          },
          {
            title: "Candidate Shortlisting",
            desc: "Our recruitment team selects suitable candidates from our database based on your requirements and conducts preliminary screening."
          },
          {
            title: "Interview & Selection",
            desc: "Review candidate profiles and conduct interviews (in-person or virtual) to select your preferred worker."
          },
          {
            title: "Documentation & Approvals",
            desc: "We handle all paperwork including employment contracts, visa applications, medical examinations, and government approvals."
          },
          {
            title: "Deployment & Arrival",
            desc: "Worker travels to Kuwait with all legal documentation. We coordinate arrival and provide post-deployment support."
          }
        ]
      },
      whyUs: {
        title: "Why Choose Us",
        subtitle: "Your Success is Our Priority",
        reasons: [
          {
            title: "Licensed Recruitment Office",
            desc: "Officially licensed and registered with Kuwait authorities for domestic workers recruitment."
          },
          {
            title: "Ethical Recruitment Practices",
            desc: "We follow strict ethical guidelines ensuring fair treatment, proper contracts, and legal compliance."
          },
          {
            title: "Experienced & Trained Workers",
            desc: "All workers undergo skills assessment and training verification before deployment."
          },
          {
            title: "Transparent Process",
            desc: "Clear communication, honest timelines, and no hidden procedures throughout recruitment."
          },
          {
            title: "Dedicated Employer Support",
            desc: "Our support team is available to assist you before, during, and after the recruitment process."
          },
          {
            title: "Multiple Source Countries",
            desc: "Wide selection of workers from India, Sri Lanka, Ethiopia, and soon Nepal and Philippines."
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
          { title: "خادمات منزلية", desc: "مساعدات منزليات مدربات وذوات خبرة" },
          { title: "ممرضات وممرضين", desc: "متخصصون في الرعاية الصحية" },
          { title: "سائقون", desc: "سائقون ذوو خبرة ومرخصون" },
          { title: "خدم منزليون", desc: "طاقم دعم منزلي موثوق" },
          { title: "مساعدون منزليون", desc: "عمال منزليون متعددو المهارات" }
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
            desc: "استقدام احترافي لخادمات منزليات مدربات من الهند وسريلانكا وإثيوبيا. خادماتنا المنزليات لديهن خبرة في التنظيف والطبخ ورعاية الأطفال والإدارة المنزلية العامة."
          },
          {
            title: "استقدام ممرضات وممرضين",
            desc: "استقدام متخصصين في الرعاية الصحية المؤهلين للتمريض المنزلي ورعاية المسنين. جميع الممرضات والممرضين يتم التحقق من شهاداتهم وخبراتهم في رعاية المرضى."
          },
          {
            title: "استقدام سائقين",
            desc: "سائقون ذوو خبرة ومرخصون للعائلات واحتياجات النقل الشخصي. جميع السائقين يخضعون لفحوصات الخلفية والتحقق من الرخصة."
          },
          {
            title: "استقدام خدم منزليين",
            desc: "خدم منزليون موثوقون لدعم الأسرة والصيانة والواجبات المنزلية العامة. طاقم مدرب ومحترف لمنزلك."
          },
          {
            title: "الفحص والتحقق من الخلفية",
            desc: "فحوصات خلفية شاملة والتحقق من السجل الجنائي والتحقق من تاريخ التوظيف لجميع المرشحين."
          },
          {
            title: "التوثيق ومعالجة التأشيرات",
            desc: "مساعدة كاملة في تصاريح العمل وطلبات التأشيرة والفحوصات الطبية وجميع الوثائق القانونية المطلوبة."
          },
          {
            title: "دعم ومتابعة أصحاب العمل",
            desc: "فريق دعم مخصص لمساعدة أصحاب العمل طوال عملية التوظيف وفترة ما بعد النشر."
          }
        ]
      },
      countries: {
        title: "الدول التي نستقدم منها",
        subtitle: "دول مصدرة موثوقة لعمالة منزلية عالية الجودة",
        active: [
          {
            name: "الهند",
            desc: "عمال ذوو خبرة بمهارات ممتازة في التواصل باللغة الإنجليزية والتكيف الثقافي وأخلاقيات عمل قوية. مثالي للخادمات والممرضات والسائقين."
          },
          {
            name: "سريلانكا",
            desc: "عمال منزليون مدربون تدريباً عالياً معروفون بالموثوقية والتفاني والخدمة المهنية. خيار شائع للخادمات ومقدمي الرعاية."
          },
          {
            name: "إثيوبيا",
            desc: "عمال مجتهدون وملتزمون بخبرة متنامية في الخدمات المنزلية. ممتاز للخادمات والمساعدين المنزليين."
          }
        ],
        comingSoon: "قريباً",
        upcoming: ["نيبال", "الفلبين"],
        upcomingDesc: "نحن نوسع شبكة التوظيف الخاصة بنا لتشمل عمالاً من نيبال والفلبين، مما يوفر لك المزيد من الخيارات للعمالة المنزلية عالية الجودة."
      },
      process: {
        title: "عملية التوظيف",
        subtitle: "بسيطة وشفافة وفعالة",
        steps: [
          {
            title: "قدم متطلباتك",
            desc: "اتصل بنا عبر الهاتف أو واتساب وشارك احتياجاتك المحددة للعمال المنزليين بما في ذلك نوع الوظيفة ومستوى الخبرة والتفضيلات."
          },
          {
            title: "الترشيح للمرشحين",
            desc: "يقوم فريق التوظيف لدينا باختيار المرشحين المناسبين من قاعدة بياناتنا بناءً على متطلباتك ويجري فحصاً أولياً."
          },
          {
            title: "المقابلة والاختيار",
            desc: "مراجعة ملفات المرشحين وإجراء مقابلات (شخصية أو افتراضية) لاختيار العامل المفضل لديك."
          },
          {
            title: "التوثيق والموافقات",
            desc: "نتعامل مع جميع الأوراق بما في ذلك عقود العمل وطلبات التأشيرة والفحوصات الطبية والموافقات الحكومية."
          },
          {
            title: "النشر والوصول",
            desc: "يسافر العامل إلى الكويت مع جميع الوثائق القانونية. ننسق الوصول ونقدم الدعم بعد النشر."
          }
        ]
      },
      whyUs: {
        title: "لماذا تختارنا",
        subtitle: "نجاحك هو أولويتنا",
        reasons: [
          {
            title: "مكتب توظيف مرخص",
            desc: "مرخص ومسجل رسمياً لدى السلطات الكويتية لاستقدام العمالة المنزلية."
          },
          {
            title: "ممارسات توظيف أخلاقية",
            desc: "نتبع إرشادات أخلاقية صارمة تضمن المعاملة العادلة والعقود الصحيحة والامتثال القانوني."
          },
          {
            title: "عمال ذوو خبرة ومدربون",
            desc: "جميع العمال يخضعون لتقييم المهارات والتحقق من التدريب قبل النشر."
          },
          {
            title: "عملية شفافة",
            desc: "تواصل واضح وجداول زمنية صادقة ولا إجراءات خفية طوال عملية التوظيف."
          },
          {
            title: "دعم مخصص لأصحاب العمل",
            desc: "فريق الدعم لدينا متاح لمساعدتك قبل وأثناء وبعد عملية التوظيف."
          },
          {
            title: "دول مصدرة متعددة",
            desc: "مجموعة واسعة من العمال من الهند وسريلانكا وإثيوبيا وقريباً نيبال والفلبين."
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
              <Users className="w-8 h-8 text-blue-600" />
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
                className="flex items-center space-x-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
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

      {/* Hero Section */}
      {activeSection === 'home' && (
        <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">{t.home.hero}</h2>
              <p className="text-xl mb-8 text-blue-100">{t.home.subtitle}</p>
              <a
                href={`https://wa.me/${formatPhoneNumber('96569974554')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-3 bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors shadow-lg"
                style={isRTL ? {flexDirection: 'row-reverse', gap: '12px'} : {}}
              >
                <MessageCircle className="w-6 h-6" />
                <span>{t.home.cta}</span>
              </a>
            </div>
          </div>
        </section>
      )}

      {/* Introduction */}
      {activeSection === 'home' && (
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h3 className="text-3xl font-bold text-gray-800 mb-4 text-center">{t.home.intro}</h3>
              <p className="text-lg text-gray-600 text-center leading-relaxed">{t.home.introText}</p>
            </div>
          </div>
        </section>
      )}

      {/* Services Overview */}
      {activeSection === 'home' && (
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <h3 className="text-3xl font-bold text-gray-800 mb-12 text-center">{t.home.servicesTitle}</h3>
            <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6 max-w-6xl mx-auto">
              {t.home.services.map((service, idx) => (
                <div key={idx} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow text-center">
                  <Users className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                  <h4 className="text-lg font-semibold text-gray-800 mb-2">{service.title}</h4>
                  <p className="text-sm text-gray-600">{service.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Countries */}
      {activeSection === 'home' && (
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <h3 className="text-3xl font-bold text-gray-800 mb-12 text-center">{t.home.countriesTitle}</h3>
            <div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto mb-6">
              {t.home.countries.map((country, idx) => (
                <div key={idx} className="bg-blue-100 text-blue-800 px-6 py-3 rounded-full font-semibold">
                  {country}
                </div>
              ))}
            </div>
            <p className="text-center text-gray-600 text-lg font-medium">{t.home.comingSoon}</p>
          </div>
        </section>
      )}

      {/* About Us */}
      {activeSection === 'about' && (
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl font-bold text-gray-800 mb-4 text-center">{t.about.title}</h2>
              <p className="text-xl text-blue-600 mb-8 text-center font-semibold">{t.about.subtitle}</p>
              
              <div className="space-y-6 mb-12">
                <p className="text-lg text-gray-700 leading-relaxed">{t.about.para1}</p>
                <p className="text-lg text-gray-700 leading-relaxed">{t.about.para2}</p>
                <p className="text-lg text-gray-700 leading-relaxed">{t.about.para3}</p>
              </div>

              <div className="bg-blue-50 p-8 rounded-lg">
                <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center" style={isRTL ? {flexDirection: 'row-reverse'} : {}}>
                  <Shield className={`w-7 h-7 text-blue-600 ${isRTL ? 'mr-0 ml-3' : 'mr-3'}`} />
                  {t.about.commitment}
                </h3>
                <ul className="space-y-3">
                  {t.about.commitments.map((item, idx) => (
                    <li key={idx} className="flex items-start" style={isRTL ? {flexDirection: 'row-reverse', textAlign: 'right'} : {}}>
                      <CheckCircle className={`w-6 h-6 text-green-600 ${isRTL ? 'mr-0 ml-3' : 'mr-3'} flex-shrink-0 mt-0.5`} />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Services Page */}
      {activeSection === 'services' && (
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <h2 className="text-4xl font-bold text-gray-800 mb-4 text-center">{t.services.title}</h2>
              <p className="text-xl text-blue-600 mb-12 text-center font-semibold">{t.services.subtitle}</p>
              
              <div className="space-y-6">
                {t.services.list.map((service, idx) => (
                  <div key={idx} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                    <h3 className="text-xl font-bold text-gray-800 mb-3 flex items-center" style={isRTL ? {flexDirection: 'row-reverse'} : {}}>
                      <FileCheck className={`w-6 h-6 text-blue-600 ${isRTL ? 'mr-0 ml-3' : 'mr-3'}`} />
                      {service.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">{service.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Countries Page */}
      {activeSection === 'countries' && (
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <h2 className="text-4xl font-bold text-gray-800 mb-4 text-center">{t.countries.title}</h2>
              <p className="text-xl text-blue-600 mb-12 text-center font-semibold">{t.countries.subtitle}</p>
              
              <div className="grid md:grid-cols-3 gap-8 mb-12">
                {t.countries.active.map((country, idx) => (
                  <div key={idx} className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-lg shadow-md border-2 border-blue-200">
                    <h3 className="text-2xl font-bold text-blue-800 mb-4 text-center">{country.name}</h3>
                    <p className="text-gray-700 leading-relaxed">{country.desc}</p>
                  </div>
                ))}
              </div>

              <div className="bg-gray-100 p-8 rounded-lg">
                <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">{t.countries.comingSoon}</h3>
                <div className="flex flex-wrap justify-center gap-4 mb-4">
                  {t.countries.upcoming.map((country, idx) => (
                    <div key={idx} className="bg-white border-2 border-dashed border-gray-400 text-gray-700 px-6 py-3 rounded-full font-semibold">
                      {country}
                    </div>
                  ))}
                </div>
                <p className="text-gray-600 text-center">{t.countries.upcomingDesc}</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Process Page */}
      {activeSection === 'process' && (
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl font-bold text-gray-800 mb-4 text-center">{t.process.title}</h2>
              <p className="text-xl text-blue-600 mb-12 text-center font-semibold">{t.process.subtitle}</p>
              
              <div className="space-y-8">
                {t.process.steps.map((step, idx) => (
                  <div key={idx} className="flex items-start bg-white p-6 rounded-lg shadow-md" style={isRTL ? {flexDirection: 'row-reverse'} : {}}>
                    <div className={`flex-shrink-0 w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg ${isRTL ? 'mr-0 ml-6' : 'mr-6'}`}>
                      {idx + 1}
                    </div>
                    <div style={isRTL ? {textAlign: 'right'} : {}}>
                      <h3 className="text-xl font-bold text-gray-800 mb-2">{step.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Why Choose Us */}
      {activeSection === 'whyUs' && (
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <h2 className="text-4xl font-bold text-gray-800 mb-4 text-center">{t.whyUs.title}</h2>
              <p className="text-xl text-blue-600 mb-12 text-center font-semibold">{t.whyUs.subtitle}</p>
              
              <div className="grid md:grid-cols-2 gap-6">
                {t.whyUs.reasons.map((reason, idx) => (
                  <div key={idx} className="bg-gradient-to-br from-green-50 to-white p-6 rounded-lg shadow-md border-l-4 border-green-500" style={isRTL ? {borderLeft: 'none', borderRight: '4px solid #22c55e'} : {}}>
                    <h3 className="text-xl font-bold text-gray-800 mb-3 flex items-center" style={isRTL ? {flexDirection: 'row-reverse'} : {}}>
                      <CheckCircle className={`w-6 h-6 text-green-600 ${isRTL ? 'mr-0 ml-3' : 'mr-3'}`} />
                      {reason.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">{reason.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Contact Page */}
      {activeSection === 'contact' && (
        <section className="py-16 bg-gradient-to-br from-blue-50 to-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl font-bold text-gray-800 mb-4 text-center">{t.contact.title}</h2>
              <p className="text-xl text-blue-600 mb-8 text-center font-semibold">{t.contact.subtitle}</p>
              
              <div className="bg-green-100 border-l-4 border-green-600 p-6 mb-12 rounded" style={isRTL ? {borderLeft: 'none', borderRight: '4px solid #059669'} : {}}>
                <p className="text-lg text-gray-800 font-semibold text-center">{t.contact.cta}</p>
              </div>

              {/* Contact Cards */}
              <div className="grid md:grid-cols-2 gap-8 mb-12">
                {/* Phone Numbers */}
                <div className="bg-white p-8 rounded-lg shadow-lg">
                  <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center" style={isRTL ? {flexDirection: 'row-reverse'} : {}}>
                    <Phone className={`w-7 h-7 text-blue-600 ${isRTL ? 'mr-0 ml-3' : 'mr-3'}`} />
                    {t.contact.phone}
                  </h3>
                  <div className="space-y-4">
                    {t.contact.desks.map((desk, idx) => (
                      <div key={idx} className="border-b pb-4 last:border-b-0">
                        <p className="text-sm text-gray-600 mb-2">{desk.name}</p>
                        <div className="flex space-x-3" style={isRTL ? {flexDirection: 'row-reverse', gap: '12px'} : {}}>
                          <a
                            href={`tel:${formatPhoneNumber(desk.number)}`}
                            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-center font-semibold transition-colors flex items-center justify-center"
                            style={isRTL ? {flexDirection: 'row-reverse'} : {}}
                          >
                            <Phone className={`w-4 h-4 ${isRTL ? 'mr-0 ml-2' : 'mr-2'}`} />
                            {formatPhoneNumber(desk.number)}
                          </a>
                          <a
                            href={`https://wa.me/${formatPhoneNumber(desk.number)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-semibold transition-colors flex items-center justify-center"
                          >
                            <MessageCircle className="w-5 h-5" />
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Address */}
                <div className="bg-white p-8 rounded-lg shadow-lg">
                  <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center" style={isRTL ? {flexDirection: 'row-reverse'} : {}}>
                    <MapPin className={`w-7 h-7 text-blue-600 ${isRTL ? 'mr-0 ml-3' : 'mr-3'}`} />
                    {t.contact.address}
                  </h3>
                  <div className="space-y-2 mb-6">
                    {t.contact.addressDetails.map((line, idx) => (
                      <p key={idx} className="text-gray-700">{line}</p>
                    ))}
                  </div>
                  
                  <div className="border-t pt-6">
                    <h4 className="text-lg font-bold text-gray-800 mb-3 flex items-center" style={isRTL ? {flexDirection: 'row-reverse'} : {}}>
                      <Clock className={`w-5 h-5 text-blue-600 ${isRTL ? 'mr-0 ml-2' : 'mr-2'}`} />
                      {t.contact.hours}
                    </h4>
                    <p className="text-gray-700">{t.contact.hoursDetails}</p>
                  </div>
                </div>
              </div>

              {/* CTA Button */}
              <div className="text-center">
                <a
                  href={`https://wa.me/${formatPhoneNumber('96569974554')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-3 bg-green-500 hover:bg-green-600 text-white px-10 py-4 rounded-lg text-lg font-bold transition-colors shadow-lg"
                  style={isRTL ? {flexDirection: 'row-reverse', gap: '12px'} : {}}
                >
                  <MessageCircle className="w-6 h-6" />
                  <span>{t.home.cta}</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4">{t.companyName}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{t.footer.about}</p>
            </div>
            
            <div>
              <h4 className="text-lg font-bold mb-4">{t.footer.links}</h4>
              <ul className="space-y-2">
                {Object.entries(t.nav).map(([key, value]) => (
                  <li key={key}>
                    <button
                      onClick={() => scrollToSection(key)}
                      className="text-gray-400 hover:text-white transition-colors text-sm"
                    >
                      {value}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-bold mb-4">{t.contact.phone}</h4>
              <div className="space-y-2">
                {t.contact.desks.map((desk, idx) => (
                  <div key={idx}>
                    <p className="text-xs text-gray-500">{desk.name}</p>
                    <a
                      href={`tel:${formatPhoneNumber(desk.number)}`}
                      className="text-gray-400 hover:text-white transition-colors text-sm"
                    >
                      {formatPhoneNumber(desk.number)}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-gray-400 text-sm">
              © 2026 {t.companyName}. {t.footer.rights}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default RecruitmentWebsite;
