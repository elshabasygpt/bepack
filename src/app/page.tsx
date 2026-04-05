import type { Metadata } from "next";
import HeroSlider from "@/components/HeroSlider";
import AnimatedStat from "@/components/AnimatedStat";
import FadeIn from "@/components/FadeIn";

export const metadata: Metadata = {
  title: "الرئيسية | Be Pack – حلول التعبئة والتغليف",
  description: "شركة بي باك لحلول التعبئة والتغليف البلاستيكية",
};

const services = [
  { imgUrl: "https://bpack.me/wp-content/uploads/2025/11/Stretch-Film-2.svg", title: "بولى إيثيلين – هاي دِنستي", desc: "رولات ستريتش هاي دِنستي قوية ومرنة تُستخدم في تغليف المنتجات والعبوات لحمايتها أثناء النقل والتخزين. توفر درجة عالية من الشد والثبات دون تمزّق، مما يجعلها مثالية للاستخدام التجاري اليومي.", slug: "polyethylene" },
  { imgUrl: "https://bpack.me/wp-content/uploads/2025/11/Shipping-Mailer.svg", title: "فلاير شحن – Shipping Mailers", desc: "فلايرات شحن عالية الجودة، مقاومة للتمزق، مناسبة لتغليف الشحن السريع للمنتجات والملابس. توفر سهولة في الإغلاق ومظهرًا احترافيًا للبراندات.", slug: "mailers" },
  { imgUrl: "https://bpack.me/wp-content/uploads/2025/11/Asset-1.svg", title: "فاكيوم Vacuum Packaging", desc: "هى أكياس مغلقة من ثلاث جوانب وتستخدم لحفظ الطعام عن طريق شفط الهواء وهذه الاكياس تلامس الغذاء ويوجد شهادة من المعامل المركزية أن الاكياس غذائية ١٠٠٪", slug: "vacuum" },
  { imgUrl: "https://bpack.me/wp-content/uploads/2025/11/Asset-1.png", title: "ليمنيشن ( رولات أو أكياس)", desc: "تغليف ليمنيشن متعدد الطبقات يوفر حماية قوية ضد الرطوبة والحرارة، ويتميز بمظهر احترافي يُستخدم على نطاق واسع في تغليف المواد الغذائية المعبأة.", slug: "lamination" },
];

const testimonials = [
  { text: "سعر ممتاز مقارنة بالسوق، وخامات قوية فعلاً. تعاملت معهم في أكياس الشحن وأكياس النايلون وكانت التجربة كاملة مبهرة.", stars: 5 },
  { text: "من أفضل شركات التغليف، الجودة ممتازة، والتسليم دائماً في الميعاد. استخدمنا أكياس الفاكيوم وكانت فعلاً أفضل من توقعاتنا.", stars: 5 },
  { text: "خدمتهم سريعة ومحترفة جداً، طلبت رولات ستريتش مطبوعة، التصميم رائع والمقاس دقيق. أنصح أي حد عنده مشروع أن يعتمد عليهم.", stars: 5 },
];

export default function Home() {
  return (
    <>
      {/* ===== Hero Section ===== */}
      <section className="hero">
        <FadeIn direction="none" delay={100} duration={1200} className="hero-swoosh"></FadeIn>
        <div className="container hero-content">
          <FadeIn direction="right" className="hero-text">
            <h1>Be Pack</h1>
            <h2>لحلول التعبئة والتغليف</h2>
            <p>
              نقدّم مجموعة شاملة من منتجات التعبئة والتغليف عالية الجودة، المصممة 
              لتناسب احتياجات الأنشطة التجارية بمختلف أنواعها. نوفر خامات ممتازة، 
              تنفيذ سريع، وأسعار تنافسية.
            </p>
            <div className="hero-btns">
              <a href="/about" className="btn btn-teal">
                من نحن <span style={{marginRight: '0.5rem'}}>ℹ️</span>
              </a>
              <a href="#services" className="btn btn-dark">
                خدماتنا <span style={{marginRight: '0.5rem'}}>←</span>
              </a>
            </div>
          </FadeIn>
          <FadeIn direction="left" delay={200} className="hero-image-container">
            <HeroSlider />
          </FadeIn>
        </div>
      </section>

      {/* ===== About Section ===== */}
      <section className="about-section">
        <div className="container about-grid">
          <FadeIn direction="up" className="about-text">
            <h2>من نحن</h2>
            <p>
              تأسست شركة بي باك لتصنيع الشنط والأكياس البلاستيكية في سبتمبر سنة ١٩٨٩ 
              وهي من أول الشركات المنتجة للشنط البلاستيك في القاهرة.
            </p>
            <p>
              بدايتنا كشركاء نجاح لشركات بدأت ستارت اب من أكثر من ثلاثين سنة وهم الآن 
              من أشهر شركات المطاعم والأغذية والملابس والأحذية وسلاسل الصيدليات والمصانع 
              في مصر والدول العربية.
            </p>
            <div style={{ marginTop: '2rem' }}>
              <a href="/about" className="btn btn-teal" style={{ padding: '0.75rem 2.5rem', fontSize: '1rem', display: 'inline-flex', alignItems: 'center' }}>
                المزيد <span style={{marginRight: '0.5rem'}}>←</span>
              </a>
            </div>
          </FadeIn>
          <FadeIn direction="left" delay={200} className="about-cards">
            <div className="about-card">
              <div className="about-card-icon">🎯</div>
              <h3>رؤيتنا</h3>
              <p>
                أن نقوّي علاقتنا مع الشركات الأجنبية في شمال إفريقيا 
                وشبه الجزيرة العربية وأن نكون الشريك الأساسي 
                للشركات العالمية والأفضل إن شاء الله.
              </p>
            </div>
            <div className="about-card">
              <div className="about-card-icon">⚡</div>
              <h3>هدفنا</h3>
              <p>
                إظهار علامتك التجارية في أفضل صورة حيث أن التغليف 
                جزء لا يتجزأ من هوية مشروعك.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ===== Why Us Section ===== */}
      <section className="why-us-section">
        <div className="container">
          <FadeIn direction="up" className="section-header-center">
            <h2>لماذا نحن</h2>
            <p>لأن هدفنا الأولى ليس البيع وإنما أن نكون بجانبك دوماً ونكون الاختيار الأمثل الذي يخدم العملية الإنتاجية</p>
          </FadeIn>
          
          <div className="why-us-grid">
            <div className="why-pill-list">
              <FadeIn direction="right" delay={100} className="why-pill">
                <div className="why-pill-icon">🌟</div>
                <div className="why-pill-content">
                  <h4>الجودة أولاً</h4>
                  <p>نلتزم بتقديم منتجات عالية الجودة لأننا نؤمن أن الجودة هي الأساس الحقيقي لأي عملية إنتاج قوية وناجحة.</p>
                </div>
              </FadeIn>
              <FadeIn direction="right" delay={200} className="why-pill">
                <div className="why-pill-icon">⏱️</div>
                <div className="why-pill-content">
                  <h4>خدمة عملاء سريعة وفعّالة</h4>
                  <p>نهتم بالرد على استفساراتك بسرعة، ونتابع معك باستمرار لضمان حصولك على الدعم الكامل في كل خطوة.</p>
                </div>
              </FadeIn>
              <FadeIn direction="right" delay={300} className="why-pill">
                <div className="why-pill-icon">📅</div>
                <div className="why-pill-content">
                  <h4>الالتزام بالمواعيد</h4>
                  <p>نلتزم بتسليم الطلبات في الوقت المحدد. وفي حال نفاد المخزون لدينا بشكل مفاجئ، نمنحك أولوية فورية في التسليم.</p>
                </div>
              </FadeIn>
              <FadeIn direction="right" delay={400} className="why-pill">
                <div className="why-pill-icon">📞</div>
                <div className="why-pill-content">
                  <h4>مكالمة تقييم بعد كل طلبية</h4>
                  <p>بعد كل عملية تسليم، نقوم بالتواصل معك لإجراء مكالمة تقييم للتأكد من رضاك عن الجودة والخدمة.</p>
                </div>
              </FadeIn>
            </div>
            
            <FadeIn direction="left" delay={300} className="why-image">
               <div style={{textAlign: 'center', color: 'white'}}>
                 <div style={{fontSize: '8rem', opacity: 0.5}}>🥤🛍️</div>
               </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ===== Services Section ===== */}
      <section id="services" className="services-section">
        <div className="container">
          <FadeIn direction="up" className="section-header-center">
            <h2 className="text-white" style={{color: 'white'}}>الخدمات</h2>
            <p style={{color: 'rgba(255, 255, 255, 0.9)'}}>مجموعة شاملة من منتجات التعبئة والتغليف عالية الجودة، المصممة لتناسب احتياجات الأنشطة التجارية بمختلف أنواعها.</p>
          </FadeIn>
          
          <div className="services-grid">
            {services.map((service, i) => (
              <FadeIn direction="up" delay={i * 100 + 100} key={i}>
                <div className="service-card" style={{height: '100%'}}>
                  <div className="service-icon-wrapper">
                    <img src={service.imgUrl} alt={service.title} style={{ width: '32px', height: '32px', objectFit: 'contain' }} loading="lazy" />
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                  <a href={`/services#${service.slug}`} className="service-link">
                    <svg width="18" height="18" aria-hidden="true" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
                      <path d="M256 504C119 504 8 393 8 256S119 8 256 8s248 111 248 248-111 248-248 248zm28.9-143.6L209.4 288H392c13.3 0 24-10.7 24-24v-16c0-13.3-10.7-24-24-24H209.4l75.5-72.4c9.7-9.3 9.9-24.8.4-34.3l-11-10.9c-9.4-9.4-24.6-9.4-33.9 0L107.7 239c-9.4 9.4-9.4 24.6 0 33.9l132.7 132.7c9.4 9.4 24.6 9.4 33.9 0l11-10.9c9.5-9.5 9.3-25-.4-34.3z"></path>
                    </svg>
                    <span>عرض المزيد</span>
                  </a>
                </div>
              </FadeIn>
            ))}
          </div>
          
          <FadeIn direction="up" delay={500}>
            <div style={{textAlign: 'center', marginTop: '1rem'}}>
              <a href="/services" className="btn btn-teal">
                <svg width="16" height="16" aria-hidden="true" viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg" fill="currentColor" style={{marginLeft: '0.5rem', display: 'inline-block'}}>
                  <path d="M257.5 445.1l-22.2 22.2c-9.4 9.4-24.6 9.4-33.9 0L7 273c-9.4-9.4-9.4-24.6 0-33.9L201.4 44.7c9.4-9.4 24.6-9.4 33.9 0l22.2 22.2c9.5 9.5 9.3 25-.4 34.3L136.6 216H424c13.3 0 24 10.7 24 24v32c0 13.3-10.7 24-24 24H136.6l120.5 114.8c9.8 9.3 10 24.8.4 34.3z"></path>
                </svg>
                عرض الخدمات
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ===== Stats Section ===== */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <FadeIn direction="up" delay={100} className="stat-item">
              <div className="stat-top-row">
                <div className="stat-icon">🏢</div>
                <div className="stat-text-col">
                  <div className="stat-number">
                    <AnimatedStat endValue={6.1} decimals={1} suffix="+" />
                  </div>
                  <div className="stat-label">شراكات داعمة</div>
                </div>
              </div>
            </FadeIn>
            
            <FadeIn direction="up" delay={200} className="stat-item">
              <div className="stat-top-row">
                <div className="stat-icon">👥</div>
                <div className="stat-text-col">
                  <div className="stat-number">
                    <AnimatedStat endValue={5.8} decimals={1} suffix="+" />
                  </div>
                  <div className="stat-label">تقييمات العملاء</div>
                </div>
              </div>
            </FadeIn>

            <FadeIn direction="up" delay={300} className="stat-item">
              <div className="stat-top-row">
                <div className="stat-icon">📈</div>
                <div className="stat-text-col">
                  <div className="stat-number">
                    <AnimatedStat endValue={30} decimals={0} suffix="+" />
                  </div>
                  <div className="stat-label">سنوات الخبرة</div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ===== Testimonials Section ===== */}
      <section className="testimonials-section">
        <div className="container">
          <FadeIn direction="up" className="section-header-center">
            <h2>آراء العملاء</h2>
          </FadeIn>
          
          <div className="testimonials-grid">
            {testimonials.map((t, i) => (
              <FadeIn direction="up" delay={i * 150 + 100} key={i}>
                <div className="testimonial-card">
                  <div className="quote-icon">”</div>
                  <p className="testimonial-text">{t.text}</p>
                  <div className="stars">
                    {'★'.repeat(t.stars)}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA Section ===== */}
      <section className="cta-section" style={{ backgroundColor: 'var(--bg-beige)', padding: '0', overflow: 'hidden' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap' }}>
          
          <FadeIn direction="right" className="cta-visual" style={{ flex: '1', display: 'flex', justifyContent: 'center', position: 'relative' }}>
            <img 
              src="https://bpack.me/wp-content/uploads/2025/11/02.png" 
              alt="Be Pack Delivery" 
              style={{ maxWidth: '100%', height: 'auto', maxHeight: '550px', transform: 'translateY(10%)' }} 
            />
          </FadeIn>

          <FadeIn direction="left" delay={200} className="cta-text" style={{ flex: '1.2', textAlign: 'center', padding: '4rem 1rem' }}>
            <h2 style={{ fontSize: '2.5rem', color: 'var(--primary-dark)', fontWeight: 900, marginBottom: '1.5rem' }}>لا تجد ما تبحث عنه... تواصل معنا</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '2.5rem', lineHeight: 1.8 }}>
              إذا كان لديك أي استفسار أو ترغب في الحصول على عرض سعر، فريق Be Pack جاهز لخدمتك طوال أيام الأسبوع.
            </p>
            <div className="cta-btns" style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <a href="tel:01010941693" style={{ display: 'flex', alignItems: 'center', gap: '1rem', backgroundColor: 'white', padding: '0.4rem 0.4rem 0.4rem 1.5rem', borderRadius: '50px', color: 'var(--primary-dark)', fontWeight: 800, textDecoration: 'none', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
                <div style={{ width: '45px', height: '45px', backgroundColor: 'var(--primary-dark)', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <svg width="20" height="20" fill="currentColor" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="M164.9 24.6c-7.7-18.6-28-28.5-47.4-23.2l-88 24C12.1 30.2 0 46 0 64C0 311.4 200.6 512 448 512c18 0 33.8-12.1 38.6-29.5l24-88c5.3-19.4-4.6-39.7-23.2-47.4l-96-40c-16.3-6.8-35.2-2.1-46.3 11.6L304.7 368C234.3 334.7 177.3 277.7 144 207.3L193.3 167c13.7-11.2 18.4-30 11.6-46.3l-40-96z"/></svg>
                </div>
                <span style={{ fontSize: '1.1rem', direction: 'ltr' }}>01010941693</span>
              </a>
              <a href="https://wa.me/201010941693" style={{ display: 'flex', alignItems: 'center', gap: '1rem', backgroundColor: 'var(--primary-dark)', padding: '0.4rem 0.4rem 0.4rem 1.5rem', borderRadius: '50px', color: 'white', fontWeight: 800, textDecoration: 'none' }}>
                <div style={{ width: '45px', height: '45px', backgroundColor: 'white', color: 'var(--primary-dark)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <svg width="28" height="28" fill="#25D366" viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zM223.9 414.4c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 334.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-2.1-3.6 1.5-3.6 5.1-10.7 1.8-3.7 .9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/></svg>
                </div>
                <span style={{ fontSize: '1.1rem', direction: 'ltr' }}>01010941693</span>
              </a>
            </div>
          </FadeIn>
          
        </div>
      </section>
    </>
  );
}
