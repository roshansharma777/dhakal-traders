import { useLanguage } from '../LanguageContext';

const productData = [
  {
    img: 'https://images.unsplash.com/photo-1582736317408-b7e9da8bf5c3?w=400&q=80',
    ne: 'टिमुर', en: 'Timur',
    alt: 'Timur spice Zanthoxylum armatum / टिमुर मसला',
    highlight: true,
  },
  {
    img: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=400&q=80',
    ne: 'जडीबुटी', en: 'Medicinal Herbs',
    alt: 'Medicinal herbs / औषधीय जडीबुटी',
    highlight: false,
  },
  {
    img: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&q=80',
    ne: 'चामल / दाल', en: 'Rice / Lentils',
    alt: 'Rice and lentils / चामल र दाल',
    highlight: false,
  },
  {
    img: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&q=80',
    ne: 'पिठो', en: 'Flour',
    alt: 'Wheat flour / गहुँको पिठो',
    highlight: false,
  },
  {
    img: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&q=80',
    ne: 'तोरी तेल', en: 'Mustard Oil',
    alt: 'Mustard oil / तोरी तेल',
    highlight: false,
  },
  {
    img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80',
    ne: 'सनफ्लावर तेल', en: 'Sunflower Oil',
    alt: 'Sunflower oil / सनफ्लावर तेल',
    highlight: false,
  },
  {
    img: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&q=80',
    ne: 'मसला / नुन', en: 'Spices / Salt',
    alt: 'Spices and salt / मसला र नुन',
    highlight: false,
  },
  {
    img: 'https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?w=400&q=80',
    ne: 'वनस्पति औषधि', en: 'Herbal Medicine',
    alt: 'Herbal medicine / वनस्पति औषधि',
    highlight: false,
  },
  {
    img: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&q=80',
    ne: 'चिया / कफी', en: 'Tea / Coffee',
    alt: 'Tea and coffee / चिया र कफी',
    highlight: false,
  },
  {
    img: 'https://images.unsplash.com/photo-1528323273322-d81458248d40?w=400&q=80',
    ne: 'अन्य सामान', en: 'Other Products',
    alt: 'General store goods / अन्य सामान',
    highlight: false,
  },
];

const Products = () => {
  const { lang } = useLanguage();
  const t = (ne: string, en: string) => lang === 'en' ? en : ne;

  return (
    <section id="products">
      <div className="products-wrap">
        <div className="reveal">
          <span className="section-label">{t('हाम्रो दायरा', 'Our Range')}</span>
          <h2 className="section-title" style={{ color: '#fff' }}>{t('उत्पादनहरू', 'Products')}</h2>
          <p className="section-subtitle" style={{ color: 'rgba(255,255,255,.5)' }}>
            {t('जडीबुटी · दैनिक सामान · खाद्य सामग्री', 'Herbs · Daily Goods · Food Products')}
          </p>
          <div className="section-line" />
        </div>

        <div className="products-photo-grid">
          {productData.map((prod, i) => (
            <div
              className={`prod-photo-card reveal-scale${prod.highlight ? ' prod-photo-card--highlight' : ''}`}
              key={i}
              style={{ transitionDelay: `${i * 0.07}s` }}
            >
              <img src={prod.img} alt={prod.alt} loading="lazy" />
              <div className="prod-photo-overlay" />
              <div className="prod-photo-info">
                <span className="prod-photo-name">{t(prod.ne, prod.en)}</span>
                <span className="prod-photo-ne">{prod.ne}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
