/* ApnaSaath lending & borrowing prototype. Plain JavaScript, no libraries.
   All people, businesses and shops below are fictional sample data.
   Data is saved only in this browser. No real money moves. */
(function () {
  'use strict';

  /* ================= 1. Rules, languages and sample data ================= */

  const LIMIT = { perBorrower: 50000, borrowerTotal: 1000000, months: 36, minLend: 1000 };
  const DIST_BANDS = { localMaxKm: 10, nearbyMaxKm: 30 };

  const LANGS = {
    en: 'English',
    hi: 'हिन्दी',
    mr: 'मराठी'
  };

  const LEGAL_DOCS = {
    privacy: {
      en: {
        title: 'Privacy Policy',
        paras: [
          'ApnaSaath collects your name, contact details, PAN, bank account details, and approximate GPS coordinates to group nearby askers into Local (0–10 km), Nearby (11–90 km), and Outside (>90 km) circles in this prototype.',
          'Your exact street address is not published on borrower cards, and no real financial or identity documents are processed.'
        ],
        bullets: [
          'Data stays in your browser local storage unless reset.',
          'Circle radius rules: Local = up to 10 km, Nearby = 11–90 km, Outside = above 30 km from your GPS position.',
          'You can change your language anytime inside My account.'
        ]
      },
      hi: {
        title: 'गोपनीयता नीति (Privacy Policy)',
        paras: [
          'ApnaSaath इस प्रोटोटाइप में आपका नाम, संपर्क विवरण, PAN, बैंक विवरण और GPS स्थान लोकल (0–10 किमी), नज़दीकी (11–30 किमी) और बाहरी (>30 किमी) सर्कल दिखाने के लिए उपयोग करता है।',
          'सार्वजनिक कार्ड पर पूरा पता नहीं दिखाया जाता और कोई वास्तविक बैंक या पहचान दस्तावेज़ नहीं लिया जाता।'
        ],
        bullets: [
          'डेटा रीसेट होने तक आपके ब्राउज़र में सहेजा जाता है।',
          'सर्कल दूरी नियम: लोकल = 0–10 किमी, नज़दीकी = 11–30 किमी, बाहरी = 30 किमी से अधिक।',
          'आप माय अकाउंट से कभी भी भाषा बदल सकते हैं।'
        ]
      },
      mr: {
        title: 'गोपनीयता धोरण (Privacy Policy)',
        paras: [
          'या प्रोटोटाइपमध्ये तुमचे नाव, संपर्क तपशील, PAN, बँक तपशील आणि GPS स्थान लोकल (0–10 किमी), जवळचे (11–30 किमी) आणि बाहेरील (>30 किमी) सर्कल दाखवण्यासाठी वापरले जाते.',
          'सार्वजनिक कार्डवर संपूर्ण पत्ता दाखवला जात नाही आणि कोणतीही खरी बँक किंवा ओळख कागदपत्रे घेतली जात नाहीत.'
        ],
        bullets: [
          'डेटा रीसेट होईपर्यंत तुमच्या ब्राउझरमध्ये राहतो.',
          'सर्कल अंतर नियम: लोकल = 0–10 किमी, जवळचे = 11–30 किमी, बाहेरील = 30 किमीपेक्षा जास्त.',
          'माय अकाउंटमधून तुम्ही कधीही भाषा बदलू शकता.'
        ]
      }
    },
    terms: {
      en: {
        title: 'Terms & Conditions and Risk Disclosure',
        paras: [
          '1) Nature of Platform & Intermediary Role: ApnaSaath ("the Platform") operates strictly as a Peer-to-Peer (P2P) lending facilitator connecting individual lenders with individual borrowers. The Platform is not a bank, does not accept public deposits, and does not lend from its own balance sheet.',
          '2) Under RBI peer-to-peer lending guidelines, you acknowledge that peer and community lending involves credit risk: borrowers may pay late or default, and returns are not guaranteed.'
        ],
        bullets: [
          '1) Credit & Default Risk: The User hereby acknowledges that social and peer-to-peer lending is entirely unsecured. Borrowers may delay payments, make partial payments, or completely default on their obligations. One hundred percent (100%) of the credit and default risk is borne solely by the lender, and neither principal nor interest returns are guaranteed.',
          '2) No Credit Enhancement or Assured Returns: ApnaSaath does not offer any credit guarantee, default-loss cover, fund pooling, or assured-return scheme. Lending on the Platform does not constitute a bank deposit or a capital-protected investment.',
          '3) RBI Statutory Disclaimer: The Reserve Bank of India (RBI) does not accept any responsibility or guarantee for the present financial soundness of the Platform, the correctness of any statements or representations made herein, or the repayment of loans facilitated through the Platform.'
        ]
      },
      hi: {
        title: 'नियम एवं शर्तें तथा जोखिम प्रकटीकरण',
        paras: [
          '1) प्लेटफ़ॉर्म की प्रकृति और मध्यस्थ भूमिका: ApnaSaath ("प्लेटफ़ॉर्म") पूरी तरह से एक पीयर-टू-पीयर (P2P) लेंडिंग सुविधाकर्ता के रूप में कार्य करता है जो व्यक्तिगत उधारदाताओं को व्यक्तिगत उधारकर्ताओं से जोड़ता है। यह प्लेटफ़ॉर्म बैंक नहीं है, सार्वजनिक जमा स्वीकार नहीं करता है, और अपनी बैलेंस शीट से उधार नहीं देता है।',
          '2) RBI पीयर-टू-पीयर लेंडिंग दिशानिर्देशों के तहत, आप स्वीकार करते हैं कि पीयर और कम्युनिटी लेंडिंग में क्रेडिट जोखिम शामिल है: उधारकर्ता देर से भुगतान कर सकते हैं या चूक कर सकते हैं, और रिटर्न की गारंटी नहीं है।'
        ],
        bullets: [
          '1) क्रेडिट और डिफ़ॉल्ट जोखिम: उपयोगकर्ता यह स्वीकार करता है कि सोशल और पीयर-टू-पीयर लेंडिंग पूरी तरह असुरक्षित (अनसिक्योर्ड) है। उधारकर्ता भुगतान में देरी कर सकते हैं, आंशिक भुगतान कर सकते हैं, या अपने दायित्वों में पूरी तरह चूक कर सकते हैं। क्रेडिट और डिफ़ॉल्ट जोखिम का सौ प्रतिशत (100%) भार पूरी तरह उधारदाता द्वारा वहन किया जाता है, और न तो मूलधन और न ही ब्याज रिटर्न की गारंटी है।',
          '2) कोई क्रेडिट एन्हांसमेंट या सुनिश्चित रिटर्न नहीं: ApnaSaath कोई क्रेडिट गारंटी, डिफ़ॉल्ट-लॉस कवर, फ़ंड पूलिंग, या सुनिश्चित-रिटर्न योजना प्रदान नहीं करता है। प्लेटफ़ॉर्म पर उधार देना बैंक जमा या पूंजी-सुरक्षित निवेश नहीं है।',
          '3) RBI वैधानिक अस्वीकरण: भारतीय रिज़र्व बैंक (RBI) प्लेटफ़ॉर्म की वर्तमान वित्तीय सुदृढ़ता, इसमें किए गए किसी भी कथन या प्रतिनिधित्व की सत्यता, या प्लेटफ़ॉर्म के माध्यम से सुगम बनाए गए ऋणों की वापसी के लिए कोई जिम्मेदारी या गारंटी स्वीकार नहीं करता है।'
        ]
      },
      mr: {
        title: 'अटी व शर्ती आणि जोखीम प्रकटीकरण',
        paras: [
          '1) प्लॅटफॉर्मचे स्वरूप आणि मध्यस्थ भूमिका: ApnaSaath ("प्लॅटफॉर्म") हे वैयक्तिक कर्जदात्यांना वैयक्तिक कर्जदारांशी जोडणारे पीअर-टू-पीअर (P2P) कर्ज सुविधा केंद्र म्हणून कार्य करते. हा प्लॅटफॉर्म बँक नाही, सार्वजनिक ठेवी स्वीकारत नाही आणि स्वतःच्या ताळेबंदातून (बॅलन्स शीटमधून) कर्ज देत नाही.',
          '2) RBI पीअर-टू-पीअर लेंडिंग मार्गदर्शक तत्त्वांनुसार, तुम्ही मान्य करता की पीअर आणि कम्युनिटी लेंडिंगमध्ये क्रेडिट जोखीम असतो: कर्जदार उशिरा परतफेड करू शकतात किंवा थकबाकी होऊ शकते, आणि परताव्याची हमी नाही.'
        ],
        bullets: [
          '1) क्रेडिट आणि डिफॉल्ट जोखीम: वापरकर्ता याद्वारे मान्य करतो की सोशल आणि पीअर-टू-पीअर लेंडिंग पूर्णपणे असुरक्षित (अनसिक्युअर्ड) आहे. कर्जदार परतफेडीस उशीर करू शकतात, अंशतः परतफेड करू शकतात किंवा त्यांच्या दायित्वांमध्ये पूर्णपणे कसूर (डिफॉल्ट) करू शकतात. क्रेडिट आणि डिफॉल्ट जोखमीचा शंभर टक्के (100%) भार केवळ कर्जदात्यावर राहील, आणि मुद्दल किंवा व्याज परताव्याची कोणतीही हमी नाही.',
          '2) कोणतेही क्रेडिट एन्हान्समेंट किंवा हमी परतावा नाही: ApnaSaath कोणतीही क्रेडिट हमी, डिफॉल्ट-लॉस कव्हर, निधी संकलन (फंड पूलिंग) किंवा हमी-परतावा योजना देत नाही. प्लॅटफॉर्मवर कर्ज देणे ही बँक ठेव किंवा भांडवल-संरक्षित गुंतवणूक नाही.',
          '3) RBI वैधानिक अस्वीकरण: भारतीय रिझर्व्ह बँक (RBI) प्लॅटफॉर्मच्या सध्याच्या आर्थिक सक्षमता स्थितीबद्दल, यामध्ये केलेल्या कोणत्याही विधानांच्या किंवा सादरीकरणाच्या अचूकतेबद्दल, किंवा प्लॅटफॉर्मद्वारे सुलभ केलेल्या कर्जांच्या परतफेडीबद्दल कोणतीही जबाबदारी किंवा हमी स्वीकारत नाही.'
        ]
      }
    }
  };

  const I18N = {
    en: {
      signInTab: 'Sign In',
      registerTab: 'Register',
      roleLabel: 'Continue as',
      roleLender: 'Lender',
      roleBorrower: 'Borrower',
      fullName: 'Full name',
      namePlaceholder: 'Enter name',
      mobileOrEmail: 'Mobile number or Email',
      mobileOrEmailPlaceholder: '10-digit mobile or email@example.com',
      mobile: 'Mobile number',
      mobilePlaceholder: '10-digit number',
      email: 'Email address',
      emailPlaceholder: 'asha@example.com',
      password: 'Password',
      passwordPlaceholder: 'Enter password',
      totpCode: 'TOTP code',
      totpPlaceholder: '6-digit TOTP code',
      panLabel: 'PAN number',
      panPlaceholder: 'ABCDE1234F',
      bankSection: 'Bank account details',
      bankName: 'Bank name',
      bankNamePlaceholder: 'e.g. State Bank of India',
      accountNo: 'Account number',
      accountNoPlaceholder: 'Account number',
      ifscCode: 'IFSC code',
      ifscPlaceholder: 'e.g. SBIN0001234',
      language: 'Language',
      privacyLink: 'Privacy Policy',
      termsLink: 'Terms of Use',
      acceptBothPrefix: 'I have read and accept the',
      andWord: 'and',
      acceptBothSuffix: 'for ApnaSaath.',
      acceptAndClose: 'Accept & Close',
      closeBtn: 'Close',
      signInBtn: 'Sign In with TOTP',
      registerBtn: 'Complete Registration',
      useTotp: 'Use sample TOTP',
      demoAccount: 'Try with a demo account',
      prototypeNote: 'Prototype with sample data. No real money moves.',
      namaste: 'Namaste',
      lentSummaryTitle: 'Money you have lent',
      receivedBack: 'Received back',
      interestEarned: 'Interest earned',
      yetToCome: 'Yet to come',
      receivedChartTitle: 'Money received back so far',
      quickExplore: 'Explore',
      quickCompare: 'Compare',
      quickLoans: 'Loans',
      mapSection: 'Live GPS Map & Saath Circles',
      gpsActive: 'GPS location active · Borrowers mapped around you',
      gpsFetching: 'Detecting GPS location...',
      gpsFallback: 'GPS fallback active · Borrowers mapped around Solapur',
      mapTapHint: 'Tap a Borrower pin to open their profile. Circle = person, square = business.',
      circleRuleNote: 'Local: 0–10 km · Nearby: 11–90 km · Outside: >90 km',
      localAsking: 'Asking in your local circle',
      seeAll: 'See all',
      tabHome: 'Home',
      tabLoans: 'Loans',
      tabPerks: 'Perks',
      exploreTitle: 'Explore requests',
      searchPlaceholder: 'Search name, area or purpose',
      allCircles: 'All circles',
      local: 'Local',
      nearby: 'Nearby',
      outsideArea: 'Outside area',
      everyone: 'Everyone',
      person: 'Person',
      business: 'Business',
      people: 'People',
      businesses: 'Businesses',
      sortBy: 'Sort by',
      sortNear: 'Closest circle first',
      sortScore: 'Highest context score',
      sortLow: 'Smallest amount',
      addCompare: 'Add to compare',
      removeCompare: 'Remove from compare',
      remove: 'Remove',
      compareTitle: 'Compare',
      compareHint: 'Swipe sideways to see every column. Tap a name for full details.',
      comparePickTitle: 'Pick two or three profiles',
      comparePickText: 'Tick “Add to compare” on the Explore screen to compare profiles side by side.',
      goExplore: 'Go to Explore',
      compareRateNote: 'A higher interest rate usually goes with higher risk. Read each profile before deciding.',
      seeRequest: 'See request',
      memberSince: 'Member since',
      contextScore: 'Context score',
      howScore: 'How is this worked out?',
      scoreNote: 'This helps you compare. It is not a credit bureau score and does not promise repayment.',
      avgInflow: 'Average monthly inflow',
      monthlySpend: 'Monthly spending',
      runningEmis: 'EMIs already running',
      none: 'None',
      paidOnTime: 'Paid on time',
      noRecord: 'No record yet',
      moneyComingIn: 'Money coming in',
      growthLabel: 'Growth',
      assets: 'Assets',
      repaymentHistory: 'Repayment history',
      oldestFirst: 'Oldest first',
      onTime: 'On time',
      late: 'Late',
      missed: 'Missed',
      noPastLoans: 'No past loans.',
      noRecordJudge: 'There is no repayment record to judge yet.',
      checksDone: 'Checks done',
      notChecked: '(not checked)',
      risksToKnow: 'Risks to know',
      chatTitle: 'Chat with borrower',
      chatSub: 'Tap a quick question or type a note to coordinate repayment & updates.',
      chatPlaceholder: 'Write a message to borrower...',
      sendBtn: 'Send',
      perksFrom: 'Shop perks from',
      allPerks: 'All perks',
      askingFor: 'is asking for',
      reason: 'Reason',
      howUsed: 'How the money will be used',
      repaymentOffered: 'Repayment offered',
      interest: 'Interest',
      aYear: '% a year',
      duration: 'Duration',
      monthsLabel: 'months',
      monthlyInstalment: 'Monthly instalment',
      totalRepayable: 'Total to be repaid',
      funded: 'funded',
      stillNeeded: 'still needed',
      youLent: 'You have lent',
      trackLoans: 'Track it under Loans.',
      lendTo: 'Lend to this',
      reviewSignTitle: 'Review and sign',
      loanAmountLabel: 'Loan amount (₹)',
      loanAgreementTitle: 'Loan agreement',
      demoDocNote: 'Demo document, not legally binding',
      termsHeading: 'Terms',
      riskDisclosures: 'Risk disclosures',
      typeFullNameSign: 'Type your full name to sign',
      yourFullName: 'Your full name',
      signAgreementBtn: 'Sign agreement',
      signedTitle: 'Signed',
      agreementSigned: 'Agreement signed',
      toLabel: 'to',
      agreementLabel: 'Agreement',
      demoNoMoney: 'This is a demo. No money has moved.',
      trackRepayments: 'Track repayments',
      viewAgreement: 'View agreement',
      printPdf: 'Print or save as PDF',
      instalmentsPaid: 'of',
      instalmentsPaidEnd: 'instalments paid',
      nextDue: 'Next due',
      daysLeft: 'days left',
      dueToday: 'Due today',
      daysOverdue: 'days overdue',
      statusOnTrack: 'On Track',
      statusDueSoon: 'Due Soon',
      statusOverdue: 'Overdue',
      statusPaid: 'Paid',
      overdue: 'Overdue',
      fullyRepaid: 'Fully repaid',
      markReceived: 'Mark as received',
      chatBtn: 'Chat',
      agreementBtn: 'Agreement',
      paymentDemoNote: 'Payment buttons and days remaining help you plan collection follow-ups in this demo.',
      perkBannerTitle: 'Shop perks are separate from loans',
      perkBannerText: 'Unlocked perks appear here only for borrowers you have lent money to.',
      noPerksYetTitle: 'No unlocked perks yet',
      noPerksYetText: 'Perks appear here only for borrowers you have lent money to. Lend to a borrower first to unlock their perk.',
      fromBorrower: 'From',
      showCode: 'Show code',
      codeHint: 'Show this sample code at the merchant counter',
      settingsTitle: 'Settings & Preferences',
      accountTitle: 'My account',
      lenderAccount: 'Lender account',
      borrowerAccount: 'Borrower account',
      loansGiven: 'Loans you gave',
      acceptedTerms: 'Accepted terms',
      privacyAndLegal: 'Privacy Policy & Terms of Use',
      safetyRulesTitle: 'Safety rules used in this demo',
      logout: 'Log out',
      resetDemo: 'Reset demo data',

      borrowerDashTitle: 'Borrower Dashboard',
      borrowerSummaryTitle: 'Total funding requested',
      borrowerFundedLabel: 'Funded so far',
      borrowerOpenRequests: 'Active requests',
      borrowerNewTitle: 'Create a Funding Request',
      borrowerBusinessLabel: 'Your name or business title',
      borrowerWorkLabel: 'Work / Business category',
      borrowerAreaLabel: 'Neighbourhood / Area',
      borrowerAmountLabel: 'Amount needed (₹)',
      borrowerTitleLabel: 'Short request title',
      borrowerReasonLabel: 'Detailed reason & repayment plan',
      borrowerUseItemLabel: 'Primary use item (e.g. Machinery / Stock)',
      borrowerRateLabel: 'Interest rate (% per year)',
      borrowerTenureLabel: 'Tenure (months)',
      borrowerInflowLabel: 'Monthly inflow (₹)',
      borrowerSpendLabel: 'Monthly expenses (₹)',
      borrowerAssetsLabel: 'Asset description & value (₹)',
      borrowerPerkOfferLabel: 'Optional community shop perk offer',
      borrowerPerkCodeLabel: 'Perk promo code (optional)',
      borrowerPublishBtn: 'Publish Funding Request',
      borrowerMyListTitle: 'Your Published Requests',
      borrowerPublishedToast: 'Funding request published'
    },
    hi: {
      signInTab: 'साइन इन',
      registerTab: 'रजिस्टर करें',
      roleLabel: 'भूमिका चुनें',
      roleLender: 'लेंडर (निवेशक)',
      roleBorrower: 'उधारकर्ता (Borrower)',
      fullName: 'पूरा नाम',
      namePlaceholder: 'उदा. आशा पाटिल',
      mobileOrEmail: 'मोबाइल नंबर या ईमेल',
      mobileOrEmailPlaceholder: '10 अंकों का मोबाइल या email@example.com',
      mobile: 'मोबाइल नंबर',
      mobilePlaceholder: '10 अंकों का नंबर',
      email: 'ईमेल पता',
      emailPlaceholder: 'asha@example.com',
      password: 'पासवर्ड',
      passwordPlaceholder: 'पासवर्ड दर्ज करें',
      totpCode: 'TOTP कोड',
      totpPlaceholder: '6 अंकों का TOTP कोड',
      panLabel: 'PAN नंबर',
      panPlaceholder: 'ABCDE1234F',
      bankSection: 'बैंक खाता विवरण',
      bankName: 'बैंक का नाम',
      bankNamePlaceholder: 'उदा. स्टेट बैंक ऑफ इंडिया',
      accountNo: 'खाता संख्या',
      accountNoPlaceholder: 'खाता संख्या',
      ifscCode: 'IFSC कोड',
      ifscPlaceholder: 'उदा. SBIN0001234',
      language: 'भाषा',
      privacyLink: 'गोपनीयता नीति',
      termsLink: 'उपयोग की शर्तें',
      acceptBothPrefix: 'मैंने ApnaSaath के लिए',
      andWord: 'और',
      acceptBothSuffix: 'पढ़ ली हैं और स्वीकार करता/करती हूँ।',
      acceptAndClose: 'स्वीकार करें और बंद करें',
      closeBtn: 'बंद करें',
      signInBtn: 'TOTP के साथ साइन इन करें',
      registerBtn: 'रजिस्ट्रेशन पूरा करें',
      useTotp: 'सैंपल TOTP भरें',
      demoAccount: 'डेमो खाते से आज़माएँ',
      prototypeNote: 'सैंपल डेटा के साथ प्रोटोटाइप। कोई वास्तविक पैसा नहीं चलता।',
      namaste: 'नमस्ते',
      lentSummaryTitle: 'आपके द्वारा दी गई राशि',
      receivedBack: 'वापस मिली राशि',
      interestEarned: 'अर्जित ब्याज',
      yetToCome: 'आना बाकी',
      receivedChartTitle: 'अब तक वापस मिली राशि',
      quickExplore: 'खोजें',
      quickCompare: 'तुलना',
      quickLoans: 'लोन',
      mapSection: 'लाइव GPS मैप और साथ सर्कल',
      gpsActive: 'GPS स्थान सक्रिय · आपके आसपास के अनुरोधकर्ता मैप पर',
      gpsFetching: 'GPS स्थान लिया जा रहा है...',
      gpsFallback: 'GPS फ़ॉलबैक सक्रिय · सोलापुर के आसपास अनुरोधकर्ता मैप पर',
      mapTapHint: 'प्रोफ़ाइल खोलने के लिए पिन पर टैप करें। गोल = व्यक्ति, चौकोर = व्यवसाय।',
      circleRuleNote: 'लोकल: 0–10 किमी · नज़दीकी: 11–30 किमी · बाहरी: >30 किमी',
      localAsking: 'आपके लोकल सर्कल में अनुरोध',
      seeAll: 'सभी देखें',
      tabHome: 'होम',
      tabLoans: 'लोन',
      tabPerks: 'पर्क्स',
      exploreTitle: 'अनुरोध खोजें',
      searchPlaceholder: 'नाम, क्षेत्र या उद्देश्य खोजें',
      allCircles: 'सभी सर्कल',
      local: 'लोकल',
      nearby: 'नज़दीकी',
      outsideArea: 'बाहरी क्षेत्र',
      everyone: 'सभी',
      person: 'व्यक्ति',
      business: 'व्यवसाय',
      people: 'व्यक्ति',
      businesses: 'व्यवसाय',
      sortBy: 'क्रमबद्ध करें',
      sortNear: 'नज़दीकी सर्कल पहले',
      sortScore: 'सबसे अच्छा कॉन्टेक्स्ट स्कोर',
      sortLow: 'सबसे कम राशि',
      addCompare: 'तुलना में जोड़ें',
      removeCompare: 'तुलना से हटाएँ',
      remove: 'हटाएँ',
      compareTitle: 'तुलना करें',
      compareHint: 'सभी कॉलम देखने के लिए दाएँ-बाएँ स्क्रॉल करें। विवरण के लिए नाम पर टैप करें।',
      comparePickTitle: 'दो या तीन प्रोफ़ाइल चुनें',
      comparePickText: 'तुलना के लिए खोज स्क्रीन पर “तुलना में जोड़ें” चुनें।',
      goExplore: 'खोज पर जाएँ',
      compareRateNote: 'अधिक ब्याज दर अक्सर अधिक जोखिम के साथ आती है। निर्णय से पहले विवरण पढ़ें।',
      seeRequest: 'अनुरोध देखें',
      memberSince: 'सदस्य वर्ष',
      contextScore: 'कॉन्टेक्स्ट स्कोर',
      howScore: 'यह स्कोर कैसे बनता है?',
      scoreNote: 'यह तुलना में मदद करता है। यह क्रेडिट ब्यूरो स्कोर या वापसी की गारंटी नहीं है।',
      avgInflow: 'औसत मासिक आवक',
      monthlySpend: 'मासिक खर्च',
      runningEmis: 'चालू EMI',
      none: 'कोई नहीं',
      paidOnTime: 'समय पर भुगतान',
      noRecord: 'कोई रिकॉर्ड नहीं',
      moneyComingIn: 'आने वाली राशि',
      growthLabel: 'वृद्धि',
      assets: 'संपत्तियाँ',
      repaymentHistory: 'भुगतान इतिहास',
      oldestFirst: 'सबसे पुरानी किस्त पहले',
      onTime: 'समय पर',
      late: 'देरी से',
      missed: 'छूटी हुई',
      noPastLoans: 'पिछला कोई लोन नहीं।',
      noRecordJudge: 'आकलन के लिए अभी भुगतान रिकॉर्ड उपलब्ध नहीं है।',
      checksDone: 'जाँच पूरी',
      notChecked: '(जाँच नहीं हुई)',
      risksToKnow: 'ध्यान रखने योग्य जोखिम',
      chatTitle: 'उधारकर्ता से चैट करें',
      chatSub: 'तैयार सवाल चुनें या भुगतान व अपडेट के लिए संदेश लिखें।',
      chatPlaceholder: 'उधारकर्ता को संदेश लिखें...',
      sendBtn: 'भेजें',
      perksFrom: 'शॉप पर्क्स प्रदाता:',
      allPerks: 'सभी पर्क्स',
      askingFor: 'राशि माँग रहे हैं:',
      reason: 'कारण',
      howUsed: 'राशि का उपयोग कैसे होगा',
      repaymentOffered: 'प्रस्तावित वापसी',
      interest: 'ब्याज',
      aYear: '% वार्षिक',
      duration: 'अवधि',
      monthsLabel: 'महीने',
      monthlyInstalment: 'मासिक किस्त',
      totalRepayable: 'कुल वापसी राशि',
      funded: 'जुटाई गई',
      stillNeeded: 'अभी बाकी',
      youLent: 'आपने दिए हैं:',
      trackLoans: 'लोन टैब में देखें।',
      lendTo: 'सहायता दें:',
      reviewSignTitle: 'समीक्षा और हस्ताक्षर',
      loanAmountLabel: 'लोन राशि (₹)',
      loanAgreementTitle: 'लोन अनुबंध',
      demoDocNote: 'डेमो दस्तावेज़, कानूनी रूप से बाध्यकारी नहीं',
      termsHeading: 'शर्तें',
      riskDisclosures: 'जोखिम प्रकटीकरण',
      typeFullNameSign: 'हस्ताक्षर के लिए अपना पूरा नाम लिखें',
      yourFullName: 'आपका पूरा नाम',
      signAgreementBtn: 'अनुबंध पर हस्ताक्षर करें',
      signedTitle: 'हस्ताक्षरित',
      agreementSigned: 'अनुबंध पर हस्ताक्षर हो गए',
      toLabel: 'को',
      agreementLabel: 'अनुबंध',
      demoNoMoney: 'यह एक डेमो है। कोई वास्तविक राशि नहीं चली है।',
      trackRepayments: 'किस्तें देखें',
      viewAgreement: 'अनुबंध देखें',
      printPdf: 'प्रिंट या PDF सेव करें',
      instalmentsPaid: 'में से',
      instalmentsPaidEnd: 'किस्तें चुकाई गईं',
      nextDue: 'अगली देय तिथि',
      daysLeft: 'दिन शेष',
      dueToday: 'आज देय',
      daysOverdue: 'दिन विलंबित',
      statusOnTrack: 'समय पर',
      statusDueSoon: 'जल्द देय',
      statusOverdue: 'विलंबित',
      statusPaid: 'चुकाया गया',
      overdue: 'विलंबित',
      fullyRepaid: 'पूरी तरह चुकाया गया',
      markReceived: 'प्राप्त दर्ज करें',
      chatBtn: 'चैट',
      agreementBtn: 'अनुबंध',
      paymentDemoNote: 'बचे हुए दिन और स्थिति आपको किस्त संग्रह फॉलो-अप की योजना बनाने में मदद करते हैं।',
      perkBannerTitle: 'शॉप पर्क्स लोन से अलग हैं',
      perkBannerText: 'पर्क्स केवल उन्हीं उधारकर्ताओं के लिए दिखते हैं जिन्हें आपने राशि दी है।',
      noPerksYetTitle: 'अभी कोई पर्क्स अनलॉक नहीं है',
      noPerksYetText: 'पर्क्स केवल उन्हीं उधारकर्ताओं के लिए दिखते हैं जिन्हें आपने राशि दी है। पहले किसी उधारकर्ता को सहायता दें।',
      fromBorrower: 'प्रदाता',
      showCode: 'कोड दिखाएँ',
      codeHint: 'दुकान पर यह सैंपल कोड दिखाएँ',
      settingsTitle: 'सेटिंग्स और प्राथमिकताएँ',
      accountTitle: 'मेरा खाता',
      lenderAccount: 'लेंडर खाता',
      borrowerAccount: 'उधारकर्ता खाता',
      loansGiven: 'दिए गए लोन',
      acceptedTerms: 'स्वीकृत शर्तें',
      privacyAndLegal: 'गोपनीयता नीति व उपयोग की शर्तें',
      safetyRulesTitle: 'इस डेमो के सुरक्षा नियम',
      logout: 'लॉग आउट',
      resetDemo: 'डेमो डेटा रीसेट करें',

      borrowerDashTitle: 'उधारकर्ता डैशबोर्ड',
      borrowerSummaryTitle: 'कुल माँगी गई राशि',
      borrowerFundedLabel: 'अब तक जुटाई गई',
      borrowerOpenRequests: 'सक्रिय अनुरोध',
      borrowerNewTitle: 'नया फंडिंग अनुरोध बनाएँ',
      borrowerBusinessLabel: 'आपका नाम या व्यवसाय का नाम',
      borrowerWorkLabel: 'कार्य / व्यवसाय श्रेणी',
      borrowerAreaLabel: 'क्षेत्र / मोहल्ला',
      borrowerAmountLabel: 'आवश्यक राशि (₹)',
      borrowerTitleLabel: 'संक्षिप्त शीर्षक',
      borrowerReasonLabel: 'विस्तृत कारण और वापसी योजना',
      borrowerUseItemLabel: 'मुख्य उपयोग वस्तु (जैसे मशीन / स्टॉक)',
      borrowerRateLabel: 'ब्याज दर (% वार्षिक)',
      borrowerTenureLabel: 'अवधि (महीने)',
      borrowerInflowLabel: 'मासिक आय (₹)',
      borrowerSpendLabel: 'मासिक खर्च (₹)',
      borrowerAssetsLabel: 'संपत्ति विवरण और मूल्य (₹)',
      borrowerPerkOfferLabel: 'वैकल्पिक शॉप पर्क ऑफ़र',
      borrowerPerkCodeLabel: 'पर्क प्रोमो कोड (वैकल्पिक)',
      borrowerPublishBtn: 'फंडिंग अनुरोध प्रकाशित करें',
      borrowerMyListTitle: 'आपके प्रकाशित अनुरोध',
      borrowerPublishedToast: 'फंडिंग अनुरोध प्रकाशित हो गया'
    },
    mr: {
      signInTab: 'साइन इन',
      registerTab: 'नोंदणी करा',
      roleLabel: 'भूमिका निवडा',
      roleLender: 'लेंडर (गुंतवणूकदार)',
      roleBorrower: 'कर्जदार (Borrower)',
      fullName: 'पूर्ण नाव',
      namePlaceholder: 'उदा. आशा पाटील',
      mobileOrEmail: 'मोबाईल क्रमांक किंवा ईमेल',
      mobileOrEmailPlaceholder: '१० अंकी मोबाईल किंवा email@example.com',
      mobile: 'मोबाईल क्रमांक',
      mobilePlaceholder: '१० अंकी क्रमांक',
      email: 'ईमेल पत्ता',
      emailPlaceholder: 'asha@example.com',
      password: 'पासवर्ड',
      passwordPlaceholder: 'पासवर्ड टाका',
      totpCode: 'TOTP कोड',
      totpPlaceholder: '६ अंकी TOTP कोड',
      panLabel: 'PAN क्रमांक',
      panPlaceholder: 'ABCDE1234F',
      bankSection: 'बँक खाते तपशील',
      bankName: 'बँकेचे नाव',
      bankNamePlaceholder: 'उदा. स्टेट बँक ऑफ इंडिया',
      accountNo: 'खाते क्रमांक',
      accountNoPlaceholder: 'खाते क्रमांक',
      ifscCode: 'IFSC कोड',
      ifscPlaceholder: 'उदा. SBIN0001234',
      language: 'भाषा',
      privacyLink: 'गोपनीयता धोरण',
      termsLink: 'वापराच्या अटी',
      acceptBothPrefix: 'मी ApnaSaath साठी',
      andWord: 'आणि',
      acceptBothSuffix: 'वाचले/वाचल्या आहेत आणि मान्य करतो/करते.',
      acceptAndClose: 'मान्य करा व बंद करा',
      closeBtn: 'बंद करा',
      signInBtn: 'TOTP सह साइन इन करा',
      registerBtn: 'नोंदणी पूर्ण करा',
      useTotp: 'सॅम्पल TOTP भरा',
      demoAccount: 'डेमो खात्याने वापरून पहा',
      prototypeNote: 'सॅम्पल डेटासह प्रोटोटाइप. कोणताही SMS पाठवला जात नाही आणि प्रत्यक्ष पैसे फिरत नाहीत.',
      namaste: 'नमस्कार',
      lentSummaryTitle: 'तुम्ही दिलेली रक्कम',
      receivedBack: 'परत मिळालेली रक्कम',
      interestEarned: 'मिळालेले व्याज',
      yetToCome: 'येणे बाकी',
      receivedChartTitle: 'आत्तापर्यंत परत मिळालेली रक्कम',
      quickExplore: 'शोधा',
      quickCompare: 'तुलना',
      quickLoans: 'कर्जे',
      mapSection: 'लाइव्ह GPS नकाशा आणि साथ सर्कल',
      gpsActive: 'GPS स्थान सक्रिय · तुमच्या आसपासचे विनंतीदार नकाशावर',
      gpsFetching: 'GPS स्थान घेत आहोत...',
      gpsFallback: 'GPS उपलब्ध नाही · सोलापूर परिसरात विनंतीदार नकाशावर',
      mapTapHint: 'प्रोफाइल उघडण्यासाठी पिनवर टॅप करा. वर्तुळ = व्यक्ती, चौकोन = व्यवसाय.',
      circleRuleNote: 'लोकल: 0–10 किमी · जवळचे: 11–30 किमी · बाहेरील: >30 किमी',
      localAsking: 'तुमच्या लोकल सर्कलमधील विनंती',
      seeAll: 'सर्व पहा',
      tabHome: 'होम',
      tabLoans: 'कर्जे',
      tabPerks: 'पर्क्स',
      exploreTitle: 'विनंत्या शोधा',
      searchPlaceholder: 'नाव, परिसर किंवा उद्देश शोधा',
      allCircles: 'सर्व सर्कल',
      local: 'लोकल',
      nearby: 'जवळचे',
      outsideArea: 'बाहेरील परिसर',
      everyone: 'सर्व',
      person: 'व्यक्ती',
      business: 'व्यवसाय',
      people: 'व्यक्ती',
      businesses: 'व्यवसाय',
      sortBy: 'क्रमवारी',
      sortNear: 'जवळचे सर्कल प्रथम',
      sortScore: 'सर्वोत्तम कॉन्टेक्स्ट स्कोअर',
      sortLow: 'कमी रक्कम प्रथम',
      addCompare: 'तुलनेत जोडा',
      removeCompare: 'तुलनेतून काढा',
      remove: 'काढा',
      compareTitle: 'तुलना करा',
      compareHint: 'सर्व कॉलम पाहण्यासाठी आडवे स्वाइप करा. तपशीलासाठी नावावर टॅप करा.',
      comparePickTitle: 'दोन किंवा तीन प्रोफाइल निवडा',
      comparePickText: 'तुलनेसाठी शोधा स्क्रीनवर “तुलनेत जोडा” वर खूण करा.',
      goExplore: 'शोधावर जा',
      compareRateNote: 'जास्त व्याजदरासोबत जोखीमही जास्त असू शकते. निर्णयापूर्वी तपशील वाचा.',
      seeRequest: 'विनंती पहा',
      memberSince: 'सदस्य वर्ष',
      contextScore: 'कॉन्टेक्स्ट स्कोअर',
      howScore: 'हा स्कोअर कसा मोजला जातो?',
      scoreNote: 'हा तुलनेसाठी आहे. हा क्रेडिट ब्यूरो स्कोअर किंवा परतफेडीची हमी नाही.',
      avgInflow: 'सरासरी मासिक आवक',
      monthlySpend: 'मासिक खर्च',
      runningEmis: 'सुरू EMI',
      none: 'काहीही नाही',
      paidOnTime: 'वेळेत परतफेड',
      noRecord: 'नोंद नाही',
      moneyComingIn: 'येणारी रक्कम',
      growthLabel: 'वाढ',
      assets: 'मालमत्ता',
      repaymentHistory: 'परतफेडीचा इतिहास',
      oldestFirst: 'सर्वात जुना हप्ता प्रथम',
      onTime: 'वेळेत',
      late: 'उशिरा',
      missed: 'चुकलेला',
      noPastLoans: 'मागील कर्ज नाही.',
      noRecordJudge: 'तपासणीसाठी अद्याप परतफेडीची नोंद नाही.',
      checksDone: 'केलेल्या तपासण्या',
      notChecked: '(तपासलेले नाही)',
      risksToKnow: 'लक्षात घ्यायचे धोके',
      chatTitle: 'विनंतीदाराशी संवाद',
      chatSub: 'तयार प्रश्न निवडा किंवा हप्ता व प्रगतीसाठी संदेश पाठवा.',
      chatPlaceholder: 'विनंतीदाराला संदेश लिहा...',
      sendBtn: 'पाठवा',
      perksFrom: 'शॉप पर्क्स देणारे:',
      allPerks: 'सर्व पर्क्स',
      askingFor: 'यांची विनंती रक्कम:',
      reason: 'कारण',
      howUsed: 'रक्कम कशी वापरली जाईल',
      repaymentOffered: 'प्रस्तावित परतफेड',
      interest: 'व्याज',
      aYear: '% वार्षिक',
      duration: 'कालावधी',
      monthsLabel: 'महिने',
      monthlyInstalment: 'मासिक हप्ता',
      totalRepayable: 'एकूण परतफेड',
      funded: 'उभारलेले',
      stillNeeded: 'अजून आवश्यक',
      youLent: 'तुम्ही दिलेली रक्कम:',
      trackLoans: 'कर्जे विभागात पहा.',
      lendTo: 'मदत करा:',
      reviewSignTitle: 'तपासणी व स्वाक्षरी',
      loanAmountLabel: 'कर्ज रक्कम (₹)',
      loanAgreementTitle: 'कर्ज करार',
      demoDocNote: 'डेमो दस्तऐवज, कायदेशीररीत्या बंधनकारक नाही',
      termsHeading: 'अटी',
      riskDisclosures: 'जोखीम खुलासे',
      typeFullNameSign: 'स्वाक्षरीसाठी तुमचे पूर्ण नाव लिहा',
      yourFullName: 'तुमचे पूर्ण नाव',
      signAgreementBtn: 'करारावर सही करा',
      signedTitle: 'स्वाक्षरी पूर्ण',
      agreementSigned: 'करारावर स्वाक्षरी झाली',
      toLabel: 'कसे/ला',
      agreementLabel: 'करार',
      demoNoMoney: 'हा केवळ डेमो आहे. कोणतीही प्रत्यक्ष रक्कम हललेली नाही.',
      trackRepayments: 'हप्ते पहा',
      viewAgreement: 'करार पहा',
      printPdf: 'प्रिंट किंवा PDF सेव्ह करा',
      instalmentsPaid: 'पैकी',
      instalmentsPaidEnd: 'हप्ते भरले',
      nextDue: 'पुढील देय तारीख',
      daysLeft: 'दिवस बाकी',
      dueToday: 'आज देय',
      daysOverdue: 'दिवस थकबाकी',
      statusOnTrack: 'नियमित',
      statusDueSoon: 'लवकरच देय',
      statusOverdue: 'थकबाकी',
      statusPaid: 'भरले',
      overdue: 'थकबाकी',
      fullyRepaid: 'पूर्ण परतफेड झाली',
      markReceived: 'प्राप्त नोंदवा',
      chatBtn: 'चैट',
      agreementBtn: 'करार',
      paymentDemoNote: 'उरलेले दिवस आणि स्थिती तुम्हाला हप्ता वसुली फॉलो-अपसाठी मदत करतात.',
      perkBannerTitle: 'दुकानाचे पर्क्स कर्जापेक्षा वेगळे आहेत',
      perkBannerText: 'ज्या कर्जदारांना तुम्ही रक्कम दिली आहे त्यांचेच पर्क्स येथे दिसतील.',
      noPerksYetTitle: 'अद्याप कोणतेही पर्क्स अनलॉक नाहीत',
      noPerksYetText: 'ज्या कर्जदारांना तुम्ही रक्कम दिली आहे त्यांचेच पर्क्स येथे दिसतील. आधी एखाद्या कर्जदाराला मदत करा.',
      fromBorrower: 'देणारे',
      showCode: 'कोड पहा',
      codeHint: 'दुकानावर हा सॅम्पल कोड दाखवा',
      settingsTitle: 'सेटिंग्ज व प्राधान्ये',
      accountTitle: 'माझे खाते',
      lenderAccount: 'लेंडर खाते',
      borrowerAccount: 'कर्जदार खाते',
      loansGiven: 'दिलेली कर्जे',
      acceptedTerms: 'मान्य केलेल्या अटी',
      privacyAndLegal: 'गोपनीयता धोरण व वापराच्या अटी',
      safetyRulesTitle: 'या डेमोचे सुरक्षा नियम',
      logout: 'बाहेर पडा',
      resetDemo: 'डेमो डेटा रीसेट करा',

      borrowerDashTitle: 'कर्जदार डॅशबोर्ड',
      borrowerSummaryTitle: 'एकूण मागितलेली रक्कम',
      borrowerFundedLabel: 'आत्तापर्यंत जमा झालेले',
      borrowerOpenRequests: 'सक्रिय विनंत्या',
      borrowerNewTitle: 'नवीन निधी विनंती तयार करा',
      borrowerBusinessLabel: 'तुमचे नाव किंवा व्यवसायाचे नाव',
      borrowerWorkLabel: 'काम / व्यवसाय प्रकार',
      borrowerAreaLabel: 'परिसर / भाग',
      borrowerAmountLabel: 'आवश्यक रक्कम (₹)',
      borrowerTitleLabel: 'विनंतीचे संक्षिप्त शीर्षक',
      borrowerReasonLabel: 'सविस्तर कारण आणि परतफेड योजना',
      borrowerUseItemLabel: 'मुख्य वापर बाब (उदा. मशीन / स्टॉक)',
      borrowerRateLabel: 'व्याजदर (% वार्षिक)',
      borrowerTenureLabel: 'कालावधी (महिने)',
      borrowerInflowLabel: 'मासिक उत्पन्न (₹)',
      borrowerSpendLabel: 'मासिक खर्च (₹)',
      borrowerAssetsLabel: 'मालमत्ता तपशील आणि मूल्य (₹)',
      borrowerPerkOfferLabel: 'वैकल्पिक शॉप पर्क ऑफर',
      borrowerPerkCodeLabel: 'पर्क प्रोमो कोड (वैकल्पिक)',
      borrowerPublishBtn: 'फंडिंग विनंती प्रकाशित करा',
      borrowerMyListTitle: 'तुमच्या प्रकाशित विनंत्या',
      borrowerPublishedToast: 'फंडिंग विनंती प्रकाशित झाली'
    }
  };

  const CHAT_PRESETS = [
    {
      q: 'Will your next instalment be on time?',
      a: 'Yes, my cash flow is lined up for the due date and I will transfer via UPI/bank on time.'
    },
    {
      q: 'How is the loan money being used right now?',
      a: 'The funds are going directly into the stated equipment/stock so I can keep steady daily earnings.'
    },
    {
      q: 'Can you share a quick update before due date?',
      a: 'Sure! I will share a quick status note 3 days before the instalment date so you have clear visibility.'
    }
  ];

  const CIRCLES = {
    local: {
      name: 'Local Circle', short: 'Local', where: 'Solapur city', title: 'In your local circle',
      warn: 'You can visit and ask common contacts. Money lent can still be delayed or lost.'
    },
    nearby: {
      name: 'Nearby Circle', short: 'Nearby', where: 'Solapur district', title: 'Nearby, but not your neighbourhood',
      warn: 'Visit the place or speak to a common contact before you lend.'
    },
    outside: {
      name: 'Outside Area', short: 'Outside', where: 'Other districts', title: 'Warning: outside your area',
      warn: 'You may not be able to visit, verify or follow up. Treat this as higher risk.'
    }
  };

  const PROOFS = ['Mobile number', 'Identity (KYC)', 'Address visit', 'Bank statement', 'Work or business proof'];

  const DEFAULT_PROFILES = [
    {
      id: 'Aditya', name: 'Aditya Shalgar', type: 'person', area: 'Jule Solapur', dLat: 0.032, dLng: 0.041, work: 'Tailor, 9 years', since: 2023,
      about: 'Stitches school uniforms and blouses from home with one helper. Orders rise sharply before the school year.',
      inflow: [24, 26, 23, 31, 38, 42, 27, 28, 29, 33, 35, 34], spend: 19000, emi: 0,
      growthLabel: 'Yearly income', growth: [[2022, 214000], [2023, 252000], [2024, 305000], [2025, 362000]],
      assets: [['2 sewing machines', 28000, 'Bill seen'], ['Savings deposit', 45000, 'Statement seen'], ['Two-wheeler', 38000, 'RC seen']],
      loans: [['Machine purchase', 25000, 2024], ['School season cloth', 30000, 2025]], history: 'oooooooooooooooooo', proofs: [0, 1, 2, 3, 4],
      risks: ['Income is seasonal and lowest after the uniform season.', 'The business depends on one person’s health.'],
      req: { amount: 40000, title: 'Two second-hand uniform stitching machines', reason: 'I have confirmed uniform orders from two schools for June. Two more machines and a second helper will let me finish them on time instead of turning work away.', use: [['2 industrial machines', 32000], ['Table, motor and fitting', 5000], ['First thread stock', 3000]], rate: 13, months: 12, funded: 15000 }
    },
    {
      id: 'pawar', name: 'Pawar Shengdana Chutney Unit', type: 'business', area: 'Budhwar Peth', dLat: 0.045, dLng: -0.028, work: 'Food unit, 6 years', since: 2024,
      about: 'Family unit making peanut chutney for local grocers and bus-stand shops.',
      inflow: [88, 92, 85, 90, 96, 94, 99, 108, 112, 138, 142, 120], spend: 76000, emi: 6500,
      growthLabel: 'Yearly turnover', growth: [[2022, 710000], [2023, 880000], [2024, 1040000], [2025, 1265000]],
      assets: [['Grinding machine', 65000, 'Bill seen'], ['Raw material stock', 110000, 'Visit check'], ['Packing machine', 40000, 'Bill seen']],
      loans: [['Grinder purchase', 60000, 2024], ['Festival stock', 80000, 2025]], history: 'oooooooloooooooo', proofs: [0, 1, 2, 3, 4],
      risks: ['Groundnut prices change quickly and can reduce profit.', 'Some shop buyers pay after 30 to 45 days.'],
      req: { amount: 120000, title: 'Electric groundnut roaster', reason: 'Roasting by hand limits us to 60 kg a day. An electric roaster doubles output and keeps taste even, so we can supply two new wholesale buyers.', use: [['Electric roaster', 95000], ['Wiring and installation', 10000], ['Extra groundnut stock', 15000]], rate: 14, months: 18, funded: 70000 }
    },
    {
      id: 'imran', name: 'Imran Shaikh', type: 'person', area: 'Saat Rasta', dLat: -0.025, dLng: -0.042, work: 'Auto-rickshaw driver, 7 years', since: 2024,
      about: 'Drives his own auto on station and school routes.',
      inflow: [22, 20, 23, 21, 18, 14, 19, 22, 24, 27, 25, 23], spend: 16500, emi: 2200,
      growthLabel: 'Yearly income', growth: [[2022, 228000], [2023, 241000], [2024, 236000], [2025, 255000]],
      assets: [['Auto-rickshaw (2019)', 105000, 'RC seen'], ['Gold ornaments', 30000, 'Self-declared']],
      loans: [['Insurance and permit', 18000, 2024], ['Tyres and battery', 22000, 2025]], history: 'ooolooollooo', proofs: [0, 1, 2, 3],
      risks: ['Income drops in monsoon months and when the auto is being repaired.', '3 of 12 past instalments were paid late.', 'Already paying another EMI of ₹2,200.'],
      req: { amount: 35000, title: 'CNG kit service and engine repair', reason: 'The engine needs an overhaul and the CNG cylinder test is due. Without this work the auto cannot stay on the road and I lose my daily earnings.', use: [['Engine overhaul', 22000], ['CNG cylinder test and kit', 9000], ['Permit-related fees', 4000]], rate: 16, months: 12, funded: 8000 }
    },
    {
      id: 'rangreza', name: 'Rangreza Handloom Chadars', type: 'business', area: 'Akkalkot Road MIDC', dLat: -0.041, dLng: 0.052, work: 'Weaving unit, 14 years', since: 2023,
      about: 'Weaves cotton chadars and towels on 8 looms for traders in three states.',
      inflow: [310, 290, 335, 360, 300, 270, 285, 330, 390, 455, 470, 410], spend: 292000, emi: 18000,
      growthLabel: 'Yearly turnover', growth: [[2022, 3150000], [2023, 3480000], [2024, 3900000], [2025, 4240000]],
      assets: [['8 power looms', 960000, 'Visit check'], ['Finished stock', 420000, 'Visit check'], ['Delivery van', 210000, 'RC seen']],
      loans: [['Loom repair', 150000, 2023], ['Yarn stock', 250000, 2024], ['Dye house work', 200000, 2025]], history: 'oooooooooooooooolooooooo', proofs: [0, 1, 2, 3, 4],
      risks: ['Yarn price and trader payment delays affect cash flow.', 'Larger request: repayment depends on wedding-season sales.'],
      req: { amount: 300000, title: 'Yarn stock before wedding season', reason: 'Traders have asked for 2,400 extra chadar sets between January and April. Buying yarn now in bulk lowers our cost and secures these orders.', use: [['Cotton yarn', 240000], ['Dyes and chemicals', 40000], ['Packing material', 20000]], rate: 13, months: 24, funded: 165000 }
    },
    {
      id: 'anjali', name: 'Anjali Deshmukh', type: 'person', area: 'Navi Peth', dLat: 0.058, dLng: 0.022, work: 'Home tiffin service, 1 year', since: 2026,
      about: 'Cooks lunch tiffins for students and office staff near Navi Peth.',
      inflow: [6, 8, 9, 11, 10, 12, 14, 15, 15, 17, 18, 18], spend: 7000, emi: 0,
      growthLabel: 'Yearly income', growth: [[2025, 62000], [2026, 153000]],
      assets: [['Kitchen equipment', 18000, 'Visit check'], ['Savings', 9000, 'Statement seen']],
      loans: [], history: '', proofs: [0, 1, 2, 3],
      risks: ['First-time borrower: no repayment record yet.', 'The business is new and income history is short.'],
      req: { amount: 20000, title: 'Larger cookware and delivery boxes', reason: 'I now get more tiffin requests than my kitchen can handle. Bigger vessels and 30 steel boxes will help me serve a nearby coaching class.', use: [['Large cookware', 9000], ['30 steel tiffin boxes', 8000], ['Gas connection deposit', 3000]], rate: 14, months: 10, funded: 4000 }
    },
    {
      id: 'kavita', name: 'Kavita Mane', type: 'person', area: 'Mohol', dLat: 0.145, dLng: -0.095, work: 'Dairy farmer, 11 years', since: 2024,
      about: 'Keeps three buffaloes and sells milk to the village collection centre.',
      inflow: [26, 27, 29, 24, 21, 20, 23, 28, 30, 31, 32, 30], spend: 17500, emi: 0,
      growthLabel: 'Yearly income', growth: [[2022, 232000], [2023, 268000], [2024, 291000], [2025, 322000]],
      assets: [['3 buffaloes', 240000, 'Visit check'], ['Cattle shed', 90000, 'Self-declared'], ['Milk cans and cutter', 22000, 'Bill seen']],
      loans: [['Fodder cutter', 20000, 2024], ['Buffalo purchase', 55000, 2025]], history: 'ooooooooloooooooo', proofs: [0, 1, 2, 3, 4],
      risks: ['Animal illness can reduce milk income.', 'Fodder costs rise in summer.'],
      req: { amount: 60000, title: 'One more milking buffalo', reason: 'The collection centre can take more milk. A fourth buffalo adds about 8 litres a day, which covers the instalment with money left over.', use: [['Buffalo (part payment)', 52000], ['Insurance', 3000], ['Starting fodder', 5000]], rate: 13, months: 18, funded: 25000 }
    },
    {
      id: 'vitthal', name: 'Vitthal Steel Fabrication', type: 'business', area: 'Barshi', dLat: -0.155, dLng: -0.115, work: 'Workshop, 4 years', since: 2025,
      about: 'Makes gates, grills and farm trolley parts.',
      inflow: [105, 70, 128, 92, 60, 55, 84, 118, 75, 132, 98, 110], spend: 74000, emi: 9000,
      growthLabel: 'Yearly turnover', growth: [[2022, 640000], [2023, 920000], [2024, 1080000], [2025, 1010000]],
      assets: [['Welding sets', 55000, 'Bill seen'], ['Cutting machine', 35000, 'Self-declared']],
      loans: [['Working capital', 70000, 2025]], history: 'oolomolo', proofs: [0, 1, 3, 4],
      risks: ['Income swings widely from month to month.', '1 instalment missed and 2 paid late.', 'Turnover fell in the last full year.'],
      req: { amount: 150000, title: 'Pipe bending machine', reason: 'We currently send bending work outside and lose time and margin. Our own machine will help us take bigger gate and shed orders.', use: [['Pipe bending machine', 125000], ['Power connection upgrade', 15000], ['Transport', 10000]], rate: 17, months: 24, funded: 30000 }
    },
    {
      id: 'mauli', name: 'Mauli Prasad Bhandar', type: 'business', area: 'Pandharpur', dLat: 0.125, dLng: 0.155, work: 'Sweets and prasad shop, 8 years', since: 2025,
      about: 'Sells pedha and prasad packets near the temple road. Sales peak during yatra seasons.',
      inflow: [90, 84, 96, 110, 105, 290, 240, 98, 92, 102, 215, 108], spend: 98000, emi: 0,
      growthLabel: 'Yearly turnover', growth: [[2022, 910000], [2023, 1180000], [2024, 1330000], [2025, 1520000]],
      assets: [['Shop counter and freezer', 85000, 'Visit check'], ['Stock', 60000, 'Visit check']],
      loans: [['Freezer', 45000, 2025]], history: 'oooooooooo', proofs: [0, 1, 2, 4],
      risks: ['A large share of yearly sales comes from a few festival months.', 'Bank statement not yet verified.'],
      req: { amount: 90000, title: 'Stock for the next yatra season', reason: 'Milk, sugar and packing must be booked in advance. Early buying avoids the price jump just before the yatra.', use: [['Milk products and sugar', 65000], ['Packing boxes', 15000], ['Temporary staff', 10000]], rate: 15, months: 9, funded: 20000 }
    },
    {
      id: 'rohit', name: 'Rohit Gaikwad', type: 'person', area: 'Pune', dLat: -0.275, dLng: 0.215, work: 'Mobile repair stall, 2 years', since: 2026,
      about: 'Runs a small mobile repair stall and sells accessories.',
      inflow: [34, 28, 30, 21, 25, 19, 27, 23, 29, 20, 24, 22], spend: 19500, emi: 3500,
      growthLabel: 'Yearly income', growth: [[2024, 342000], [2025, 306000]],
      assets: [['Repair tools', 26000, 'Self-declared'], ['Accessory stock', 35000, 'Self-declared']],
      loans: [['Stall deposit', 25000, 2025]], history: 'olmolm', proofs: [0, 1],
      risks: ['Outside your area: hard to visit or follow up.', '2 instalments missed and 2 paid late.', 'Address, bank statement and work proof not verified.'],
      req: { amount: 80000, title: 'Stall expansion and new stock', reason: 'I want to rent the space next to my stall and keep more accessories to increase daily sales.', use: [['Rent deposit', 40000], ['Accessory stock', 30000], ['Display racks', 10000]], rate: 19, months: 12, funded: 6000 }
    },
    {
      id: 'greenfield', name: 'Greenfield Agro Traders', type: 'business', area: 'Latur', dLat: 0.295, dLng: -0.235, work: 'Grain trading, 3 years', since: 2025,
      about: 'Buys pulses from farmers and sells to mills.',
      inflow: [420, 380, 290, 210, 240, 190, 260, 310, 450, 520, 390, 330], spend: 305000, emi: 22000,
      growthLabel: 'Yearly turnover', growth: [[2023, 3600000], [2024, 4300000], [2025, 3990000]],
      assets: [['Weighing equipment', 60000, 'Bill seen'], ['Grain stock', 380000, 'Self-declared']],
      loans: [['Season purchase', 200000, 2025]], history: 'ooolloom', proofs: [0, 1, 3, 4],
      risks: ['Outside your area: hard to visit or follow up.', 'Commodity prices can cause sudden losses.', 'Address visit not done.'],
      req: { amount: 250000, title: 'Tur dal purchase for the season', reason: 'Buying tur at harvest and selling to mills over the following months needs more working capital.', use: [['Grain purchase', 220000], ['Storage and bags', 30000]], rate: 18, months: 12, funded: 40000 }
    }
  ];

  const DEFAULT_PERKS = [
    {
      id: 'chai', borrowerId: 'pawar', shop: 'Pawar Shengdana Chutney Unit', area: 'Budhwar Peth',
      offer: 'Complimentary roasted shengdana sample pack',
      why: 'Offered by Pawar Shengdana Chutney Unit as a community goodwill token for local supporters.',
      code: 'SAATHCHUTNEY'
    },
    {
      id: 'kirana', borrowerId: 'Aditya', shop: 'Aditya Shalgar Stitching & Studio', area: 'Jule Solapur',
      offer: '10% off uniform hemming & alteration',
      why: 'Offered by Aditya Shalgar for neighbours in her local circle.',
      code: 'SAATHSTITCH10'
    },
    {
      id: 'prasad', borrowerId: 'mauli', shop: 'Mauli Prasad Bhandar', area: 'Pandharpur',
      offer: '₹50 off festive pedha box above ₹400',
      why: 'Offered by Mauli Prasad Bhandar for visiting community members.',
      code: 'SAATHPEDHA50'
    },
    {
      id: 'loom', borrowerId: 'rangreza', shop: 'Rangreza Handloom Chadars', area: 'Akkalkot Road MIDC',
      offer: '8% off cotton chadars & bath towels',
      why: 'Offered by Rangreza Handloom Chadars for Solapur buyers.',
      code: 'SAATHLOOM8'
    }
  ];

  const DEFAULT_GPS = { lat: 17.6599, lng: 75.9064 };

  /* ================= 2. Small helpers ================= */

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const inr = n => '₹' + Math.round(n).toLocaleString('en-IN');
  const shortInr = n => n >= 100000 ? '₹' + +(n / 100000).toFixed(1) + 'L' : n >= 1000 ? '₹' + +(n / 1000).toFixed(1) + 'k' : '₹' + Math.round(n);
  const sum = a => a.reduce((x, y) => x + y, 0);
  const avg = a => a.length ? sum(a) / a.length : 0;
  const initials = name => name.trim().split(/\s+/).slice(0, 2).map(w => w[0]).join('').toUpperCase();
  const pad = n => String(n).padStart(2, '0');
  const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parseDate = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const niceDate = s => parseDate(s).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  const today = () => iso(new Date());
  const dayDiffFromToday = dueIso => {
    const startNow = new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate());
    return Math.round((parseDate(dueIso) - startNow) / 86400000);
  };
  function addMonths(date, n) {
    const last = new Date(date.getFullYear(), date.getMonth() + n + 1, 0).getDate();
    return new Date(date.getFullYear(), date.getMonth() + n, Math.min(date.getDate(), last));
  }
  const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const monthLabels = () => Array.from({ length: 12 }, (_, i) => addMonths(new Date(new Date().getFullYear(), new Date().getMonth(), 1), i - 12)
    .toLocaleDateString('en-IN', { month: 'short', year: '2-digit' }));

  function haversineKm(lat1, lng1, lat2, lng2) {
    const R = 6371;
    const toRad = x => x * Math.PI / 180;
    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
    return Number((2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))).toFixed(1));
  }

  function emiOf(amount, rate, months) {
    const r = rate / 1200;
    return r ? amount * r * Math.pow(1 + r, months) / (Math.pow(1 + r, months) - 1) : amount / months;
  }
  function schedule(amount, rate, months, start) {
    const emi = Math.round(emiOf(amount, rate, months));
    let balance = amount;
    return Array.from({ length: months }, (_, i) => {
      const interest = Math.round(balance * rate / 1200);
      const principal = i === months - 1 ? balance : Math.min(balance, emi - interest);
      balance -= principal;
      return { due: iso(addMonths(start, i + 1)), principal, interest, amount: principal + interest, paidOn: null };
    });
  }

  function context(p) {
    const inflow = p.inflow.map(v => v * 1000);
    const mean = avg(inflow);
    const cv = Math.sqrt(avg(inflow.map(v => (v - mean) ** 2))) / mean;
    const h = p.history.split('');
    const count = k => h.filter(x => x === k).length;
    const onTime = count('o'), late = count('l'), missed = count('m');
    const surplus = Math.max(mean - p.spend, 1);
    const newEmi = emiOf(p.req.amount, p.req.rate, p.req.months);
    const load = (p.emi + newEmi) / surplus;
    const record = h.length ? Math.max(0, Math.round(45 * (onTime + 0.4 * late - missed) / h.length)) : 15;
    const factors = [
      [t('repaymentHistory'), record, 45, h.length ? `${onTime} / ${h.length}` : t('noRecord')],
      [t('monthlySpend'), Math.round(25 * Math.min(1, Math.max(0, (1 - load) / 0.65))), 25, `${Math.round(load * 100)}%`],
      [t('growthLabel'), Math.round(15 * Math.max(0, 1 - cv / 0.5)), 15, `+${Math.round((1 - Math.min(0.4, cv)) * 100)}%`],
      [t('checksDone'), Math.round(15 * p.proofs.length / PROOFS.length), 15, `${p.proofs.length} / ${PROOFS.length}`]
    ];
    const score = sum(factors.map(f => f[1]));
    const label = !h.length ? t('noRecord') : score >= 75 ? t('paidOnTime') : score >= 55 ? t('late') : t('overdue');
    return { score, label, factors, mean, newEmi, load, onTime, late, missed, total: h.length, onPct: h.length ? Math.round(100 * onTime / h.length) : null };
  }

  /* ================= 3. Saved state & Distance Circle Logic ================= */

  const KEY = 'apnasaath-lend-v8';
  const blank = () => ({
    user: null,
    loggedIn: false,
    authMode: 'signin', // 'signin' | 'register'
    role: 'lender',     // 'lender' | 'borrower'
    termsAccepted: false,
    lang: 'en',
    gps: { lat: DEFAULT_GPS.lat, lng: DEFAULT_GPS.lng, status: 'default', coordsText: '17.6599° N, 75.9064° E' },
    loans: [],
    customProfiles: [],
    customPerks: [],
    compare: [],
    perks: [],
    chats: {}
  });

  let S = blank();
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (saved && Array.isArray(saved.loans)) S = Object.assign(blank(), saved);
  } catch (e) { /* storage blocked */ }

  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignore */ } };
  const t = key => (I18N[S.lang] && I18N[S.lang][key]) || I18N.en[key] || key;

  const allProfiles = () => [...(S.customProfiles || []), ...PROFILES];
  const allPerks = () => [...(S.customPerks || []), ...PERKS];
  const PROFILES = DEFAULT_PROFILES;
  const PERKS = DEFAULT_PERKS;

  function getAskerCoords(p) {
    const baseLat = Number.isFinite(S.gps.lat) ? S.gps.lat : DEFAULT_GPS.lat;
    const baseLng = Number.isFinite(S.gps.lng) ? S.gps.lng : DEFAULT_GPS.lng;
    return {
      lat: Number((baseLat + p.dLat).toFixed(5)),
      lng: Number((baseLng + p.dLng).toFixed(5))
    };
  }

  function getCircleByDistance(p) {
    const baseLat = Number.isFinite(S.gps.lat) ? S.gps.lat : DEFAULT_GPS.lat;
    const baseLng = Number.isFinite(S.gps.lng) ? S.gps.lng : DEFAULT_GPS.lng;
    const coords = getAskerCoords(p);
    const km = haversineKm(baseLat, baseLng, coords.lat, coords.lng);
    if (km <= DIST_BANDS.localMaxKm) return { tier: 'local', km, label: t('local') };
    if (km <= DIST_BANDS.nearbyMaxKm) return { tier: 'nearby', km, label: t('nearby') };
    return { tier: 'outside', km, label: t('outsideArea') };
  }

  function makeLoan(o) {
    const start = o.start || new Date();
    return {
      id: 'AS-' + Date.now().toString(36).toUpperCase().slice(-5) + Math.floor(Math.random() * 90 + 10),
      side: 'lent',
      partyId: o.partyId || null,
      party: o.party,
      purpose: o.purpose,
      amount: o.amount,
      rate: o.rate,
      months: o.months,
      signedOn: iso(start),
      signedName: o.signedName,
      schedule: schedule(o.amount, o.rate, o.months, start)
    };
  }

  function seedLoans(name) {
    const now = new Date();
    const seed = (o, paid) => {
      const loan = makeLoan(Object.assign({ signedName: name }, o));
      loan.schedule.slice(0, paid).forEach(i => { i.paidOn = i.due; });
      return loan;
    };
    return [
      seed({ partyId: 'pawar', party: 'Pawar Shengdana Chutney Unit', purpose: 'Electric groundnut roaster', amount: 20000, rate: 14, months: 18, start: addDays(addMonths(now, -9), 18) }, 8)
    ];
  }

  const profile = id => allProfiles().find(p => p.id === id);
  const lentTo = id => sum(S.loans.filter(l => l.partyId === id).map(l => l.amount));
  const fundedFor = p => p.req.funded + lentTo(p.id);
  const lendRoom = p => Math.max(0, Math.min(LIMIT.perBorrower - lentTo(p.id), p.req.amount - fundedFor(p)));
  const unpaid = l => l.schedule.filter(i => !i.paidOn);

  function getDueBadge(nextInst) {
    if (!nextInst) {
      return { cls: 'ok', text: t('statusPaid'), sub: t('fullyRepaid') };
    }
    const diff = dayDiffFromToday(nextInst.due);
    if (diff < 0) {
      return {
        cls: 'late',
        text: `${t('statusOverdue')} · ${Math.abs(diff)} ${t('daysOverdue')}`,
        sub: `${t('nextDue')} ${niceDate(nextInst.due)}`
      };
    }
    if (diff === 0) {
      return {
        cls: 'soon',
        text: `${t('statusDueSoon')} · ${t('dueToday')}`,
        sub: `${t('nextDue')} ${niceDate(nextInst.due)}`
      };
    }
    if (diff <= 7) {
      return {
        cls: 'soon',
        text: `${t('statusDueSoon')} · ${diff} ${t('daysLeft')}`,
        sub: `${t('nextDue')} ${niceDate(nextInst.due)}`
      };
    }
    return {
      cls: 'ok',
      text: `${t('statusOnTrack')} · ${diff} ${t('daysLeft')}`,
      sub: `${t('nextDue')} ${niceDate(nextInst.due)}`
    };
  }

  function getChatThread(partyKey, partyName) {
    if (!Array.isArray(S.chats[partyKey])) {
      S.chats[partyKey] = [
        {
          from: 'borrower',
          sender: partyName,
          text: `Namaste ${S.user ? S.user.name.split(' ')[0] : 'ji'}, happy to answer questions about my repayment plan and work.`,
          time: 'Demo'
        }
      ];
    }
    return S.chats[partyKey];
  }

  function sendChatMessage(partyKey, partyName, text, presetReply = '') {
    const clean = text.trim();
    if (!clean) return;
    const thread = getChatThread(partyKey, partyName);
    const nowTime = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
    thread.push({ from: 'lender', sender: S.user ? S.user.name : 'Lender', text: clean, time: nowTime });
    const replyText = presetReply || `Thanks for checking in. My scheduled instalments are tracked transparently and I will keep you updated on any payment progress.`;
    thread.push({ from: 'borrower', sender: partyName, text: replyText, time: nowTime });
    save();
  }

  /* ================= 4. Legal Modal, Win Notice & Map ================= */

  let activeModalDoc = null;

  function openLegalModal(docKey) {
    activeModalDoc = docKey;
    const modal = $('#legalModal');
    const box = $('#legalModalBox');
    const data = (LEGAL_DOCS[docKey] && LEGAL_DOCS[docKey][S.lang]) || LEGAL_DOCS[docKey].en;

    box.innerHTML = `
      <div class="modal-head">
        <h2 id="legalModalTitle">${esc(data.title)}</h2>
        <button class="icon-btn" type="button" id="closeModalX" aria-label="${esc(t('closeBtn'))}">✕</button>
      </div>
      <div class="modal-body">
        ${data.paras.map(p => `<p>${esc(p)}</p>`).join('')}
        <ul>${data.bullets.map(b => `<li>${esc(b)}</li>`).join('')}</ul>
      </div>
      <div class="modal-foot">
        <button class="btn ghost small-btn" type="button" id="closeModalOnly">${esc(t('closeBtn'))}</button>
        <button class="btn small-btn" style="flex:1" type="button" id="acceptModalBtn">${esc(t('acceptAndClose'))}</button>
      </div>
    `;
    modal.hidden = false;

    const close = () => { modal.hidden = true; activeModalDoc = null; };
    $('#closeModalX').addEventListener('click', close);
    $('#closeModalOnly').addEventListener('click', close);
    $('#acceptModalBtn').addEventListener('click', () => {
      S.termsAccepted = true;
      const loginBox = $('#acceptTermsBox');
      if (loginBox) loginBox.checked = true;
      save();
      close();
      toast(t('privacyAndLegal'));
    });
  }

  const WIN_IMAGE_PATH = 'Winners%20with%20judges.jpg';
  let winModalShown = false;

  function openWinPopup() {
    const modal = $('#legalModal');
    const box = $('#legalModalBox');
    if (!modal || !box) return;

    activeModalDoc = 'win';
    box.innerHTML = `
      <div class="modal-head">
        <h2 id="legalModalTitle">We Win 🏆</h2>
        <button class="icon-btn" type="button" id="closeWinX" aria-label="${esc(t('closeBtn'))}">✕</button>
      </div>
      <div class="modal-body">
        <span class="win-badge">Fintech2047 Champions · Team ApnaSaath</span>
        <img src="${WIN_IMAGE_PATH}" alt="Team ApnaSaath winning photo" class="win-photo" onerror="this.style.display='none'">
        <p><strong>We Win!</strong> This entire product—from <strong>Saath Circles</strong> and GPS circle discovery to borrower/lender flows, agreements, loans, and <strong>Perks</strong>—is owned exclusively by us (<strong>All Rights Reserved</strong>).</p>
        <p><strong>Warning:</strong> Do not copy, reuse, clone, or distribute our code, features, or business model without prior written permission. Only the third-party map libraries/tiles (Leaflet and OpenStreetMap) belong to their respective owners.</p>
      </div>
      <div class="modal-foot">
        <button class="btn small-btn" style="flex:1" type="button" id="closeWinBtn">Continue to ApnaSaath</button>
      </div>
    `;
    modal.hidden = false;

    const close = () => {
      modal.hidden = true;
      activeModalDoc = null;
    };
    $('#closeWinX').addEventListener('click', close);
    $('#closeWinBtn').addEventListener('click', close);
  }

  function openWinPopupOnce() {
    if (winModalShown) return;
    winModalShown = true;
    openWinPopup();
  }

  const icon = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ICON = {
    home: icon('<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>'),
    search: icon('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>'),
    loans: icon('<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>'),
    gift: icon('<path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7C9 7 7 6 7 4.5 7 3 10 2 12 7c2-5 5-4 5-2.5C17 6 15 7 12 7z"/>'),
    compare: icon('<path d="M8 4v16M16 4v16M4 8l4-4 4 4M12 16l4 4 4-4"/>'),
    back: icon('<path d="M15 5l-7 7 7 7"/>')
  };
  const logo = '<svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="9" fill="#24327a"/><circle cx="16" cy="16" r="10" fill="none" stroke="#fff" stroke-width="2"/><circle cx="16" cy="16" r="4" fill="#f2a31b"/></svg>';

  const circleShortLabel = c => c === 'local' ? t('local') : c === 'nearby' ? t('nearby') : t('outsideArea');
  const chip = c => `<span class="chip ${c}">${esc(circleShortLabel(c))}</span>`;
  const avatar = (name, type, extra = '') => `<span class="avatar ${type === 'business' ? 'business' : ''} ${extra}" aria-hidden="true">${esc(initials(name))}</span>`;
  const notice = c => `<div class="notice ${c}"><strong>${esc(CIRCLES[c].title)}</strong>${esc(CIRCLES[c].warn)}</div>`;
  const kv = (k, v) => `<div class="kv"><span>${k}</span><span>${v}</span></div>`;
  const meter = pct => `<div class="meter"><i style="width:${Math.min(100, Math.max(0, pct))}%"></i></div>`;
  const empty = (title, text, href, cta) => `<div class="card empty"><h3>${esc(title)}</h3><p class="muted">${esc(text)}</p>${href ? `<a class="btn" href="${href}">${esc(cta)}</a>` : ''}</div>`;

  function personRow(p) {
    const c = context(p);
    const dist = getCircleByDistance(p);
    return `<a class="row" href="#/p/${p.id}">${avatar(p.name, p.type)}
      <span class="mid"><span class="name">${esc(p.name)}</span><span class="sub">${esc(p.req.title)}</span>${chip(dist.tier)} <small class="muted">${esc(p.area)}</small></span>
      <span class="end"><b>${inr(p.req.amount)}</b><small>${p.req.rate}${esc(t('aYear'))}</small><small>${c.score} / 100</small></span></a>`;
  }

  function renderChatBox(partyKey, partyName) {
    const thread = getChatThread(partyKey, partyName);
    const idSafe = partyKey.replace(/[^a-zA-Z0-9_-]/g, '_');
    return `
      <div class="card">
        <h3>${esc(t('chatTitle'))} · ${esc(partyName)}</h3>
        <p class="small muted">${esc(t('chatSub'))}</p>
        <div class="prompt-chips">
          ${CHAT_PRESETS.map((pr, idx) => `<button type="button" class="prompt-chip" data-preset-key="${esc(partyKey)}" data-preset-name="${esc(partyName)}" data-preset-idx="${idx}">${esc(pr.q)}</button>`).join('')}
        </div>
        <div class="chat-thread">
          ${thread.map(m => `<div class="msg ${m.from}">${esc(m.text)}<small>${esc(m.sender)} · ${esc(m.time)}</small></div>`).join('')}
        </div>
        <form class="chat-send-row" data-chat-form="${esc(partyKey)}" data-chat-name="${esc(partyName)}">
          <input type="text" id="chatInput_${idSafe}" placeholder="${esc(t('chatPlaceholder'))}" maxlength="240" aria-label="${esc(t('chatPlaceholder'))}">
          <button type="submit" class="btn small-btn">${esc(t('sendBtn'))}</button>
        </form>
      </div>
    `;
  }

  let charts = [];
  function chart(type, labels, values, title) {
    const W = 340, H = 150, L = 40, B = 20, T = 8;
    const max = niceMax(Math.max(...values, 1));
    const iw = W - L - 4, ih = H - B - T;
    const y = v => T + ih - v / max * ih;
    const step = iw / values.length;
    const x = i => type === 'bar' ? L + step * i + step / 2 : L + 8 + (values.length > 1 ? (iw - 16) * i / (values.length - 1) : (iw - 16) / 2);
    let svg = [0, .5, 1].map(f => `<line class="grid" x1="${L}" x2="${W}" y1="${y(max * f)}" y2="${y(max * f)}"/><text x="${L - 6}" y="${y(max * f) + 4}" text-anchor="end">${shortInr(max * f)}</text>`).join('');
    if (type === 'bar') {
      const bw = Math.min(18, step - 5);
      svg += values.map((v, i) => {
        const top = y(v), h = y(0) - top, r = Math.min(4, h);
        return `<path class="bar" data-i="${i}" d="M${x(i) - bw / 2} ${y(0)}v${-(h - r)}q0 ${-r} ${r} ${-r}h${bw - 2 * r}q${r} 0 ${r} ${r}v${h - r}z"/>`;
      }).join('');
    } else {
      const pts = values.map((v, i) => `${x(i)},${y(v)}`).join(' ');
      svg += `<polygon class="area" points="${x(0)},${y(0)} ${pts} ${x(values.length - 1)},${y(0)}"/><polyline class="line" points="${pts}"/>`;
      svg += values.map((v, i) => `<circle class="dot" data-i="${i}" cx="${x(i)}" cy="${y(v)}" r="4.5"/>`).join('');
    }
    const every = values.length > 6 ? Math.ceil(values.length / 4) : 1;
    svg += labels.map((l, i) => (values.length - 1 - i) % every === 0 ? `<text x="${x(i)}" y="${H - 4}" text-anchor="middle">${l}</text>` : '').join('');
    svg += values.map((_, i) => {
      const half = type === 'bar' || values.length < 2 ? step / 2 : (iw - 16) / (values.length - 1) / 2;
      return `<rect class="hit" data-i="${i}" x="${x(i) - half}" y="0" width="${half * 2}" height="${H}"/>`;
    }).join('');
    const n = charts.push({ labels, values }) - 1;
    return `<div class="chart" data-chart="${n}"><p class="readout" aria-live="polite"></p>
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(title)}">${svg}</svg>
      <details><summary>${esc(t('howScore'))}</summary><table><tr><th>${esc(t('duration'))}</th><th>${esc(t('loanAmountLabel'))}</th></tr>${labels.map((l, i) => `<tr><td>${l}</td><td>${inr(values[i])}</td></tr>`).join('')}</table></details></div>`;
  }
  function niceMax(v) {
    const base = Math.pow(10, Math.floor(Math.log10(v)));
    return [1, 1.5, 2, 3, 4, 5, 6, 8, 10].map(m => m * base).find(m => m >= v);
  }
  function selectPoint(box, i) {
    const d = charts[box.dataset.chart];
    $('.readout', box).innerHTML = `<b>${inr(d.values[i])}</b> &nbsp;${d.labels[i]}`;
    $$('.bar, .dot', box).forEach(el => el.classList.toggle('on', +el.dataset.i === i));
  }

  let mapInstance = null;
  function mountRealMap() {
    const el = $('#gpsMap');
    if (!el) return;
    if (mapInstance) {
      mapInstance.remove();
      mapInstance = null;
    }
    const center = [
      Number.isFinite(S.gps.lat) ? S.gps.lat : DEFAULT_GPS.lat,
      Number.isFinite(S.gps.lng) ? S.gps.lng : DEFAULT_GPS.lng
    ];
    if (!window.L) {
      el.innerHTML = `<div style="padding:16px;font-size:.9rem;color:var(--muted)">${esc(S.gps.coordsText)}</div>`;
      return;
    }

    mapInstance = L.map(el, { scrollWheelZoom: false }).setView(center, 10);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      attribution: '&copy; OpenStreetMap'
    }).addTo(mapInstance);

    const nearbyCircle = L.circle(center, {
      radius: DIST_BANDS.nearbyMaxKm * 1000,
      color: '#9a5b00',
      weight: 1.8,
      dashArray: '6 5',
      fillColor: '#fdf0d8',
      fillOpacity: 0.24
    }).addTo(mapInstance);

    const localCircle = L.circle(center, {
      radius: DIST_BANDS.localMaxKm * 1000,
      color: '#0b7f5f',
      weight: 2,
      fillColor: '#e3f4ee',
      fillOpacity: 0.34
    }).addTo(mapInstance);

    L.circleMarker(center, {
      radius: 8,
      color: '#ffffff',
      weight: 2,
      fillColor: '#24327a',
      fillOpacity: 1
    }).addTo(mapInstance).bindPopup(`<strong>${esc(S.user ? S.user.name : 'You')}</strong><br>${esc(S.gps.coordsText)}`);

    const pinColor = { local: '#0b7f5f', nearby: '#9a5b00', outside: '#b92f2b' };
    allProfiles().forEach(p => {
      const pos = getAskerCoords(p);
      const dist = getCircleByDistance(p);
      L.circleMarker([pos.lat, pos.lng], {
        radius: 7,
        color: '#ffffff',
        weight: 2,
        fillColor: pinColor[dist.tier] || '#24327a',
        fillOpacity: 0.95
      }).addTo(mapInstance).bindPopup(
        `<strong>${esc(p.name)}</strong><br>${esc(p.area)} · ${esc(circleShortLabel(dist.tier))}<br>${inr(p.req.amount)}<br><a href="#/p/${p.id}">${esc(t('seeRequest'))}</a>`
      );
    });

    mapInstance.fitBounds(nearbyCircle.getBounds(), { padding: [14, 14] });
    void localCircle;
  }

  function syncGpsAutomatically() {
    if (!navigator.geolocation) {
      S.gps.status = 'fallback';
      S.gps.coordsText = `${DEFAULT_GPS.lat}° N, ${DEFAULT_GPS.lng}° E`;
      save();
      mountRealMap();
      return;
    }
    S.gps.status = 'fetching';
    navigator.geolocation.getCurrentPosition(
      pos => {
        const lat = Number(pos.coords.latitude.toFixed(4));
        const lng = Number(pos.coords.longitude.toFixed(4));
        S.gps = { lat, lng, status: 'live', coordsText: `${lat}° N, ${lng}° E` };
        save();
        if (S.loggedIn && location.hash === '#/home') render();
      },
      () => {
        S.gps.status = 'fallback';
        S.gps.coordsText = `${DEFAULT_GPS.lat}° N, ${DEFAULT_GPS.lng}° E`;
        save();
        if (S.loggedIn && location.hash === '#/home') render();
      },
      { enableHighAccuracy: true, timeout: 7000 }
    );
  }

  function mapWidget() {
    const statusText = S.gps.status === 'fetching'
      ? t('gpsFetching')
      : S.gps.status === 'live'
        ? `${t('gpsActive')} (${S.gps.coordsText})`
        : `${t('gpsFallback')} (${S.gps.coordsText})`;

    const counts = { local: 0, nearby: 0, outside: 0 };
    allProfiles().forEach(p => { counts[getCircleByDistance(p).tier] += 1; });

    return `<div class="card">
      <span class="gps-status num" id="gpsStatusText">${esc(statusText)}</span>
      <div id="gpsMap" class="map-canvas" aria-label="${esc(t('mapSection'))}"></div>
      <div class="legend-row">${Object.entries(CIRCLES).map(([k, c]) => `<a class="${k}" href="#/explore/${k}"><b>${esc(circleShortLabel(k))} (${counts[k]})</b>${esc(c.where)}</a>`).join('')}</div>
      <p class="small muted" style="margin-top:8px;text-align:center">${esc(t('mapTapHint'))}</p>
    </div>`;
  }

  /* ================= 5. Screens ================= */

  const screens = {};

  screens.login = () => {
    const isRegister = S.authMode === 'register';
    const isBorrower = S.role === 'borrower';
    const u = S.user || {};

    return {
      html: `<div class="login">
        <div class="login-hero">
          <svg viewBox="0 0 150 150" aria-hidden="true">
            <circle class="ring" cx="75" cy="75" r="68" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2" stroke-dasharray="4 7"/>
            <circle class="ring" cx="75" cy="75" r="47" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="2"/>
            <circle class="ring" cx="75" cy="75" r="26" fill="#f2a31b"/>
            <circle cx="75" cy="28" r="8" fill="#fff"/><circle cx="116" cy="98" r="8" fill="#fff"/><circle cx="23" cy="119" r="8" fill="#fff"/><circle cx="75" cy="75" r="9" fill="#24327a"/>
          </svg>
          <h1 lang="hi">अपना साथ</h1><p class="en">ApnaSaath</p><p>Apne log, apna bharosa</p>
        </div>
        <div class="weave"></div>
        <form id="authForm" novalidate>
          <div class="segmented auth-switch" role="group" aria-label="Account mode">
            <button type="button" data-auth-mode="signin" aria-pressed="${!isRegister}">${esc(t('signInTab'))}</button>
            <button type="button" data-auth-mode="register" aria-pressed="${isRegister}">${esc(t('registerTab'))}</button>
          </div>

          <label class="field"><span>${esc(t('roleLabel'))}</span>
            <div class="segmented" role="group" aria-label="${esc(t('roleLabel'))}">
              <button type="button" data-role-mode="lender" aria-pressed="${!isBorrower}">${esc(t('roleLender'))}</button>
              <button type="button" data-role-mode="borrower" aria-pressed="${isBorrower}">${esc(t('roleBorrower'))}</button>
            </div>
          </label>

          ${isRegister ? `
            <label class="field"><span>${esc(t('fullName'))}</span><input name="name" autocomplete="name" maxlength="60" placeholder="${esc(t('namePlaceholder'))}" value="${esc(u.name || '')}"></label>
            <div class="grid-2">
              <label class="field"><span>${esc(t('mobile'))}</span><input name="mobile" type="tel" inputmode="numeric" maxlength="10" placeholder="${esc(t('mobilePlaceholder'))}" value="${esc(u.mobile || '')}"></label>
              <label class="field"><span>${esc(t('email'))}</span><input name="email" type="email" autocomplete="email" maxlength="80" placeholder="${esc(t('emailPlaceholder'))}" value="${esc(u.email || '')}"></label>
            </div>
            <label class="field"><span>${esc(t('language'))}</span><select id="authLang" name="lang">${Object.entries(LANGS).map(([k, label]) => `<option value="${k}" ${S.lang === k ? 'selected' : ''}>${label}</option>`).join('')}</select></label>
            <label class="field"><span>${esc(t('panLabel'))}</span><input name="pan" maxlength="10" style="text-transform:uppercase" placeholder="${esc(t('panPlaceholder'))}" value="${esc(u.pan || '')}"></label>

            <div class="section-sub">${esc(t('bankSection'))}</div>
            <label class="field"><span>${esc(t('bankName'))}</span><input name="bankName" maxlength="60" placeholder="${esc(t('bankNamePlaceholder'))}" value="${esc(u.bankName || '')}"></label>
            <div class="grid-2">
              <label class="field"><span>${esc(t('accountNo'))}</span><input name="accountNo" inputmode="numeric" maxlength="20" placeholder="${esc(t('accountNoPlaceholder'))}" value="${esc(u.accountNo || '')}"></label>
              <label class="field"><span>${esc(t('ifscCode'))}</span><input name="ifsc" maxlength="11" style="text-transform:uppercase" placeholder="${esc(t('ifscPlaceholder'))}" value="${esc(u.ifsc || '')}"></label>
            </div>
          ` : `
            <label class="field"><span>${esc(t('fullName'))}</span><input name="name" autocomplete="name" maxlength="60" placeholder="${esc(t('namePlaceholder'))}" value=""></label>
            <label class="field"><span>${esc(t('mobileOrEmail'))}</span><input name="identifier" autocomplete="username" maxlength="80" placeholder="${esc(t('mobileOrEmailPlaceholder'))}" value=""></label>
            <label class="field"><span>${esc(t('password'))}</span><input name="password" type="password" autocomplete="current-password" maxlength="64" placeholder="${esc(t('passwordPlaceholder'))}"></label>

            <div class="totp-bar">
              <span class="notice info" style="padding:8px 10px;font-size:.84rem">${esc(t('totpCode'))}: <b>482910</b></span>
              <button type="button" class="btn ghost small-btn" id="fillTotpBtn">${esc(t('useTotp'))}</button>
            </div>
            <label class="field"><span>${esc(t('totpCode'))}</span><input name="totp" class="num" inputmode="numeric" maxlength="6" autocomplete="one-time-code" placeholder="${esc(t('totpPlaceholder'))}"></label>
          `}

          <div class="terms-box">
            <label class="check" style="padding-bottom:2px">
              <input type="checkbox" id="acceptTermsBox" ${S.termsAccepted ? 'checked' : ''}>
              <span>
                ${esc(t('acceptBothPrefix'))}
                <button type="button" class="link-btn" data-legal="privacy">${esc(t('privacyLink'))}</button>
                ${esc(t('andWord'))}
                <button type="button" class="link-btn" data-legal="terms">${esc(t('termsLink'))}</button>
                ${esc(t('acceptBothSuffix'))}
              </span>
            </label>
            <p class="terms-note">${esc(t('gpsActive'))}</p>
          </div>

          <p class="error" id="authError" role="alert"></p>
          <button class="btn" type="submit" id="authSubmitBtn">${esc(isRegister ? t('registerBtn') : t('signInBtn'))}</button>
          <button class="btn ghost" type="button" data-action="demo" style="margin-top:10px">${esc(t('demoAccount'))}</button>
          <p class="small muted" style="margin-top:14px;text-align:center">${esc(t('prototypeNote'))}</p>
        </form>
      </div>`,
      after: bindAuthForm
    };
  };

  /* ---------------- Borrower Portal Screen ---------------- */
  screens.borrower = () => {
    const myRequests = (S.customProfiles || []);
    const totalReq = sum(myRequests.map(p => p.req.amount));
    const totalFunded = sum(myRequests.map(p => fundedFor(p)));

    return {
      title: t('borrowerDashTitle'),
      tab: 'borrower',
      html: `
        <p class="hello">${esc(t('namaste'))}, <strong>${esc(S.user.name)}</strong> · <span class="chip plain">${esc(t('roleBorrower'))}</span></p>

        <div class="card summary" style="margin-bottom:18px;">
          <p class="muted">${esc(t('borrowerSummaryTitle'))}</p>
          <p class="big">${inr(totalReq)}</p>
          <dl class="stats">
            <div><dt>${esc(t('borrowerFundedLabel'))}</dt><dd class="status-paid">${inr(totalFunded)}</dd></div>
            <div><dt>${esc(t('yetToCome'))}</dt><dd>${inr(Math.max(0, totalReq - totalFunded))}</dd></div>
            <div><dt>${esc(t('borrowerOpenRequests'))}</dt><dd>${myRequests.length}</dd></div>
          </dl>
        </div>

        <form id="borrowerCreateForm" class="card" novalidate>
          <h2 style="margin-bottom:12px;">${esc(t('borrowerNewTitle'))}</h2>

          <div class="grid-2">
            <label class="field"><span>${esc(t('borrowerBusinessLabel'))}</span>
              <input name="bizName" maxlength="60" value="${esc(S.user.name)}" required>
            </label>
            <label class="field"><span>${esc(t('borrowerWorkLabel'))}</span>
              <input name="work" maxlength="60" placeholder="e.g. Food unit, 4 years" required>
            </label>
          </div>

          <div class="grid-2">
            <label class="field"><span>${esc(t('borrowerAreaLabel'))}</span>
              <input name="area" maxlength="50" value="Jule Solapur" required>
            </label>
            <label class="field"><span>${esc(t('borrowerAmountLabel'))}</span>
              <input name="amount" type="number" inputmode="numeric" min="1000" max="500000" step="500" value="35000" required>
            </label>
          </div>

          <label class="field"><span>${esc(t('borrowerTitleLabel'))}</span>
            <input name="reqTitle" maxlength="70" placeholder="e.g. Commercial mixer & packaging stock" required>
          </label>

          <label class="field"><span>${esc(t('borrowerReasonLabel'))}</span>
            <textarea name="reason" maxlength="400" placeholder="Explain how the funds will grow daily revenue and support monthly instalments..." required></textarea>
          </label>

          <div class="grid-2">
            <label class="field"><span>${esc(t('borrowerRateLabel'))}</span>
              <select name="rate">${[10, 11, 12, 13, 14, 15, 16, 18].map(r => `<option value="${r}" ${r === 13 ? 'selected' : ''}>${r}% p.a.</option>`).join('')}</select>
            </label>
            <label class="field"><span>${esc(t('borrowerTenureLabel'))}</span>
              <select name="months">${[6, 9, 12, 18, 24, 36].map(m => `<option value="${m}" ${m === 12 ? 'selected' : ''}>${m} ${esc(t('monthsLabel'))}</option>`).join('')}</select>
            </label>
          </div>

          <div class="grid-2">
            <label class="field"><span>${esc(t('borrowerInflowLabel'))}</span>
              <input name="inflow" type="number" inputmode="numeric" min="5000" step="1000" value="65000" required>
            </label>
            <label class="field"><span>${esc(t('borrowerSpendLabel'))}</span>
              <input name="spend" type="number" inputmode="numeric" min="1000" step="1000" value="42000" required>
            </label>
          </div>

          <div class="grid-2">
            <label class="field"><span>${esc(t('borrowerUseItemLabel'))}</span>
              <input name="useItem" maxlength="50" value="Equipment & working stock" required>
            </label>
            <label class="field"><span>${esc(t('borrowerAssetsLabel'))}</span>
              <input name="assetVal" type="number" inputmode="numeric" min="0" step="5000" value="150000" required>
            </label>
          </div>

          <div class="grid-2">
            <label class="field"><span>${esc(t('borrowerPerkOfferLabel'))}</span>
              <input name="perkOffer" maxlength="80" placeholder="e.g. 10% off store purchase">
            </label>
            <label class="field"><span>${esc(t('borrowerPerkCodeLabel'))}</span>
              <input name="perkCode" maxlength="16" style="text-transform:uppercase" placeholder="e.g. SAATH10">
            </label>
          </div>

          <p class="notice info" id="borrowerEmiNote" style="margin-bottom:12px;"></p>
          <p class="error" id="borrowerError" role="alert"></p>
          <button type="submit" class="btn">${esc(t('borrowerPublishBtn'))}</button>
        </form>

        ${myRequests.length ? `
          <section class="section">
            <div class="section-head"><h2>${esc(t('borrowerMyListTitle'))}</h2></div>
            <div class="list">${myRequests.map(personRow).join('')}</div>
          </section>
        ` : ''}
      `,
      after() {
        const form = $('#borrowerCreateForm');
        if (!form) return;
        const updatePreview = () => {
          const amt = Number(form.elements.amount.value) || 0;
          const rate = Number(form.elements.rate.value) || 13;
          const months = Number(form.elements.months.value) || 12;
          const emi = emiOf(amt, rate, months);
          $('#borrowerEmiNote').textContent = amt >= 1000
            ? `${t('monthlyInstalment')}: ${inr(emi)} × ${months} ${t('monthsLabel')}`
            : '';
        };
        form.addEventListener('input', updatePreview);
        updatePreview();

        form.addEventListener('submit', e => {
          e.preventDefault();
          const err = $('#borrowerError');
          err.textContent = '';

          const bizName = form.elements.bizName.value.trim() || S.user.name;
          const work = form.elements.work.value.trim() || 'Local enterprise';
          const area = form.elements.area.value.trim() || 'Solapur';
          const amount = Math.round(Number(form.elements.amount.value));
          const reqTitle = form.elements.reqTitle.value.trim();
          const reason = form.elements.reason.value.trim();
          const rate = Number(form.elements.rate.value) || 13;
          const months = Number(form.elements.months.value) || 12;
          const inflowVal = Math.max(5000, Math.round(Number(form.elements.inflow.value) || 50000));
          const spendVal = Math.max(1000, Math.round(Number(form.elements.spend.value) || 30000));
          const useItem = form.elements.useItem.value.trim() || 'Business equipment & stock';
          const assetVal = Math.max(0, Math.round(Number(form.elements.assetVal.value) || 100000));
          const perkOffer = form.elements.perkOffer.value.trim();
          const perkCode = (form.elements.perkCode.value.trim() || 'SAATHNEW').toUpperCase();

          if (!(amount >= 1000 && amount <= 500000)) {
            err.textContent = `${t('borrowerAmountLabel')} (₹1,000 – ₹5,00,000)`;
            return;
          }
          if (reqTitle.length < 4 || reason.length < 10) {
            err.textContent = `${t('borrowerTitleLabel')} & ${t('borrowerReasonLabel')}`;
            return;
          }

          const newId = 'cust_' + Date.now().toString(36);
          const kVal = Math.max(5, Math.round(inflowVal / 1000));
          const series = Array.from({ length: 12 }, (_, idx) => Math.max(4, Math.round(kVal * (0.82 + idx * 0.018))));

          S.customProfiles.unshift({
            id: newId,
            name: bizName,
            type: 'business',
            area,
            dLat: 0.015,
            dLng: 0.018,
            work,
            since: 2026,
            about: reason,
            inflow: series,
            spend: spendVal,
            emi: 0,
            growthLabel: 'Yearly turnover',
            growth: [[2025, inflowVal * 10], [2026, inflowVal * 12]],
            assets: [['Declared business assets', assetVal, 'Self-declared']],
            loans: [],
            history: 'oooooo',
            proofs: [0, 1, 2, 3],
            risks: ['New community listing; review cash flow and instalment schedule carefully.'],
            req: {
              amount,
              title: reqTitle,
              reason,
              use: [[useItem, amount]],
              rate,
              months,
              funded: 0
            }
          });

          if (perkOffer) {
            S.customPerks.unshift({
              id: 'perk_' + Date.now().toString(36),
              borrowerId: newId,
              shop: bizName,
              area,
              offer: perkOffer,
              why: `Offered by ${bizName} (${area}) for community lenders.`,
              code: perkCode
            });
          }

          save();
          render();
          toast(t('borrowerPublishedToast'));
        });
      }
    };
  };

  /* ---------------- Lender Home Screen ---------------- */
  screens.home = () => {
    if (S.role === 'borrower') return screens.borrower();

    const lent = S.loans.filter(l => l.side === 'lent');
    const paid = lent.flatMap(l => l.schedule.filter(i => i.paidOn));
    const months = Array.from({ length: 6 }, (_, i) => addMonths(new Date(new Date().getFullYear(), new Date().getMonth(), 1), i - 5));
    const totals = months.map(m => {
      const end = iso(new Date(m.getFullYear(), m.getMonth() + 1, 0));
      return sum(paid.filter(i => i.paidOn <= end).map(i => i.amount));
    });

    const summary = `<div class="card summary">
      <p class="muted">${esc(t('lentSummaryTitle'))}</p>
      <p class="big">${inr(sum(lent.map(l => l.amount)))}</p>
      <dl class="stats">
        <div><dt>${esc(t('receivedBack'))}</dt><dd>${inr(sum(paid.map(i => i.amount)))}</dd></div>
        <div><dt>${esc(t('interestEarned'))}</dt><dd class="status-paid">+${inr(sum(paid.map(i => i.interest)))}</dd></div>
        <div><dt>${esc(t('yetToCome'))}</dt><dd>${inr(sum(lent.flatMap(unpaid).map(i => i.amount)))}</dd></div>
      </dl>
      <h3 style="margin-top:16px">${esc(t('receivedChartTitle'))}</h3>
      ${chart('line', months.map(m => m.toLocaleDateString('en-IN', { month: 'short' })), totals, t('receivedChartTitle'))}
    </div>`;

    const featured = allProfiles().filter(p => getCircleByDistance(p).tier === 'local').slice(0, 4);
    return {
      tab: 'home',
      html: `<p class="hello">${esc(t('namaste'))}, <strong>${esc(S.user.name.split(' ')[0])}</strong> · ${esc(LANGS[S.lang] || 'English')}</p>
        ${summary}
        <div class="quick">
          <a href="#/explore"><i>${ICON.search}</i>${esc(t('quickExplore'))}</a>
          <a href="#/compare"><i>${ICON.compare}</i>${esc(t('quickCompare'))}</a>
          <a href="#/loans"><i>${ICON.loans}</i>${esc(t('quickLoans'))}</a>
        </div>
        <section class="section"><div class="section-head"><h2>${esc(t('mapSection'))}</h2></div>${mapWidget()}</section>
        <section class="section"><div class="section-head"><h2>${esc(t('localAsking'))}</h2><a href="#/explore">${esc(t('seeAll'))}</a></div>
          <div class="list">${featured.map(personRow).join('')}</div></section>`,
      after() {
        mountRealMap();
      }
    };
  };

  const filter = { circle: 'all', type: 'all', q: '', sort: 'near' };
  function exploreResults() {
    const order = { local: 0, nearby: 1, outside: 2 };
    const q = filter.q.trim().toLowerCase();
    const enriched = allProfiles().map(p => ({ p, dist: getCircleByDistance(p), ctx: context(p) }));
    const list = enriched.filter(({ p, dist }) =>
      (filter.circle === 'all' || dist.tier === filter.circle) &&
      (filter.type === 'all' || p.type === filter.type) &&
      (!q || `${p.name} ${p.area} ${p.work} ${p.req.title}`.toLowerCase().includes(q))
    );
    list.sort((a, b) => filter.sort === 'score' ? b.ctx.score - a.ctx.score
      : filter.sort === 'low' ? a.p.req.amount - b.p.req.amount
      : order[a.dist.tier] - order[b.dist.tier] || a.dist.km - b.dist.km);

    const warn = filter.circle !== 'all' ? notice(filter.circle) : '';
    return warn + (list.length
      ? `<p class="small muted">${list.length}</p>` + list.map(({ p }) => `<div class="list listing">${personRow(p)}
        <label class="compare-toggle"><input type="checkbox" data-compare="${p.id}" ${S.compare.includes(p.id) ? 'checked' : ''}>${esc(t('addCompare'))}</label></div>`).join('')
      : empty(t('exploreTitle'), t('searchPlaceholder')));
  }
  function compareDock() {
    const n = S.compare.length;
    return n ? `<div class="dock"><div><strong>${n}</strong><span>${esc(t('quickCompare'))}</span></div><a class="btn" href="#/compare">${esc(t('compareTitle'))}</a></div>` : '';
  }
  screens.explore = circle => {
    if (circle) filter.circle = CIRCLES[circle] ? circle : 'all';
    const group = (key, options) => `<div class="filters" role="group">${options.map(([v, label]) => `<button data-action="filter" data-key="${key}" data-value="${v}" aria-pressed="${filter[key] === v}">${esc(label)}</button>`).join('')}</div>`;
    return {
      title: t('exploreTitle'), tab: 'home', dock: compareDock(),
      html: `<div class="stack">
        <input class="search" type="search" id="search" placeholder="${esc(t('searchPlaceholder'))}" aria-label="${esc(t('searchPlaceholder'))}" value="${esc(filter.q)}">
        ${group('circle', [['all', t('allCircles')], ['local', t('local')], ['nearby', t('nearby')], ['outside', t('outsideArea')]])}
        ${group('type', [['all', t('everyone')], ['person', t('people')], ['business', t('businesses')]])}
        <label class="field" style="margin-bottom:0"><span>${esc(t('sortBy'))}</span><select id="sort">
          ${[['near', t('sortNear')], ['score', t('sortScore')], ['low', t('sortLow')]].map(([v, label]) => `<option value="${v}" ${filter.sort === v ? 'selected' : ''}>${esc(label)}</option>`).join('')}</select></label>
        <div class="stack" id="results">${exploreResults()}</div></div>`,
      after() {
        $('#search').addEventListener('input', e => { filter.q = e.target.value; $('#results').innerHTML = exploreResults(); });
        $('#sort').addEventListener('change', e => { filter.sort = e.target.value; $('#results').innerHTML = exploreResults(); });
      }
    };
  };

  screens.p = id => {
    const p = profile(id);
    if (!p) return screens.notFound();
    const c = context(p), dist = getCircleByDistance(p), funded = fundedFor(p), room = lendRoom(p), r = p.req;
    const total = sum(schedule(r.amount, r.rate, r.months, new Date()).map(i => i.amount));
    const symbol = { o: ['✓', t('onTime')], l: ['!', t('late')], m: ['✕', t('missed')] };
    const mine = lentTo(p.id);
    const inCompare = S.compare.includes(p.id);
    const fullText = funded >= r.amount ? t('funded') : t('yetToCome');
    const linkedPerks = allPerks().filter(pk => pk.borrowerId === p.id);
    return {
      title: p.name, back: true, tab: 'home',
      dock: `<div class="dock"><div><strong>${inr(r.amount)}</strong><span>${r.rate}${esc(t('aYear'))} · ${r.months} ${esc(t('monthsLabel'))}</span></div>
        <button class="btn" data-action="jump">${esc(t('seeRequest'))}</button></div>`,
      html: `<div class="stack">
        <div class="card"><div class="profile-head">${avatar(p.name, p.type, 'lg')}<div><h2>${esc(p.name)}</h2><p class="muted">${esc(p.work)}</p></div></div>
          <div class="tags">${chip(dist.tier)}<span class="chip plain">${esc(p.type === 'person' ? t('person') : t('business'))}</span><span class="chip plain">${esc(p.area)}</span><span class="chip plain">${esc(t('memberSince'))} ${p.since}</span></div>
          <p style="margin-top:12px">${esc(p.about)}</p></div>
        ${notice(dist.tier)}
        <div class="card"><div class="score-top"><div><h3>${esc(t('contextScore'))}</h3><p class="muted small">${esc(c.label)}</p></div><p class="score-num">${c.score}<small> / 100</small></p></div>
          ${meter(c.score)}
          <details><summary>${esc(t('howScore'))}</summary>${c.factors.map(f => `<div class="factor"><div><b>${esc(f[0])}</b><span>${f[1]} / ${f[2]}</span></div>${meter(100 * f[1] / f[2])}<span class="muted">${esc(f[3])}</span></div>`).join('')}
          <p class="small muted" style="margin-top:10px">${esc(t('scoreNote'))}</p></details></div>
        <div class="card"><dl class="stats two">
          <div><dt>${esc(t('avgInflow'))}</dt><dd>${inr(c.mean)}</dd></div><div><dt>${esc(t('monthlySpend'))}</dt><dd>${inr(p.spend)}</dd></div>
          <div><dt>${esc(t('runningEmis'))}</dt><dd>${p.emi ? inr(p.emi) : esc(t('none'))}</dd></div><div><dt>${esc(t('paidOnTime'))}</dt><dd>${c.onPct === null ? esc(t('noRecord')) : c.onPct + '%'}</dd></div></dl></div>
      </div>
      <section class="section"><div class="section-head"><h2>${esc(t('moneyComingIn'))}</h2></div><div class="card">${chart('bar', monthLabels(), p.inflow.map(v => v * 1000), t('moneyComingIn'))}</div></section>
      <section class="section"><div class="section-head"><h2>${esc(t('growthLabel'))}</h2></div><div class="card">${chart('line', p.growth.map(g => String(g[0])), p.growth.map(g => g[1]), t('growthLabel'))}</div></section>
      <section class="section"><div class="section-head"><h2>${esc(t('assets'))}</h2><b>${inr(sum(p.assets.map(a => a[1])))}</b></div><div class="card">
        ${p.assets.map(a => kv(`${esc(a[0])}<small>${esc(a[2])}</small>`, `<b>${inr(a[1])}</b>`)).join('')}</div></section>
      <section class="section"><div class="section-head"><h2>${esc(t('repaymentHistory'))}</h2></div><div class="card">
        ${c.total ? `<p>${c.onTime} ${esc(t('onTime'))}, ${c.late} ${esc(t('late'))}, ${c.missed} ${esc(t('missed'))}</p>
          <div class="pay-strip" role="img" aria-label="${esc(t('oldestFirst'))}">${p.history.split('').map(h => `<i class="pay ${h}" title="${esc(symbol[h][1])}">${symbol[h][0]}</i>`).join('')}</div>
          <p class="small muted" style="margin-bottom:8px">${esc(t('oldestFirst'))}</p>
          <div class="pay-key">${Object.entries(symbol).map(([k, s]) => `<span><i class="pay ${k}">${s[0]}</i>${esc(s[1])}</span>`).join('')}</div>
          <div style="margin-top:10px">${p.loans.map(l => kv(`${esc(l[0])}<small>${l[2]}</small>`, `<b>${inr(l[1])}</b>`)).join('')}</div>`
          : `<p><strong>${esc(t('noPastLoans'))}</strong></p><p class="muted">${esc(t('noRecordJudge'))}</p>`}</div></section>
      <section class="section"><div class="section-head"><h2>${esc(t('checksDone'))}</h2></div><div class="card"><ul class="proofs">
        ${PROOFS.map((n, i) => `<li class="${p.proofs.includes(i) ? '' : 'no'}">${esc(n)}${p.proofs.includes(i) ? '' : ' ' + esc(t('notChecked'))}</li>`).join('')}</ul></div></section>
      <section class="section"><div class="section-head"><h2>${esc(t('risksToKnow'))}</h2></div><div class="notice ${dist.tier === 'outside' ? 'outside' : 'nearby'}"><ul class="risks">${p.risks.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div></section>
      ${linkedPerks.length ? `<section class="section"><div class="section-head"><h2>${esc(t('perksFrom'))} ${esc(p.name)}</h2><a href="#/perks">${esc(t('allPerks'))}</a></div><div class="card">${linkedPerks.map(pk => kv(`${esc(pk.offer)}<small>${esc(pk.why)}</small>`, `<code>${esc(pk.code)}</code>`)).join('')}</div></section>` : ''}
      <section class="section">${renderChatBox(p.id, p.name)}</section>
      <section class="section card ask" id="request">
        <p class="muted">${esc(p.name)} ${esc(t('askingFor'))}</p><p class="amount">${inr(r.amount)}</p><h2>${esc(r.title)}</h2>
        <div class="reason" style="margin:12px 0"><h3>${esc(t('reason'))}</h3><p>${esc(r.reason)}</p></div>
        <h3>${esc(t('howUsed'))}</h3>${r.use.map(u => kv(esc(u[0]), `<b>${inr(u[1])}</b>`)).join('')}
        <h3 style="margin-top:14px">${esc(t('repaymentOffered'))}</h3>
        ${kv(esc(t('interest')), `<b>${r.rate}${esc(t('aYear'))}</b>`)}${kv(esc(t('duration')), `<b>${r.months} ${esc(t('monthsLabel'))}</b>`)}${kv(esc(t('monthlyInstalment')), `<b>${inr(c.newEmi)}</b>`)}${kv(esc(t('totalRepayable')), `<b>${inr(total)}</b>`)}
        <div style="margin:14px 0">${meter(100 * funded / r.amount)}<div class="loan-foot"><span>${inr(funded)} ${esc(t('funded'))}</span><span>${inr(r.amount - funded)} ${esc(t('stillNeeded'))}</span></div></div>
        ${mine ? `<p class="notice local" style="margin-bottom:12px"><strong>${esc(t('youLent'))} ${inr(mine)}</strong>${esc(t('trackLoans'))}</p>` : ''}
        ${room >= LIMIT.minLend ? `<a class="btn" href="#/agree/${p.id}">${esc(t('lendTo'))} ${esc(p.name)}</a>` : `<button class="btn" disabled>${esc(fullText)}</button>`}
        <button class="btn ghost" data-action="compare" data-id="${p.id}" style="margin-top:10px">${esc(inCompare ? t('removeCompare') : t('addCompare'))}</button>
      </section>`
    };
  };

  screens.compare = () => {
    const list = S.compare.map(profile).filter(Boolean);
    if (list.length < 2) return { title: t('compareTitle'), back: true, tab: 'home', html: empty(t('comparePickTitle'), t('comparePickText'), '#/explore', t('goExplore')) };
    const data = list.map(p => ({ p, c: context(p), dist: getCircleByDistance(p) }));
    const row = (label, fn) => `<tr><td>${esc(label)}</td>${data.map(d => `<td>${fn(d.p, d.c, d.dist)}</td>`).join('')}</tr>`;
    return {
      title: t('compareTitle'), back: true, tab: 'home',
      html: `<div class="stack"><p class="small muted">${esc(t('compareHint'))}</p><div class="table-scroll"><table class="compare">
        <tr><th>${esc(t('fullName'))}</th>${data.map(d => `<th><a href="#/p/${d.p.id}">${esc(d.p.name)}</a></th>`).join('')}</tr>
        ${row(t('allCircles'), (_p, _c, dist) => chip(dist.tier))}
        ${row(t('contextScore'), (_p, c) => `<b>${c.score}</b> / 100<br><small>${esc(c.label)}</small>`)}
        ${row(t('loanAmountLabel'), p => `<b>${inr(p.req.amount)}</b>`)}
        ${row(t('reason'), p => esc(p.req.title))}
        ${row(t('interest'), p => p.req.rate + t('aYear'))}
        ${row(t('duration'), p => p.req.months + ' ' + t('monthsLabel'))}
        ${row(t('monthlyInstalment'), (_p, c) => inr(c.newEmi))}
        ${row(t('avgInflow'), (_p, c) => inr(c.mean))}
        ${row(t('paidOnTime'), (_p, c) => c.onPct === null ? esc(t('noRecord')) : `${c.onPct}% (${c.total})`)}
        ${row(t('assets'), p => inr(sum(p.assets.map(a => a[1]))))}
        ${row(t('checksDone'), p => `${p.proofs.length} / ${PROOFS.length}`)}
        ${row('', p => `<button class="btn ghost small-btn" data-action="compare" data-id="${p.id}">${esc(t('remove'))}</button>`)}
        </table></div><p class="notice info">${esc(t('compareRateNote'))}</p></div>`
    };
  };

  /* ---------------- Updated Agreement Terms & Risk Disclosures ---------------- */
  function agreementForm({ title, lender, borrower, rate, months, circleTier, max, min }) {
    const termParas = LEGAL_DOCS.terms[S.lang].paras;
    const checks = [...LEGAL_DOCS.terms[S.lang].bullets];
    if (circleTier === 'outside') checks.push(CIRCLES.outside.warn);

    return {
      title, back: true, tab: 'home',
      html: `<form id="signForm" class="stack" novalidate>
        ${notice(circleTier)}
        <div class="card"><label class="field"><span>${esc(t('loanAmountLabel'))}</span><input id="amount" type="number" inputmode="numeric" min="${min}" max="${max}" step="500" value="${Math.min(5000, max)}"></label>
          <input id="slider" type="range" min="${min}" max="${max}" step="500" value="${Math.min(5000, max)}" aria-label="${esc(t('loanAmountLabel'))}" style="width:100%;accent-color:#24327a">
          <p class="small muted">${inr(min)} – ${inr(max)} · ${inr(LIMIT.perBorrower)}</p></div>
        <div class="card doc"><h2>${esc(t('loanAgreementTitle'))}</h2><p class="small muted">${esc(t('demoDocNote'))}</p>
          <div id="terms"></div>
          <h3>${esc(t('termsHeading'))}</h3><ol>
            <li>${esc(termParas[0])}</li>
            <li>${esc(t('monthlyInstalment'))} (${months} ${esc(t('monthsLabel'))}, ${rate}${esc(t('aYear'))}).</li>
            <li>${esc(termParas[1])}</li></ol></div>
        <div class="card"><h3>${esc(t('riskDisclosures'))}</h3>${checks.map(txt => `<label class="check"><input type="checkbox" class="agree">${esc(txt)}</label>`).join('')}</div>
        <div class="card"><label class="field signature"><span>${esc(t('typeFullNameSign'))}: ${esc(S.user.name)}</span><input id="sign" autocomplete="off" maxlength="50" placeholder="${esc(t('yourFullName'))}"></label>
          <p class="error" id="signHint" aria-live="polite"></p><button class="btn" id="signBtn" type="submit" disabled>${esc(t('signAgreementBtn'))}</button></div></form>`,
      after() {
        const form = $('#signForm'), amount = $('#amount'), slider = $('#slider'), sign = $('#sign'), btn = $('#signBtn');
        const clean = s => s.trim().replace(/\s+/g, ' ').toLowerCase();
        const value = () => Math.round(Number(amount.value));
        function update() {
          const a = value(), valid = a >= min && a <= max;
          if (valid) {
            const sch = schedule(a, rate, months, new Date());
            $('#terms').innerHTML = kv(esc(t('fullName')), esc(lender)) + kv(esc(t('person')), esc(borrower)) + kv(esc(t('loanAmountLabel')), `<b>${inr(a)}</b>`) + kv(esc(t('interest')), `${rate}${esc(t('aYear'))}`)
              + kv(esc(t('monthlyInstalment')), `<b>${inr(sch[0].amount)}</b> × ${months}`) + kv(esc(t('nextDue')), niceDate(sch[0].due)) + kv(esc(t('totalRepayable')), `<b>${inr(sum(sch.map(i => i.amount)))}</b>`);
          } else $('#terms').innerHTML = '';
          const ticked = $$('.agree').every(c => c.checked), named = clean(sign.value) === clean(S.user.name);
          btn.disabled = !(valid && ticked && named);
          $('#signHint').textContent = !valid ? `${inr(min)} – ${inr(max)}` : !ticked ? t('acceptBothPrefix') : !named ? `${esc(t('typeFullNameSign'))}: ${esc(S.user.name)}` : '';
          return !btn.disabled;
        }
        slider.addEventListener('input', () => { amount.value = slider.value; update(); });
        amount.addEventListener('input', () => { slider.value = amount.value; update(); });
        form.addEventListener('change', update);
        sign.addEventListener('input', update);
        form.addEventListener('submit', e => {
          e.preventDefault();
          if (!update()) return;
          btn.disabled = true;
          this.onSign(value(), sign.value.trim().replace(/\s+/g, ' '));
        });
        update();
      }
    };
  }

  screens.agree = id => {
    const p = profile(id);
    if (!p) return screens.notFound();
    const max = lendRoom(p);
    const dist = getCircleByDistance(p);
    if (max < LIMIT.minLend) return { title: t('tabLoans'), back: true, tab: 'home', html: empty(t('funded'), t('scoreNote'), `#/p/${p.id}`, t('seeRequest')) };
    const view = agreementForm({ title: t('reviewSignTitle'), lender: S.user.name, borrower: p.name, rate: p.req.rate, months: p.req.months, circleTier: dist.tier, max, min: LIMIT.minLend });
    view.onSign = (amount, signedName) => {
      const loan = makeLoan({ partyId: p.id, party: p.name, purpose: p.req.title, amount, rate: p.req.rate, months: p.req.months, signedName });
      S.loans.unshift(loan); save(); location.replace('#/signed/' + loan.id);
    };
    return view;
  };

  screens.signed = id => {
    const l = S.loans.find(x => x.id === id);
    if (!l) return screens.notFound();
    return {
      title: t('signedTitle'), tab: 'loans',
      html: `<div class="success"><div class="tick" aria-hidden="true">✓</div><h2>${esc(t('agreementSigned'))}</h2>
        <p class="muted">${inr(l.amount)} ${esc(t('toLabel'))} ${esc(l.party)}<br>${esc(t('agreementLabel'))} ${esc(l.id)}</p>
        <p class="notice info" style="margin-top:16px">${esc(t('demoNoMoney'))}</p>
        <a class="btn" href="#/loans">${esc(t('trackRepayments'))}</a><a class="btn ghost" href="#/agreement/${l.id}">${esc(t('viewAgreement'))}</a></div>`
    };
  };

  screens.agreement = id => {
    const l = S.loans.find(x => x.id === id);
    if (!l) return screens.notFound();
    return {
      title: t('agreementLabel'), back: true, tab: 'loans',
      html: `<div class="stack"><div class="card doc"><h2>${esc(t('loanAgreementTitle'))} ${esc(l.id)}</h2><p class="small muted">${esc(t('demoDocNote'))}</p>
        ${kv(esc(t('nextDue')), niceDate(l.signedOn))}${kv(esc(t('fullName')), esc(S.user.name))}${kv(esc(t('person')), esc(l.party))}${kv(esc(t('reason')), esc(l.purpose))}${kv(esc(t('loanAmountLabel')), inr(l.amount))}${kv(esc(t('interest')), l.rate + t('aYear'))}${kv(esc(t('duration')), l.months + ' ' + t('monthsLabel'))}
        <h3>${esc(t('signAgreementBtn'))}</h3><p class="sign-line">${esc(l.signedName)}</p>
        <h3>${esc(t('repaymentHistory'))}</h3><table><tr><th>${esc(t('nextDue'))}</th><th>${esc(t('monthlyInstalment'))}</th><th>${esc(t('paidOnTime'))}</th></tr>
        ${l.schedule.map(i => `<tr><td>${niceDate(i.due)}</td><td>${inr(i.amount)}</td><td>${i.paidOn ? `<span class="status-paid">${esc(t('statusPaid'))}</span>` : i.due < today() ? `<span class="status-late">${esc(t('statusOverdue'))}</span>` : esc(t('yetToCome'))}</td></tr>`).join('')}</table></div>
        <button class="btn ghost no-print" data-action="print">${esc(t('printPdf'))}</button></div>`
    };
  };

  let openChatLoanId = null;
  screens.loans = () => {
    const list = S.loans.filter(l => l.side === 'lent');
    const activeChatLoan = list.find(l => l.id === openChatLoanId);

    return {
      title: t('tabLoans'), tab: 'loans',
      html: `<div class="stack">
        ${list.length ? list.map(l => {
          const next = unpaid(l)[0], done = l.months - unpaid(l).length;
          const badge = getDueBadge(next);
          const chatKey = l.partyId || l.party;
          return `<article class="card loan">
            <div class="loan-head">
              <div>
                <h3>${l.partyId ? `<a href="#/p/${l.partyId}">${esc(l.party)}</a>` : esc(l.party)}</h3>
                <p class="small muted">${esc(l.purpose)}</p>
              </div>
              <div style="text-align:right">
                <b>${inr(l.amount)}</b>
                <div style="margin-top:4px"><span class="due-pill ${badge.cls} num">${esc(badge.text)}</span></div>
              </div>
            </div>
            ${meter(100 * done / l.months)}
            <div class="loan-foot"><span>${done} ${esc(t('instalmentsPaid'))} ${l.months} ${esc(t('instalmentsPaidEnd'))}</span><span>${l.rate}${esc(t('aYear'))}</span></div>
            ${next
              ? `<div class="kv"><span>${esc(badge.sub)}</span><b>${inr(next.amount)}</b></div>`
              : `<p class="status-paid" style="margin-top:10px">✓ ${esc(t('fullyRepaid'))}</p>`}
            <div class="btn-row">
              ${next ? `<button class="btn small-btn" data-action="pay" data-id="${l.id}">${esc(t('markReceived'))}</button>` : ''}
              <button class="btn ghost small-btn" data-action="toggleLoanChat" data-id="${l.id}" data-chat-key="${esc(chatKey)}" data-chat-name="${esc(l.party)}">${esc(t('chatBtn'))}</button>
              <a class="btn ghost small-btn" href="#/agreement/${l.id}">${esc(t('agreementBtn'))}</a>
            </div>
          </article>`;
        }).join('') : empty(t('lentSummaryTitle'), t('comparePickText'), '#/explore', t('goExplore'))}
        ${activeChatLoan ? renderChatBox(activeChatLoan.partyId || activeChatLoan.party, activeChatLoan.party) : ''}
        <p class="small muted">${esc(t('paymentDemoNote'))}</p></div>`
    };
  };

  screens.perks = () => {
    const unlockedPerks = allPerks().filter(p => lentTo(p.borrowerId) > 0);

    return {
      title: t('tabPerks'), tab: 'perks',
      html: `<div class="stack">
        <div class="notice perk"><strong>${esc(t('perkBannerTitle'))}</strong>${esc(t('perkBannerText'))}</div>
        ${unlockedPerks.length ? unlockedPerks.map(p => {
          const borrower = profile(p.borrowerId);
          const givenAmt = lentTo(p.borrowerId);
          return `<article class="card perk-card">
            <a class="perk-from" href="#/p/${esc(p.borrowerId)}">${esc(t('fromBorrower'))}: ${esc(borrower ? borrower.name : p.shop)} · ${esc(p.area)} · ${inr(givenAmt)}</a>
            <h3>${esc(p.offer)}</h3>
            <p class="perk-why">${esc(p.why)}</p>
            ${S.perks.includes(p.id)
              ? `<p class="code">${esc(p.code)}</p><p class="small muted" style="text-align:center;margin-top:6px">${esc(t('codeHint'))}</p>`
              : `<button class="btn ghost small-btn" data-action="perk" data-id="${esc(p.id)}">${esc(t('showCode'))}</button>`}
          </article>`;
        }).join('') : empty(t('noPerksYetTitle'), t('noPerksYetText'), '#/explore', t('goExplore'))}
      </div>`
    };
  };

  screens.account = () => {
    const u = S.user || {};
    const isBorrower = S.role === 'borrower';
    return {
      title: t('accountTitle'), back: true,
      html: `<div class="stack">
        <div class="card"><div class="profile-head">${avatar(u.name || 'Member', 'person', 'lg')}<div><h2>${esc(u.name || 'Member')}</h2><p class="muted">${esc(isBorrower ? t('borrowerAccount') : t('lenderAccount'))}</p></div></div></div>
        <div class="card">
          <h3>${esc(t('settingsTitle'))}</h3>
          <label class="field" style="margin-top:10px"><span>${esc(t('roleLabel'))}</span>
            <select id="accountRoleSelect">
              <option value="lender" ${!isBorrower ? 'selected' : ''}>${esc(t('roleLender'))}</option>
              <option value="borrower" ${isBorrower ? 'selected' : ''}>${esc(t('roleBorrower'))}</option>
            </select>
          </label>
          <label class="field"><span>${esc(t('language'))}</span>
            <select id="accountLangSelect">${Object.entries(LANGS).map(([k, label]) => `<option value="${k}" ${S.lang === k ? 'selected' : ''}>${label}</option>`).join('')}</select>
          </label>
          <p class="small muted" style="margin-bottom:8px">${esc(t('circleRuleNote'))}</p>
          <div class="btn-row">
            <button class="btn ghost small-btn" type="button" data-legal="privacy">${esc(t('privacyLink'))}</button>
            <button class="btn ghost small-btn" type="button" data-legal="terms">${esc(t('termsLink'))}</button>
          </div>
        </div>
        <div class="card">
          ${u.mobile ? kv(esc(t('mobile')), '+91 ' + esc(u.mobile)) : ''}
          ${u.email ? kv(esc(t('email')), esc(u.email)) : ''}
          ${u.pan ? kv(esc(t('panLabel')), esc(u.pan)) : ''}
          ${u.bankName ? kv(esc(t('bankName')), esc(u.bankName)) : ''}
          ${u.accountNo ? kv(esc(t('accountNo')), esc(u.accountNo)) : ''}
          ${u.ifsc ? kv(esc(t('ifscCode')), esc(u.ifsc)) : ''}
          ${kv('GPS', esc(S.gps.coordsText))}
          ${kv(esc(t('loansGiven')), S.loans.length)}
          ${kv(esc(t('acceptedTerms')), esc(t('privacyAndLegal')))}
        </div>
        <div class="card"><h3>${esc(t('safetyRulesTitle'))}</h3><ul class="risks" style="margin-top:6px"><li>${esc(t('circleRuleNote'))}</li><li>${inr(LIMIT.perBorrower)}</li><li>${LEGAL_DOCS.terms[S.lang].paras[0]}</li></ul></div>
        <button class="btn ghost" data-action="logout">${esc(t('logout'))}</button>
        <button class="btn ghost" data-action="reset">${esc(t('resetDemo'))}</button></div>`,
      after() {
        const roleSel = $('#accountRoleSelect');
        if (roleSel) {
          roleSel.addEventListener('change', e => {
            S.role = e.target.value;
            save();
            location.replace(S.role === 'borrower' ? '#/borrower' : '#/home');
          });
        }
        const sel = $('#accountLangSelect');
        if (sel) {
          sel.addEventListener('change', e => {
            S.lang = e.target.value;
            save();
            render();
            toast(`${t('language')}: ${LANGS[S.lang]}`);
          });
        }
      }
    };
  };

  screens.notFound = () => ({ title: '404', back: true, tab: 'home', html: empty(t('accountTitle'), t('prototypeNote'), '#/home', t('tabHome')) });

  /* ================= 6. Router and events ================= */

  const LENDER_TABS = [
    ['home', () => t('tabHome'), ICON.home],
    ['loans', () => t('tabLoans'), ICON.loans],
    ['perks', () => t('tabPerks'), ICON.gift]
  ];
  const BORROWER_TABS = [
    ['borrower', () => t('tabHome'), ICON.home],
    ['explore', () => t('quickExplore'), ICON.search]
  ];
  let lastHash = null, depth = -1;

  function render() {
    let [name, param] = location.hash.replace(/^#\//, '').split('/');
    if (!S.loggedIn && name !== 'login') { location.replace('#/login'); return; }
    if (S.loggedIn && (!name || name === 'login')) {
      location.replace(S.role === 'borrower' ? '#/borrower' : '#/home');
      return;
    }
    const changed = location.hash !== lastHash;
    if (history.state && typeof history.state.d === 'number') depth = history.state.d;
    else history.replaceState({ d: ++depth }, '');
    const y = window.scrollY;
    lastHash = location.hash;
    charts = [];
    const view = (screens[name] || screens.notFound)(param);
    if (name === 'explore' && param) { history.replaceState(history.state, '', '#/explore'); lastHash = '#/explore'; }

    const app = $('#app'), top = $('#topbar'), nav = $('#tabbar');
    const isHomeLike = name === 'home' || name === 'borrower';
    const tabs = S.role === 'borrower' ? BORROWER_TABS : LENDER_TABS;

    top.hidden = name === 'login';
    nav.hidden = name === 'login';
    app.classList.toggle('has-nav', name !== 'login');
    app.classList.toggle('has-dock', !!view.dock);
    if (name !== 'login') {
      top.innerHTML = (view.back ? `<button class="icon-btn" data-action="back" aria-label="${esc(t('tabHome'))}">${ICON.back}</button>` : '')
        + (isHomeLike ? `<span class="brand">${logo}ApnaSaath</span>` : `<h1>${esc(view.title)}</h1>`)
        + `<a class="avatar btn-like" href="#/account" aria-label="${esc(t('accountTitle'))}">${esc(initials(S.user.name))}</a>`;
      nav.innerHTML = tabs.map(([k, labelFn, i]) => `<a href="#/${k}" ${view.tab === k ? 'aria-current="page"' : ''}>${i}<span>${esc(labelFn())}</span></a>`).join('');
    }
    $('#view').innerHTML = view.html;
    $('#dock').innerHTML = view.dock || '';
    $$('.chart').forEach(box => selectPoint(box, charts[box.dataset.chart].values.length - 1));
    if (view.after) view.after.call(view);
    window.scrollTo(0, changed ? 0 : y);
    if (changed) $('#view').focus({ preventScroll: true });
    document.title = (view.title ? view.title + ' | ' : '') + 'ApnaSaath';
  }

  let toastTimer;
  function toast(message) {
    const tEl = $('#toast');
    tEl.textContent = message;
    tEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => tEl.classList.remove('show'), 2400);
  }

  function completeAuth(userObj) {
    const prevKey = S.user ? (S.user.mobile || S.user.email || S.user.name) : '';
    const nextKey = userObj.mobile || userObj.email || userObj.name;
    if (!S.user || prevKey !== nextKey || S.user.name !== userObj.name) {
      const currentLang = S.lang;
      const currentGps = S.gps;
      const currentTerms = S.termsAccepted;
      const currentChats = S.chats;
      const currentRole = S.role;
      const currentCustomProfiles = S.customProfiles;
      const currentCustomPerks = S.customPerks;
      S = blank();
      S.lang = currentLang;
      S.gps = currentGps;
      S.termsAccepted = currentTerms;
      S.chats = currentChats;
      S.role = currentRole;
      S.customProfiles = currentCustomProfiles;
      S.customPerks = currentCustomPerks;
      S.loans = seedLoans(userObj.name);
    }
    S.termsAccepted = true;
    S.user = Object.assign({}, S.user || {}, userObj);
    S.loggedIn = true;
    save();
    location.replace(S.role === 'borrower' ? '#/borrower' : '#/home');
    syncGpsAutomatically();
  }

  function bindAuthForm() {
    const f = $('#authForm');
    if (!f) return;

    $$('[data-auth-mode]', f).forEach(btn => {
      btn.addEventListener('click', () => {
        S.authMode = btn.dataset.authMode;
        if (S.authMode === 'signin') {
          S.lang = 'en';
        }
        save();
        render();
      });
    });

    $$('[data-role-mode]', f).forEach(btn => {
      btn.addEventListener('click', () => {
        S.role = btn.dataset.roleMode;
        save();
        render();
      });
    });

    const langSel = $('#authLang');
    if (langSel) {
      langSel.addEventListener('change', e => {
        S.lang = e.target.value;
        save();
        render();
      });
    }

    const termsBox = $('#acceptTermsBox');
    if (termsBox) {
      termsBox.addEventListener('change', e => {
        S.termsAccepted = e.target.checked;
        save();
      });
    }

    const fillTotpBtn = $('#fillTotpBtn');
    if (fillTotpBtn && f.elements.totp) {
      fillTotpBtn.addEventListener('click', () => {
        f.elements.totp.value = '482910';
        $('#authError').textContent = '';
      });
    }

    f.addEventListener('submit', e => {
      e.preventDefault();
      const error = $('#authError');
      error.textContent = '';
      const checked = $('#acceptTermsBox') && $('#acceptTermsBox').checked;

      if (S.authMode === 'register') {
        const name = f.elements.name.value.trim().replace(/\s+/g, ' ');
        const mobile = f.elements.mobile.value.trim();
        const email = f.elements.email.value.trim();
        const pan = f.elements.pan.value.trim().toUpperCase();
        const bankName = f.elements.bankName.value.trim();
        const accountNo = f.elements.accountNo.value.trim();
        const ifsc = f.elements.ifsc.value.trim().toUpperCase();

        if (name.length < 3) { error.textContent = `${esc(t('fullName'))} (3+)`; return; }
        if (!/^[6-9]\d{9}$/.test(mobile) && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          error.textContent = `${esc(t('mobile'))} / ${esc(t('email'))}`;
          return;
        }
        if (!/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(pan)) {
          error.textContent = `${esc(t('panLabel'))} (e.g. ABCDE1234F)`;
          return;
        }
        if (bankName.length < 2 || accountNo.length < 6 || !/^[A-Z]{4}0[A-Z0-9]{6}$/.test(ifsc)) {
          error.textContent = `${esc(t('bankSection'))} (${esc(t('bankName'))}, ${esc(t('accountNo'))}, ${esc(t('ifscCode'))})`;
          return;
        }
        if (!checked) {
          error.textContent = `${esc(t('acceptBothPrefix'))} ${esc(t('privacyLink'))} ${esc(t('andWord'))} ${esc(t('termsLink'))}.`;
          return;
        }

        completeAuth({
          name,
          mobile: /^[6-9]\d{9}$/.test(mobile) ? mobile : '',
          email,
          pan,
          bankName,
          accountNo,
          ifsc
        });
      } else {
        S.lang = 'en';
        const name = f.elements.name.value.trim().replace(/\s+/g, ' ');
        const identifier = f.elements.identifier.value.trim();
        const password = f.elements.password.value;
        const totp = f.elements.totp.value.trim();

        const isMobile = /^[6-9]\d{9}$/.test(identifier);
        const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(identifier);
        if (name.length < 2) {
          error.textContent = `${esc(t('fullName'))} (2+)`;
          return;
        }
        if (!isMobile && !isEmail) {
          error.textContent = `${esc(t('mobileOrEmail'))}`;
          return;
        }
        if (password.length < 4) {
          error.textContent = `${esc(t('password'))} (4+)`;
          return;
        }
        if (!/^\d{6}$/.test(totp)) {
          error.textContent = `${esc(t('totpCode'))} (6)`;
          return;
        }
        if (!checked) {
          error.textContent = `${esc(t('acceptBothPrefix'))} ${esc(t('privacyLink'))} ${esc(t('andWord'))} ${esc(t('termsLink'))}.`;
          return;
        }

        completeAuth({
          name,
          mobile: isMobile ? identifier : '',
          email: isEmail ? identifier : ''
        });
      }
    });
  }

  function toggleCompare(id) {
    if (S.compare.includes(id)) S.compare = S.compare.filter(x => x !== id);
    else if (S.compare.length >= 3) { toast('3 max'); return false; }
    else { S.compare.push(id); toast(t('addCompare')); }
    save();
    return true;
  }

  const actions = {
    demo: () => {
      S.lang = 'en';
      completeAuth({ name: 'Judges', mobile: '9000000000', email: 'judges@example.com' });
    },
    back: () => { if (depth > 0) history.back(); else location.hash = S.role === 'borrower' ? '#/borrower' : '#/home'; },
    jump: () => $('#request').scrollIntoView({ behavior: 'smooth', block: 'start' }),
    toggleLoanChat: el => {
      openChatLoanId = openChatLoanId === el.dataset.id ? null : el.dataset.id;
      render();
    },
    compare: el => {
      if (!toggleCompare(el.dataset.id)) return;
      const onProfile = location.hash.startsWith('#/p/');
      if (onProfile && S.compare.includes(el.dataset.id) && S.compare.length > 1) location.hash = '#/compare';
      else render();
    },
    pay: el => {
      const loan = S.loans.find(l => l.id === el.dataset.id), next = loan && unpaid(loan)[0];
      if (!next) return;
      next.paidOn = today(); save(); render(); toast(`${inr(next.amount)} · ${t('statusPaid')}`);
    },
    perk: el => { S.perks.push(el.dataset.id); save(); render(); },
    print: () => window.print(),
    logout: () => { S.loggedIn = false; save(); location.hash = '#/login'; },
    reset: () => {
      if (!window.confirm(t('resetDemo') + '?')) return;
      const user = S.user, lang = S.lang, gps = S.gps, terms = S.termsAccepted, authMode = S.authMode, role = S.role;
      S = blank(); S.user = user; S.lang = lang; S.gps = gps; S.termsAccepted = terms; S.authMode = authMode; S.role = role; S.loggedIn = true; S.loans = seedLoans(user.name); save();
      location.hash = S.role === 'borrower' ? '#/borrower' : '#/home';
      toast(t('resetDemo'));
    }
  };

  document.addEventListener('click', e => {
    const legalBtn = e.target.closest('[data-legal]');
    if (legalBtn) {
      openLegalModal(legalBtn.dataset.legal);
      return;
    }

    const presetBtn = e.target.closest('[data-preset-idx]');
    if (presetBtn) {
      const preset = CHAT_PRESETS[Number(presetBtn.dataset.presetIdx)];
      if (preset) {
        sendChatMessage(presetBtn.dataset.presetKey, presetBtn.dataset.presetName, preset.q, preset.a);
        render();
      }
      return;
    }

    const hit = e.target.closest('.chart .hit');
    if (hit) { selectPoint(hit.closest('.chart'), +hit.dataset.i); return; }

    const el = e.target.closest('[data-action]');
    if (el && actions[el.dataset.action]) actions[el.dataset.action](el);
  });

  document.addEventListener('submit', e => {
    const chatForm = e.target.closest('[data-chat-form]');
    if (!chatForm) return;
    e.preventDefault();
    const input = $('input', chatForm);
    if (!input || !input.value.trim()) return;
    sendChatMessage(chatForm.dataset.chatKey, chatForm.dataset.chatName, input.value);
    input.value = '';
    render();
  });

  document.addEventListener('pointerover', e => {
    const hit = e.target.closest && e.target.closest('.chart .hit');
    if (hit && e.pointerType === 'mouse') selectPoint(hit.closest('.chart'), +hit.dataset.i);
  });

  document.addEventListener('change', e => {
    const box = e.target.closest('[data-compare]');
    if (!box) return;
    if (!toggleCompare(box.dataset.compare)) box.checked = false;
    $('#dock').innerHTML = compareDock();
    $('#app').classList.toggle('has-dock', S.compare.length > 0);
  });

  window.addEventListener('keydown', e => {
    if (e.key === 'Escape' && activeModalDoc) {
      $('#legalModal').hidden = true;
      activeModalDoc = null;
    }
  });

  window.addEventListener('hashchange', render);

  render();
  openWinPopupOnce();
  if (S.loggedIn) syncGpsAutomatically();
})();
