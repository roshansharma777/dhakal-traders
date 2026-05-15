import { useLanguage } from '../LanguageContext';

const Timur = () => {
  const { lang } = useLanguage();
  const t = (ne: string, en: string) => lang === 'en' ? en : ne;

  const stats = [
    { icon: '🌿', ne_num: 'टिमुर', en_num: 'Timur', ne_label: 'प्रमुख उत्पादन', en_label: 'Main Product' },
    { icon: '⚖️', ne_num: '१५ टन', en_num: '15 Tons', ne_label: 'प्रति लट क्षमता', en_label: 'Per Batch Capacity' },
    { icon: '🚛', ne_num: 'ढुवानी', en_num: 'Transport', ne_label: 'सम्पूर्ण सेवा', en_label: 'Full Service' },
    { icon: '🏔️', ne_num: 'सल्यान', en_num: 'Salyan', ne_label: 'संकलन क्षेत्र', en_label: 'Collection Area' },
  ];

  return (
    <section id="timur">
      {/* Ken Burns background */}
      <div className="timur-bg-photo" aria-hidden="true">
        <img
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=80"
          alt="Himalayan landscape for Timur spice section / हिमालयन परिदृश्य"
          loading="lazy"
        />
        <div className="timur-bg-overlay" />
      </div>

      <div className="timur-wrap">
        <div className="reveal">
          <span className="section-label">{t('हाम्रो विशेषता', 'Our Specialty')}</span>
          <h2 className="section-title" style={{ color: 'var(--gold)' }}>
            {t('टिमुर व्यापार', 'Timur Trade')}
          </h2>
          <p className="section-subtitle" style={{ color: 'rgba(255,255,255,.5)' }}>
            Zanthoxylum armatum — {t('नेपालको बहुमूल्य जडीबुटी', 'A Valuable Medicinal Herb of Nepal')}
          </p>
          <div className="section-line" />
        </div>

        <div className="timur-grid">
          {/* LEFT — text + capacity */}
          <div className="timur-info reveal-left">
            <p>{t(
              'टिमुर नेपालको पहाडी क्षेत्रमा पाइने बहुमूल्य मसला तथा औषधीय जडीबुटी हो। यसको बजार माग निरन्तर बढ्दो क्रममा रहेको सन्दर्भमा हामी स्थानीय स्तरमा संकलित उत्पादनलाई व्यवस्थित प्रक्रियामार्फत ग्राहकसम्म पुर्‍याउँदै आएका छौं। गुणस्तर, उचित मूल्य निर्धारण र समयमै आपूर्ति सुनिश्चित गर्दै विश्वासिलो तथा दिगो व्यापार प्रणाली विकास गर्नु हाम्रो मुख्य उद्देश्य हो।',
              'Timur is a valuable spice and medicinal herb found in the hilly regions of Nepal. With continuously growing market demand, we ensure that locally collected products are systematically delivered to customers. Our main objective is to build a reliable and sustainable trading system by ensuring quality, fair pricing, and timely supply.'
            )}</p>

            <p>{t(
              'आवश्यकता अनुसार थोक आपूर्ति, व्यवस्थित ढुवानी तथा निरन्तर सेवा प्रदान गर्दै दीर्घकालीन व्यावसायिक सम्बन्ध र पारदर्शी कारोबार प्रणालीलाई सुदृढ बनाउन हामी निरन्तर क्रियाशील छौं। उत्पादन छनोटदेखि भण्डारण र वितरणसम्म प्रत्येक चरणमा गुणस्तर मापदण्डको पालना गर्दै कार्य गरिन्छ।',
              'We provide wholesale supply, organized transportation, and continuous service based on demand while strengthening long-term business relationships. From product selection to storage and distribution, we maintain strict quality standards and offer flexible services according to market needs.'
            )}</p>

            <div className="timur-capacity">
              <div className="timur-capacity-title">
                📦 {t('आपूर्ति क्षमता', 'Supply Capacity')}
              </div>
              <span className="timur-capacity-amount">
                {t('१०–१५ टन', '10–15 Tons')}
              </span>
              <div className="timur-capacity-text">
                {t('खरिद · बिक्री · ढुवानी — सम्पूर्ण सेवा उपलब्ध', 'Purchase · Sales · Transport — Full Service Available')}
              </div>
            </div>
          </div>

          {/* RIGHT — 2×2 stat cards */}
          <div className="timur-stats reveal-right">
            {stats.map((stat, i) => (
              <div className="timur-stat" key={i} style={{ transitionDelay: `${i * 0.1}s` }}>
                <span className="timur-stat-icon">{stat.icon}</span>
                <span className="timur-stat-num">{t(stat.ne_num, stat.en_num)}</span>
                <span className="timur-stat-label">{t(stat.ne_label, stat.en_label)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timur;
