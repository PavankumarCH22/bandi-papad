import React, { useState, useEffect } from 'react';
import PapadScene from './components/PapadScene';

export default function App() {
  const [mode, setMode] = useState('retail');
  const [language, setLanguage] = useState('en');
  const [cartCount, setCartCount] = useState(0);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [shareProductData, setShareProductData] = useState(null);
  const [showToast, setShowToast] = useState(false);

  const productPhoto = '/appalam_hero.png';
  const companyWhatsApp = '916300548790';
  const copy = {
    en: {
      navProducts: 'Appalam Varieties',
      navOrder: 'Order / Inquiry',
      heroTag: 'Traditional sun-dried - Kurnool, Andhra Pradesh',
      heroDesc: 'Authentic South Indian Appalams and Pappadams. Prepared using premium black gram flour, seasoned with traditional spices, and naturally sun-dried for unmatched crispiness.',
      viewVarieties: 'View Varieties',
      requestQuote: 'Request Quote',
      pureVeg: 'Pure Vegetarian',
      explore: 'Explore',
      varieties: 'Appalam Varieties',
      retail: 'Retail Packs',
      wholesale: 'Wholesale / Resell',
      contact: 'Get In Touch',
      formTitle: 'Wholesale Enquiry Form',
      sourceTitle: 'Sourcing Inquiry Form',
      responseTime: 'Mill desk response within 2 hours',
      name: 'Contact Person *',
      phone: 'Mobile Number *',
      profile: 'Buyer Profile *',
      cityState: 'City / State',
      flavors: 'Flavors Required',
      notes: 'Monthly Volume Target & Custom Requests',
      submit: 'Submit Sourcing Form - We will call you back',
      sent: "Sourcing Request Sent! We'll Call You shortly",
      range: 'Appalam Range',
      address: 'Address & Contact',
      shareTitle: 'Share with a Friend',
      shareDesc: 'Spread the word about traditional sun-dried Appalams!',
      shareWhatsApp: 'Share on WhatsApp',
      shareEmail: 'Send via Email',
      copyLink: 'Copy Link',
      copied: 'Copied!',
      close: 'Close',
      shareProduct: 'Share this product',
      shareHeaderBtn: '📤 Share Site'
    },
    te: {
      navProducts: 'అప్పడం రకాలు',
      navOrder: 'ఆర్డర్ / విచారణ',
      heroTag: 'సాంప్రదాయ సన్-డ్రైడ్ - కర్నూలు, ఆంధ్రప్రదేశ్',
      heroDesc: 'నిజమైన దక్షిణ భారత అప్పడాలు మరియు పప్పడాలు. నాణ్యమైన మినప పిండితో, సాంప్రదాయ మసాలాలతో, సహజంగా ఎండబెట్టి తయారు చేస్తాము.',
      viewVarieties: 'రకాలు చూడండి',
      requestQuote: 'ధర అడగండి',
      pureVeg: 'పూర్తి శాకాహారం',
      explore: 'చూడండి',
      varieties: 'అప్పడం రకాలు',
      retail: 'రిటైల్ ప్యాక్స్',
      wholesale: 'హోల్‌సేల్ / రీసేల్',
      contact: 'సంప్రదించండి',
      formTitle: 'హోల్‌సేల్ విచారణ ఫారం',
      sourceTitle: 'సోర్సింగ్ విచారణ ఫారం',
      responseTime: '2 గంటల్లో కాల్ బ్యాక్',
      name: 'సంప్రదించాల్సిన వ్యక్తి *',
      phone: 'మొబైల్ నంబర్ *',
      profile: 'కొనుగోలుదారు రకం *',
      cityState: 'సిటీ / రాష్ట్రం',
      flavors: 'కావాల్సిన రకాలు',
      notes: 'నెలవారీ పరిమాణం & ప్రత్యేక అవసరాలు',
      submit: 'విచారణ పంపండి - మేము కాల్ చేస్తాము',
      sent: 'విచారణ పంపబడింది! త్వరలో కాల్ చేస్తాము',
      range: 'అప్పడం రేంజ్',
      address: 'చిరునామా & సంప్రదింపు',
      shareTitle: 'స్నేహితుడితో పంచుకోండి',
      shareDesc: 'సాంప్రదాయ సన్-డ్రైడ్ అప్పడాల గురించి మీ స్నేహితులకు చెప్పండి!',
      shareWhatsApp: 'వాట్సాప్‌లో పంచుకోండి',
      shareEmail: 'ఈమెయిల్ ద్వారా పంపండి',
      copyLink: 'లింక్ కాపీ చేయండి',
      copied: 'కాపీ చేయబడింది!',
      close: 'మూసివేయి',
      shareProduct: 'ఈ వస్తువును పంచుకోండి',
      shareHeaderBtn: '📤 సైట్ పంచుకోండి'
    },
    ta: {
      navProducts: 'அப்பளம் வகைகள்',
      navOrder: 'ஆர்டர் / விசாரணை',
      heroTag: 'பாரம்பரிய சன்-ட்ரைட் - கர்னூல், ஆந்திரப் பிரதேசம்',
      heroDesc: 'உண்மையான தென்னிந்திய அப்பளங்கள் மற்றும் பப்படங்கள். சிறந்த உளுந்து மாவு, பாரம்பரிய மசாலா, இயற்கையாக வெயிலில் உலர்த்திய சுவை.',
      viewVarieties: 'வகைகள் பார்க்க',
      requestQuote: 'விலை கேட்க',
      pureVeg: 'முழு சைவம்',
      explore: 'பாருங்கள்',
      varieties: 'அப்பளம் வகைகள்',
      retail: 'ரீடெயில் பாக்ஸ்',
      wholesale: 'மொத்தம் / மறுவிற்பனை',
      contact: 'தொடர்பு கொள்ள',
      formTitle: 'மொத்த விசாரணை படிவம்',
      sourceTitle: 'சோர்சிంగ్ விசாரணை படிவம்',
      responseTime: '2 மணி நேரத்தில் பதில்',
      name: 'தொடர்பு நபர் *',
      phone: 'மொபைல் எண் *',
      profile: 'வாங்குபவர் வகை *',
      cityState: 'நகரம் / மாநிலம்',
      flavors: 'தேவையான வகைகள்',
      notes: 'மாதாந்திர அளவு & சிறப்பு கோரிக்கைகள்',
      submit: 'விசாரணை அனுப்பு - நாங்கள் அழைப்போம்',
      sent: 'விசாரணை அனுப்பப்பட்டது! விரைவில் அழைப்போம்',
      range: 'அப்பளம் வரிசை',
      address: 'முகவரி & தொடர்பு',
      shareTitle: 'நண்பருடன் பகிர்க',
      shareDesc: 'பாரம்பரிய வெயிலில் உலர்த்திய அப்பளங்களைப் பற்றி உங்கள் நண்பர்களிடம் சொல்லுங்கள்!',
      shareWhatsApp: 'வாட்ஸ்அப்பில் பகிர்க',
      shareEmail: 'மின்னஞ்சல் மூலம் அனுப்புக',
      copyLink: 'லிங்கை நகலெடு',
      copied: 'நகலெடுக்கப்பட்டது!',
      close: 'மூடுக',
      shareProduct: 'இந்த தயாரிப்பை பகிர்க',
      shareHeaderBtn: '📤 தளத்தை பகிர்க'
    },
    kn: {
      navProducts: 'ಹಪ್ಪಳ ವಿಧಗಳು',
      navOrder: 'ಆರ್ಡರ್ / ವಿಚಾರಣೆ',
      heroTag: 'ಪಾರಂಪರಿಕ ಸನ್-ಡ್ರೈಡ್ - ಕರ್ನೂಲ್, ಆಂಧ್ರ ಪ್ರದೇಶ',
      heroDesc: 'ನಿಜವಾದ ದಕ್ಷಿಣ ಭಾರತೀಯ ಹಪ್ಪಳಗಳು. ಉತ್ತಮ ಉದ್ದಿನ ಹಿಟ್ಟು, ಪಾರಂಪರಿಕ ಮಸಾಲೆ, ಮತ್ತು ಸಹಜವಾಗಿ ಬಿಸಿಲಿನಲ್ಲಿ ಒಣಗಿಸಿದ ರುಚಿ.',
      viewVarieties: 'ವಿಧಗಳು ನೋಡಿ',
      requestQuote: 'ಬೆಲೆ ಕೇಳಿ',
      pureVeg: 'ಪೂರ್ಣ ಸಸ್ಯಾಹಾರಿ',
      explore: 'ನೋಡಿ',
      varieties: 'ಹಪ್ಪಳ ವಿಧಗಳು',
      retail: 'ರೀಟೇಲ್ ಪ್ಯಾಕ್‌ಗಳು',
      wholesale: 'ಹೊಲ್ಸೇಲ್ / ರಿಸೇಲ್',
      contact: 'ಸಂಪರ್ಕಿಸಿ',
      formTitle: 'ಹೊಲ್ಸೇಲ್ ವಿಚಾರಣೆ ಫಾರ್ಮ್',
      sourceTitle: 'ಸೋರ್ಸಿಂಗ್ ವಿಚಾರಣೆ ಫಾರ್ಮ್',
      responseTime: '2 ಗಂಟೆಗಳೊಳಗೆ ಪ್ರತಿಕ್ರಿಯೆ',
      name: 'ಸಂಪರ್ಕ ವ್ಯಕ್ತಿ *',
      phone: 'ಮೊಬೈಲ್ ಸಂಖ್ಯೆ *',
      profile: 'ಖರೀದಿದಾರರ ಪ್ರೊಫೈಲ್ *',
      cityState: 'ನಗರ / ರಾಜ್ಯ',
      flavors: 'ಬೇಕಾದ ವಿಧಗಳು',
      notes: 'ತಿಂಗಳ ಪ್ರಮಾಣ & ವಿಶೇಷ ಬೇಡಿಕೆಗಳು',
      submit: 'ವಿಚಾರಣೆ ಕಳುಹಿಸಿ - ನಾವು ಕರೆ ಮಾಡುತ್ತೇವೆ',
      sent: 'ವಿಚಾರಣೆ ಕಳುಹಿಸಲಾಗಿದೆ! ಶೀಘ್ರದಲ್ಲೇ ಕರೆ ಮಾಡುತ್ತೇವೆ',
      range: 'ಹಪ್ಪಳ ಶ್ರೇಣಿ',
      address: 'ವಿಳಾಸ & ಸಂಪರ್ಕ',
      shareTitle: 'ಸ್ನೇಹಿತರೊಂದಿಗೆ ಹಂಚಿಕೊಳ್ಳಿ',
      shareDesc: 'ಸಾಂಪ್ರದಾಯಿಕ ಬಿಸಿಲಿನಲ್ಲಿ ಒಣಗಿಸಿದ ಹಪ್ಪಳಗಳ ಬಗ್ಗೆ ಸ್ನೇಹಿತರಿಗೆ ತಿಳಿಸಿ!',
      shareWhatsApp: 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಹಂಚಿಕೊಳ್ಳಿ',
      shareEmail: 'ಇಮೇಲ್ ಮೂಲಕ ಕಳುಹಿಸಿ',
      copyLink: 'ಲಿಂಕ್ ನಕಲಿಸಿ',
      copied: 'ನಕಲಿಸಲಾಗಿದೆ!',
      close: 'ಮುಚ್ಚಿ',
      shareProduct: 'ಈ ಉತ್ಪನ್ನವನ್ನು ಹಂಚಿಕೊಳ್ಳಿ',
      shareHeaderBtn: '📤 ಸೈಟ್ ಹಂಚಿಕೊಳ್ಳಿ'
    },
    ml: {
      navProducts: 'പപ്പടം ഇനങ്ങൾ',
      navOrder: 'ഓർഡർ / അന്വേഷണം',
      heroTag: 'പരമ്പരാഗത സൺ-ഡ്രൈഡ് - കർണൂൾ, ആന്ധ്ര പ്രദേശ്',
      heroDesc: 'യഥാർത്ഥ ദക്ഷിണേന്ത്യൻ അപ്പളം, പപ്പടം. മികച്ച ഉഴുന്ന് മാവ്, പരമ്പരാഗത മസാലകൾ, സ്വാഭാവികമായി വെയിലത്ത് ഉണക്കിയ രുചി.',
      viewVarieties: 'ഇനങ്ങൾ കാണുക',
      requestQuote: 'വില ചോദിക്കുക',
      pureVeg: 'പൂർണ്ണ സസ്യാഹാരം',
      explore: 'കാണുക',
      varieties: 'പപ്പടം ഇനങ്ങൾ',
      retail: 'റീട്ടെയിൽ പാക്കുകൾ',
      wholesale: 'ഹോൾസെയിൽ / റീസെയിൽ',
      contact: 'ബന്ധപ്പെടുക',
      formTitle: 'ഹോൾസെയിൽ അന്വേഷണം ഫോം',
      sourceTitle: 'സോഴ്‌സിംഗ് അന്വേഷണം ഫോം',
      responseTime: '2 മണിക്കൂറിനകം മറുപടി',
      name: 'ബന്ധപ്പെടേണ്ട വ്യക്തി *',
      phone: 'മൊബൈൽ നമ്പർ *',
      profile: 'വാങ്ങുന്നവരുടെ പ്രൊഫൈൽ *',
      cityState: 'നഗരം / സംസ്ഥാനം',
      flavors: 'ആവശ്യമായ ഇനങ്ങൾ',
      notes: 'മാസ വോള്യം & പ്രത്യേക അഭ്യർത്ഥനകൾ',
      submit: 'അനേഷണം അയക്കുക - ഞങ്ങൾ വിളിക്കും',
      sent: 'അന്വേഷണം അയച്ചു! ഉടൻ വിളിക്കും',
      range: 'പപ്പടം ശ്രേണി',
      address: 'വിലാസം & ബന്ധപ്പെടുക',
      shareTitle: 'ഒരു സുഹൃത്തുമായി പങ്കിടുക',
      shareDesc: 'പരമ്പരാഗതമായി വെയിലത്ത് ഉണക്കിയ പപ്പടങ്ങളെക്കുറിച്ച് നിങ്ങളുടെ സുഹൃത്തുക്കളോട് പറയുക!',
      shareWhatsApp: 'വാട്സാപ്പിൽ പങ്കിടുക',
      shareEmail: 'ഇമെയിൽ വഴി അയക്കുക',
      copyLink: 'ലിങ്ക് കോപ്പി ചെയ്യുക',
      copied: 'കോപ്പി ചെയ്തു!',
      close: 'അടയ്ക്കുക',
      shareProduct: 'ഈ ഉൽപ്പന്നം പങ്കിടുക',
      shareHeaderBtn: '📤 സൈറ്റ് പങ്കിടുക'
    }
  };

  const t = copy[language];
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    profile: '',
    cityState: '',
    flavor: '',
    notes: ''
  });

  // Sync body class for wholesale-mode styling
  useEffect(() => {
    document.body.className = mode === 'wholesale' ? 'wholesale-mode' : '';
  }, [mode]);

  // Handle direct sharing linking (scroll and pulse highlight)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const productIdStr = params.get('product');
    if (productIdStr) {
      const productId = parseInt(productIdStr, 10);
      const timer = setTimeout(() => {
        const card = document.querySelector(`.product-card[data-id="${productId}"]`);
        if (card) {
          card.scrollIntoView({ behavior: 'smooth', block: 'center' });
          card.classList.add('shared-highlight');
          setTimeout(() => {
            card.classList.remove('shared-highlight');
          }, 4000);
        }
      }, 800); // Wait for IntersectionObserver and ThreeJS to initialize
      return () => clearTimeout(timer);
    }
  }, []);

  // IntersectionObserver for scroll fade-in
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.style.opacity = '1';
          e.target.style.transform = 'translateY(0)';
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.product-card').forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(24px)';
      el.style.transition = 'opacity 0.5s ease, transform 0.5s ease, box-shadow 0.25s, border-color 0.25s';
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleShareSite = () => {
    setShareProductData(null);
    setIsShareModalOpen(true);
  };

  const handleShareProduct = (product) => {
    setShareProductData(product);
    setIsShareModalOpen(true);
  };

  const getShareUrl = () => {
    if (shareProductData) {
      return `${window.location.origin}${window.location.pathname}?product=${shareProductData.id}`;
    }
    return `${window.location.origin}${window.location.pathname}`;
  };

  const handleCopyLink = () => {
    const url = getShareUrl();
    navigator.clipboard.writeText(url).then(() => {
      setShowToast(true);
      setTimeout(() => setShowToast(false), 2000);
    }).catch(err => {
      console.error('Could not copy link', err);
    });
  };

  const handleWebShare = async () => {
    const title = shareProductData ? `Bandi Papad - ${shareProductData.name}` : `Bandi Papad — Wholesale & Retail`;
    const text = shareProductData 
      ? `Check out "${shareProductData.name}" on Bandi Papad! 🍃 Sun-dried, authentic South Indian taste.`
      : `Authentic South Indian Appalams and Pappadams since 1998.`;
    const url = getShareUrl();
    try {
      if (navigator.share) {
        await navigator.share({ title, text, url });
      } else {
        handleCopyLink();
      }
    } catch (err) {
      console.log("Web Share error or cancelled", err);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAddToCart = (e, productName) => {
    setCartCount(prev => prev + 1);

    const btn = e.currentTarget;
    const originalText = btn.textContent;
    btn.textContent = '✓ Added to Inquiry!';
    btn.style.background = 'var(--green-light)';
    btn.style.color = 'white';

    setTimeout(() => {
      btn.textContent = originalText;
      btn.style.background = '';
      btn.style.color = '';
    }, 1800);

    const cart = document.getElementById('cartBtn');
    if (cart) {
      cart.style.transform = 'scale(1.3)';
      setTimeout(() => cart.style.transform = '', 300);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.profile) {
      alert('Please fill out all required fields (*).');
      return;
    }

    const message = [
      'New Bandi Papad enquiry',
      '',
      `Name: ${formData.name}`,
      `Phone: ${formData.phone}`,
      `Buyer Profile: ${formData.profile}`,
      `City / State: ${formData.cityState || 'Not provided'}`,
      `Product: ${formData.flavor || 'Mixed / Not selected'}`,
      `Requirement: ${formData.notes || 'Not provided'}`
    ].join('\n');

    window.open(`https://wa.me/${companyWhatsApp}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    setFormSubmitted(true);
    setFormData({
      name: '',
      phone: '',
      profile: '',
      cityState: '',
      flavor: '',
      notes: ''
    });
    setTimeout(() => setFormSubmitted(false), 5000);
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const renderProductIcon = (id) => {
    switch (id) {
      case 1: // Madurai Plain Appalam
        return (
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="50" cy="50" r="42" fill="#E6CE9D" stroke="#D1B884" strokeWidth="1.5" />
            <path d="M 50,11 A 39,39 0 0 1 89,50 A 39,39 0 0 1 50,89 A 39,39 0 0 1 11,50" fill="none" stroke="#FAF2D3" strokeWidth="1.2" strokeDasharray="3 3" />
            <circle cx="45" cy="35" r="1.5" fill="#3D2D1E" />
            <circle cx="58" cy="52" r="1.2" fill="#2B2B2B" />
            <circle cx="36" cy="58" r="1.5" fill="#2B2B2B" />
            <circle cx="52" cy="65" r="1" fill="#3D2D1E" />
            <circle cx="62" cy="38" r="1.3" fill="#2B2B2B" />
            <circle cx="48" cy="48" r="1.5" fill="#3D2D1E" />
          </svg>
        );
      case 2: // Vellulli (Garlic) Appadalu
        return (
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="50" cy="50" r="42" fill="#FCE1D4" stroke="#E5BCA8" strokeWidth="1.5" />
            <rect x="38" y="30" width="3" height="3" transform="rotate(45 38 30)" fill="#D9383A" />
            <rect x="62" y="48" width="4" height="2" transform="rotate(15 62 48)" fill="#D9383A" />
            <rect x="42" y="60" width="3" height="3" transform="rotate(70 42 60)" fill="#D9383A" />
            <path d="M 50,42 C 48,42 47,44 47,46 C 47,49 50,51 50,51 C 50,51 53,49 53,46 C 53,44 52,42 50,42 Z" fill="#FFFDF9" stroke="#E5BCA8" strokeWidth="0.8" />
            <path d="M 58,58 C 56,58 55,60 55,62 C 55,65 58,67 58,67 C 58,67 61,65 61,62 C 61,60 60,58 58,58 Z" fill="#FFFDF9" stroke="#E5BCA8" strokeWidth="0.8" />
            <ellipse cx="32" cy="46" rx="2" ry="0.8" transform="rotate(30 32 46)" fill="#7E563E" />
            <ellipse cx="56" cy="34" rx="2.2" ry="0.7" transform="rotate(-20 56 34)" fill="#7E563E" />
          </svg>
        );
      case 3: // Milagu (Pepper) Appalam
        return (
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="50" cy="50" r="42" fill="#EAE5D9" stroke="#C3BBAF" strokeWidth="1.5" />
            <circle cx="34" cy="42" r="2.2" fill="#1C1514" />
            <circle cx="58" cy="36" r="1.8" fill="#2B201E" />
            <circle cx="64" cy="58" r="2.4" fill="#1C1514" />
            <circle cx="44" cy="62" r="1.6" fill="#2B201E" />
            <circle cx="48" cy="48" r="2" fill="#1C1514" />
            <circle cx="38" cy="32" r="0.8" fill="#1C1514" opacity="0.6" />
            <circle cx="52" cy="38" r="0.9" fill="#1C1514" opacity="0.6" />
            <circle cx="52" cy="56" r="0.7" fill="#1C1514" opacity="0.6" />
            <circle cx="68" cy="46" r="0.8" fill="#1C1514" opacity="0.6" />
            <circle cx="32" cy="54" r="0.9" fill="#1C1514" opacity="0.6" />
          </svg>
        );
      case 4: // Javvarisi Vadam (Sago)
        return (
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="40" cy="44" r="12" fill="#FFFFFF" stroke="#ABC1E5" strokeWidth="1.2" />
            <circle cx="58" cy="42" r="14" fill="#FFFFFF" stroke="#ABC1E5" strokeWidth="1.2" />
            <circle cx="50" cy="60" r="13" fill="#FFFFFF" stroke="#ABC1E5" strokeWidth="1.2" />
            <circle cx="36" cy="40" r="2.2" fill="#E8F2FF" />
            <circle cx="44" cy="46" r="1.5" fill="#E8F2FF" />
            <circle cx="56" cy="38" r="2.2" fill="#E8F2FF" />
            <circle cx="62" cy="46" r="2.5" fill="#E8F2FF" />
            <circle cx="46" cy="58" r="2.2" fill="#E8F2FF" />
            <circle cx="54" cy="62" r="2.5" fill="#E8F2FF" />
          </svg>
        );
      case 5: // Kerala Ney-Pappadam
        return (
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="54" cy="52" r="38" fill="rgba(0,0,0,0.06)" />
            <circle cx="50" cy="48" r="38" fill="#E3ECC9" stroke="#C0D199" strokeWidth="1.5" />
            <circle cx="48" cy="46" r="30" fill="#EAF3D3" stroke="#CBE0A3" strokeWidth="1" />
            <path d="M 28,34 A 25,25 0 0 1 66,24" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.65" />
          </svg>
        );
      case 6: // Guntur Karam Appadalu
        return (
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="50" cy="50" r="42" fill="#FEDCD2" stroke="#E79F8C" strokeWidth="1.5" />
            <circle cx="42" cy="46" r="5" fill="#E76F51" opacity="0.15" />
            <circle cx="56" cy="58" r="7" fill="#E76F51" opacity="0.15" />
            <ellipse cx="36" cy="38" rx="2.5" ry="0.8" transform="rotate(45 36 38)" fill="#5C4033" />
            <ellipse cx="62" cy="42" rx="2.5" ry="0.8" transform="rotate(-30 62 42)" fill="#5C4033" />
            <ellipse cx="48" cy="62" rx="2.5" ry="0.8" transform="rotate(15 48 62)" fill="#5C4033" />
            <path d="M 46,36 C 45,32 48,30 48,30 C 48,30 48,33 47,35 C 50,38 52,42 53,46 C 54,51 52,55 49,57 C 47,59 45,61 44,63 C 44,63 43,62 44,60 C 45,57 47,54 48,51 C 49,46 48,41 46,36 Z" fill="#D9383A" />
          </svg>
        );
      default:
        return null;
    }
  };

  const products = [
    {
      id: 1,
      name: "Madurai Plain Appalam",
      desc: "Classic South Indian thin urad dal appalam. Prepared with pure stone-ground black gram flour.",
      badge: "Madurai Special",
      imgClass: "prod-img-1",
      image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Appalam.jpg?width=900",
      badgeClass: "b-madurai",
      colors: { primary: '#E8D9BE', secondary: '#D9A441' },
      retail: [
        { size: "50g (8-10 pcs)", price: "₹ 12" },
        { size: "100g (16-20 pcs)", price: "₹ 22" },
        { size: "250g (40-50 pcs)", price: "₹ 50", highlight: true },
        { size: "500g (80-100 pcs)", price: "₹ 95" }
      ],
      wholesale: [
        { qty: "25–50 kg", rate: "₹ 120/kg" },
        { qty: "51–100 kg", rate: "₹ 105/kg", highlight: true },
        { qty: "101–500 kg", rate: "₹ 92/kg" },
        { qty: "500 kg+", rate: "₹ 85/kg" }
      ]
    },
    {
      id: 2,
      name: "Vellulli (Garlic) Appadalu",
      desc: "Infused with fresh crushed garlic cloves, red chili flakes, and sesame seeds. Spiced and aromatic.",
      badge: "Andhra Special",
      imgClass: "prod-img-2",
      image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Indian%20Papadum.jpg?width=900",
      badgeClass: "b-andhra",
      colors: { primary: '#A7CFA0', secondary: '#FFFFFF' },
      retail: [
        { size: "50g (8-10 pcs)", price: "₹ 15" },
        { size: "100g (16-20 pcs)", price: "₹ 28" },
        { size: "250g (40-50 pcs)", price: "₹ 60", highlight: true },
        { size: "500g (80-100 pcs)", price: "₹ 115" }
      ],
      wholesale: [
        { qty: "25–50 kg", rate: "₹ 145/kg" },
        { qty: "51–100 kg", rate: "₹ 130/kg", highlight: true },
        { qty: "101–500 kg", rate: "₹ 115/kg" },
        { qty: "500 kg+", rate: "₹ 100/kg" }
      ]
    },
    {
      id: 3,
      name: "Milagu (Pepper) Appalam",
      desc: "Prepared with freshly cracked Malabar black peppercorns. Bold, spicy, and perfectly traditional.",
      badge: "Pepper Gold",
      image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Papad%20(roasted).jpg?width=900",
      imgClass: "prod-img-3",
      badgeClass: "b-tamil",
      colors: { primary: '#111111', secondary: '#D9A441' },
      retail: [
        { size: "50g (8-10 pcs)", price: "₹ 15" },
        { size: "100g (16-20 pcs)", price: "₹ 28" },
        { size: "250g (40-50 pcs)", price: "₹ 60", highlight: true },
        { size: "500g (80-100 pcs)", price: "₹ 115" }
      ],
      wholesale: [
        { qty: "25–50 kg", rate: "₹ 145/kg" },
        { qty: "51–100 kg", rate: "₹ 130/kg", highlight: true },
        { qty: "101–500 kg", rate: "₹ 115/kg" },
        { qty: "500 kg+", rate: "₹ 100/kg" }
      ]
    },
    {
      id: 4,
      name: "Javvarisi Vadam (Sago)",
      desc: "Traditional sun-dried sago and rice flour pellets. Puffs up extremely light and crispy.",
      badge: "Sago Crisp",
      image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Sabudana%20Papad.jpg?width=900",
      imgClass: "prod-img-4",
      badgeClass: "b-vadam",
      colors: { primary: '#FFFFFF', secondary: '#BFC3C7' },
      retail: [
        { size: "100g (approx)", price: "₹ 25" },
        { size: "250g (approx)", price: "₹ 55" },
        { size: "500g (approx)", price: "₹ 100", highlight: true },
        { size: "1 kg (approx)", price: "₹ 190" }
      ],
      wholesale: [
        { qty: "25–50 kg", rate: "₹ 150/kg" },
        { qty: "51–100 kg", rate: "₹ 135/kg", highlight: true },
        { qty: "101–500 kg", rate: "₹ 118/kg" },
        { qty: "500 kg+", rate: "₹ 105/kg" }
      ]
    },
    {
      id: 5,
      name: "Kerala Ney-Pappadam",
      desc: "Traditional small, thick pappadams made with coconut oil and ghee that balloon up when fried.",
      badge: "Kerala Ney",
      image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Kerala%20Papadam.jpeg?width=900",
      imgClass: "prod-img-5",
      badgeClass: "b-kerala",
      colors: { primary: '#F2D25C', secondary: '#D9A441' },
      retail: [
        { size: "50g (12-15 pcs)", price: "₹ 18" },
        { size: "100g (25-30 pcs)", price: "₹ 32" },
        { size: "250g (65-75 pcs)", price: "₹ 75", highlight: true },
        { size: "500g (130-150 pcs)", price: "₹ 140" }
      ],
      wholesale: [
        { qty: "25–50 kg", rate: "₹ 180/kg" },
        { qty: "51–100 kg", rate: "₹ 165/kg", highlight: true },
        { qty: "101–500 kg", rate: "₹ 145/kg" },
        { qty: "500 kg+", rate: "₹ 130/kg" }
      ]
    },
    {
      id: 6,
      name: "Guntur Karam Appadalu",
      desc: "Spiced with fiery Guntur red chilies and cumin seeds. Extra spicy flavor for hot meals.",
      badge: "Fiery Hot",
      image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Fried%20Masala%20Papad.jpg?width=900",
      imgClass: "prod-img-6",
      badgeClass: "b-guntur",
      colors: { primary: '#C73324', secondary: '#F07A22' },
      retail: [
        { size: "50g (8-10 pcs)", price: "₹ 15" },
        { size: "100g (16-20 pcs)", price: "₹ 28" },
        { size: "250g (40-50 pcs)", price: "₹ 60", highlight: true },
        { size: "500g (80-100 pcs)", price: "₹ 115" }
      ],
      wholesale: [
        { qty: "25–50 kg", rate: "₹ 140/kg" },
        { qty: "51–100 kg", rate: "₹ 125/kg", highlight: true },
        { qty: "101–500 kg", rate: "₹ 110/kg" },
        { qty: "500 kg+", rate: "₹ 95/kg" }
      ]
    }
  ];

  return (
    <>
      {/* HEADER */}
      <header>
        <div className="logo">
          <img src="/logo.png" alt="Bandi Papad Logo" style={{ height: '40px', width: '40px', borderRadius: '50%', border: '1.5px solid var(--mustard)' }} />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span className="logo-main">Bandi Papad</span>
            <span className="logo-sub">Traditional South Indian Appalams</span>
          </div>
        </div>
        <nav>
          <a href="#products" onClick={(e) => { e.preventDefault(); scrollToSection('products'); }}>{t.navProducts}</a>
          <a href="#order" onClick={(e) => { e.preventDefault(); scrollToSection('order'); }}>{t.navOrder}</a>
        </nav>
        <div className="header-actions">
          <select className="language-select" value={language} onChange={(e) => setLanguage(e.target.value)} aria-label="Select language">
            <option value="en">English</option>
            <option value="te">తెలుగు</option>
            <option value="ta">தமிழ்</option>
            <option value="kn">ಕನ್ನಡ</option>
            <option value="ml">മലയാളം</option>
          </select>
          <button className="header-share-btn" onClick={handleShareSite} aria-label={t.shareHeaderBtn}>
            {t.shareHeaderBtn}
          </button>
          <div className="header-badge">📞 +91 63005 48790</div>
        </div>
      </header>

      {/* HERO */}
      <div className="hero">
        <PapadScene />
        <div className="hero-pattern"></div>
        <div className="hero-tag">🍃 {t.heroTag}</div>
        <h1>Bandi<br /><span>Papad</span></h1>
        <p className="hero-desc">
          {t.heroDesc}
        </p>
        <div className="hero-cta">
          <a href="#products" className="btn-primary" onClick={(e) => { e.preventDefault(); scrollToSection('products'); }}>{t.viewVarieties}</a>
          <a href="#order" className="btn-outline" onClick={(e) => { e.preventDefault(); scrollToSection('order'); }}>{t.requestQuote}</a>
        </div>
      </div>

      {/* PRODUCTS SECTION */}
      <section className="products-section" id="products">
        <div className="section-header">
          <div className="section-eyebrow">🔥 {t.pureVeg}</div>
          <h2 className="section-title">{t.explore} <span>{t.varieties}</span></h2>
        </div>

        {/* BUYER TOGGLE */}
        <div className="buyer-toggle">
          <button className={`toggle-btn ${mode === 'retail' ? 'active' : ''}`} onClick={() => setMode('retail')}>🛒 {t.retail}</button>
          <button className={`toggle-btn ${mode === 'wholesale' ? 'active' : ''}`} onClick={() => setMode('wholesale')}>🏭 {t.wholesale}</button>
        </div>

        <div className="products-grid">
          {products.map(prod => (
            <div
              className="product-card"
              key={prod.id}
              data-id={prod.id}
              style={{
                '--flavor-primary': prod.colors.primary,
                '--flavor-secondary': prod.colors.secondary
              }}
            >
              <div className={`product-img ${prod.imgClass}`}>
                <div className="pack-logo">Bandi Papad Naturals</div>
                <img
                  src={prod.image}
                  alt={prod.name}
                  className="product-photo"
                  onError={(event) => {
                    if (event.currentTarget.src.endsWith(productPhoto)) {
                      event.currentTarget.style.display = 'none';
                      return;
                    }
                    event.currentTarget.src = productPhoto;
                  }}
                />
                {renderProductIcon(prod.id)}
                <div className="badge-veg"></div>
                {prod.badge && <div className={`badge-bestseller ${prod.badgeClass}`}>{prod.badge}</div>}
              </div>
              <div className="product-body">
                <div className="flavor-band"></div>
                <h3 className="product-name">{prod.name}</h3>
                <div className="product-desc">{prod.desc}</div>
                
                {mode === 'retail' ? (
                  <div className="price-retail">
                    <table className="price-table">
                      <thead>
                        <tr><th>Pack Size</th><th>Price (₹)</th></tr>
                      </thead>
                      <tbody>
                        {prod.retail.map((r, i) => (
                          <tr key={i} className={r.highlight ? 'highlight' : ''}>
                            <td>{r.size}</td>
                            <td>{r.price}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="price-wholesale">
                    <table className="price-table">
                      <thead>
                        <tr><th>Quantity</th><th>Rate/kg (₹)</th></tr>
                      </thead>
                      <tbody>
                        {prod.wholesale.map((w, i) => (
                          <tr key={i} className={w.highlight ? 'highlight' : ''}>
                            <td className="qty">{w.qty}</td>
                            <td>{w.rate}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                <div className="card-actions">
                  <button className="add-btn" onClick={(e) => handleAddToCart(e, prod.name)}>+ Add to Enquiry</button>
                  <button className="share-card-btn" onClick={() => handleShareProduct(prod)} aria-label={t.shareProduct}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: '16px', height: '16px' }}>
                      <circle cx="18" cy="5" r="3" />
                      <circle cx="6" cy="12" r="3" />
                      <circle cx="18" cy="19" r="3" />
                      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                      <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ORDER FORM */}
      <section className="order-section" id="order">
        <div className="section-header">
          <div className="section-eyebrow">📋 {t.contact}</div>
          <h2 className="section-title">{t.formTitle}</h2>
        </div>
        <div className="order-form-wrap">
          <div className="form-header">
            <h3>{t.sourceTitle}</h3>
            <span>{t.responseTime}</span>
          </div>
          <form className="form-body" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">{t.name}</label>
                <input
                  className="form-input"
                  type="text"
                  name="name"
                  placeholder="Kalyan Kumar"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">{t.phone}</label>
                <input
                  className="form-input"
                  type="tel"
                  name="phone"
                  placeholder="+91 63005 48790"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">{t.profile}</label>
                <select
                  className="form-select"
                  name="profile"
                  value={formData.profile}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select profile...</option>
                  <option value="Retail Customer">Retail Customer</option>
                  <option value="Provision / Kirana Shop">Provision / Kirana Shop</option>
                  <option value="Catering / Wedding Agency">Catering / Wedding Agency</option>
                  <option value="Hotel / Mess / Restaurant">Hotel / Mess / Restaurant</option>
                  <option value="Wholesale Trader">Wholesale Trader</option>
                  <option value="Export / Cargo Agent">Export / Cargo Agent</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">{t.cityState}</label>
                <input
                  className="form-input"
                  type="text"
                  name="cityState"
                  placeholder="Vijayawada, Tamil Nadu..."
                  value={formData.cityState}
                  onChange={handleInputChange}
                />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">{t.flavors}</label>
              <select
                className="form-select"
                name="flavor"
                value={formData.flavor}
                onChange={handleInputChange}
              >
                <option value="">Select product...</option>
                {products.map(prod => (
                  <option key={prod.id} value={prod.name}>{prod.name}</option>
                ))}
                <option value="Mixed Varieties">Mixed Varieties</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">{t.notes}</label>
              <textarea
                className="form-textarea"
                name="notes"
                placeholder="E.g., 'I want to source 100 kg of Madurai Plain Appalams (100g packs) and 50 kg Garlic Appadalu for my store in Bangalore. Please send pricing.'"
                value={formData.notes}
                onChange={handleInputChange}
              />
            </div>
            <button
              className="form-submit"
              type="submit"
              style={{ background: formSubmitted ? 'var(--green-light)' : '' }}
            >
              {formSubmitted ? `✅ ${t.sent}` : `📩 ${t.submit}`}
            </button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="footer-grid">
          <div className="footer-brand">
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '0.8rem' }}>
              <img src="/logo.png" alt="Bandi Papad Logo" style={{ height: '45px', width: '45px', borderRadius: '50%', border: '1.5px solid var(--mustard)' }} />
              <span className="logo-main" style={{ fontFamily: "'Tiro Tamil', serif", color: 'var(--mustard)', marginBottom: 0 }}>Bandi Papad</span>
            </div>
            <p>Traditional South Indian papad manufacturers since 1998. Supplying provision shops, catering agencies, and hotel networks across India.</p>
          </div>
          <div className="footer-col">
            <h4>{t.range}</h4>
            {products.map(prod => (
              <a href="#products" key={prod.id} onClick={(e) => { e.preventDefault(); scrollToSection('products'); }}>{prod.name}</a>
            ))}
          </div>
          <div className="footer-col">
            <h4>{t.address}</h4>
            <a href="tel:+916300548790">📞 +91 63005 48790</a>
            <a href="#" onClick={(e) => e.preventDefault()}>📍 Kurnool, Andhra Pradesh</a>
          </div>
        </div>
      </footer>

      {/* FLOATING CART BUTTON */}
      <button className="floating-cart" id="cartBtn" onClick={() => scrollToSection('order')}>
        🛒
        <span className="cart-count" id="cartCount">{cartCount}</span>
      </button>

      {/* SHARE MODAL */}
      {isShareModalOpen && (
        <div className="share-modal-overlay" onClick={() => setIsShareModalOpen(false)}>
          <div className="share-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="share-modal-header">
              <h3>{t.shareTitle}</h3>
              <button className="share-modal-close" onClick={() => setIsShareModalOpen(false)} aria-label="Close modal">
                ✕
              </button>
            </div>
            
            <div className="share-modal-body">
              <p className="share-modal-subtitle">{t.shareDesc}</p>
              
              {shareProductData ? (
                <div className="share-product-preview">
                  <div className={`preview-img-container prod-img-${shareProductData.id}`}>
                    <img 
                      src={shareProductData.image} 
                      alt={shareProductData.name} 
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }} 
                    />
                    {renderProductIcon(shareProductData.id)}
                  </div>
                  <div className="preview-details">
                    <span className="preview-badge">{shareProductData.badge}</span>
                    <h4>{shareProductData.name}</h4>
                    <p>{shareProductData.desc}</p>
                  </div>
                </div>
              ) : (
                <div className="share-site-preview">
                  <div className="preview-logo">
                    <img src="/logo.png" alt="Bandi Papad Logo" style={{ height: '40px', width: '40px', borderRadius: '50%', border: '1.5px solid var(--mustard)' }} />
                  </div>
                  <div className="preview-details">
                    <h4>Bandi Papad Naturals</h4>
                    <p>Traditional sun-dried South Indian Appalams & Pappadams since 1998.</p>
                  </div>
                </div>
              )}

              <div className="share-options-grid">
                <a 
                  href={`https://wa.me/?text=${encodeURIComponent(
                    shareProductData 
                      ? `Check out this delicious "${shareProductData.name}" on Bandi Papad! 🍃 Sun-dried, authentic South Indian taste: ${getShareUrl()}`
                      : `Check out Bandi Papad for authentic, sun-dried South Indian Appalams & Pappadams since 1998! 🍃 Kurnool, Andhra Pradesh: ${getShareUrl()}`
                  )}`} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="share-opt-btn opt-whatsapp"
                >
                  <span className="opt-icon">💬</span>
                  {t.shareWhatsApp}
                </a>

                <a 
                  href={`mailto:?subject=${encodeURIComponent(
                    shareProductData 
                      ? `Recommendation: Bandi Papad - ${shareProductData.name}`
                      : `Traditional South Indian Appalams - Bandi Papad`
                  )}&body=${encodeURIComponent(
                    shareProductData 
                      ? `Hey!\n\nI thought you might like this: "${shareProductData.name}" from Bandi Papad.\n\nDescription: ${shareProductData.desc}\n\nCheck it out here: ${getShareUrl()}\n\nBandi Papad - Traditional South Indian Appalams & Pappadams since 1998.`
                      : `Hey!\n\nCheck out Bandi Papad, supplying provision stores, catering agencies, and exporting globally since 1998 from Kurnool, Andhra Pradesh.\n\nVisit the website: ${getShareUrl()}\n\nAuthentic South Indian Speciality!`
                  )}`}
                  className="share-opt-btn opt-email"
                >
                  <span className="opt-icon">✉️</span>
                  {t.shareEmail}
                </a>

                <button className="share-opt-btn opt-copy" onClick={handleCopyLink}>
                  <span className="opt-icon">🔗</span>
                  {t.copyLink}
                </button>

                {navigator.share && (
                  <button className="share-opt-btn opt-native" onClick={handleWebShare}>
                    <span className="opt-icon">📤</span>
                    System Share
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TOAST NOTIFICATION */}
      {showToast && (
        <div className="toast-notification">
          <span>✓ {t.copied}</span>
        </div>
      )}
    </>
  );
}
