import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "من نحن | Be Pack – حلول التعبئة والتغليف",
  description: "تعرف على شركة بي باك – من أول شركات التغليف في القاهرة منذ 1989، أكثر من 35 سنة خبرة في التعبئة والتغليف",
};

export default function AboutPage() {
  return (
    <>
      <section className="about-hero">
        <div className="container">
          <div className="section-subtitle">— من نحن —</div>
          <h1 style={{ fontSize: "clamp(var(--font-size-4xl), 4vw, var(--font-size-6xl))", fontWeight: 900, marginBottom: "1rem" }}>
            شركة <span className="text-gradient">Be Pack</span>
          </h1>
          <p style={{ fontSize: "var(--font-size-lg)", color: "var(--foreground-muted)", maxWidth: 600, margin: "0 auto", lineHeight: 1.8 }}>
            من أول الشركات المنتجة للشنط البلاستيك في القاهرة – شريكك في النجاح منذ أكثر من 35 سنة
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="section">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <h3>قصتنا <span className="text-gradient">وبدايتنا</span></h3>
              <p>
                تأسست شركة بي باك لتصنيع الشنط والأكياس البلاستيكية في سبتمبر سنة ١٩٨٩ وهي من أول الشركات المنتجة للشنط البلاستيك في القاهرة.
              </p>
              <p>
                بدايتنا كشركاء نجاح لشركات بدأت ستارت اب من أكثر من ثلاثين سنة وهم الآن من أشهر شركات المطاعم والأغذية والملابس والأحذية وسلاسل الصيدليات والمصانع في مصر والدول العربية.
              </p>
              <p>
                نفخر بأننا كنا جزءاً من قصة نجاح عملائنا، ونسعى دائماً لتقديم أفضل حلول التعبئة والتغليف التي تساهم في نمو أعمالهم.
              </p>
            </div>
            <div className="about-visual">
              <div className="about-card">
                <span>🏭</span>
                <span className="about-card-text text-gradient">منذ 1989</span>
                <span style={{ color: "var(--foreground-muted)", fontSize: "var(--font-size-sm)" }}>القاهرة، مصر</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section" style={{ background: "var(--bg-secondary)" }}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">رؤيتنا <span className="text-gradient">وأهدافنا</span></h2>
          </div>
          <div className="vision-mission">
            <div className="glass-panel vm-card">
              <h3>🔭 رؤيتنا</h3>
              <p>
                أن نقوّي علاقتنا مع الشركات الأجنبية في شمال أفريقيا وشبه الجزيرة العربية وأن نكون الشريك الأساسي للشركات العالمية والأفضل إن شاء الله.
              </p>
            </div>
            <div className="glass-panel vm-card">
              <h3>🎯 هدفنا</h3>
              <p>
                إظهار منتجك في أفضل صورة حيث أن التغليف جزء لا يتجزأ من هوية مشروعك. نسعى لأن نكون بجانبك دوماً ونكون الاختيار الأمثل.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">أرقام <span className="text-gradient">تتحدث</span></h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1.5rem", textAlign: "center" }}>
            {[
              { num: "+35", label: "سنة خبرة" },
              { num: "+500", label: "عميل راضي" },
              { num: "+8", label: "منتج متخصص" },
              { num: "24/7", label: "دعم متواصل" },
            ].map((stat, i) => (
              <div className="glass-panel" key={i} style={{ padding: "2.5rem" }}>
                <div style={{ fontSize: "var(--font-size-4xl)", fontWeight: 900 }}>
                  <span className="text-gradient">{stat.num}</span>
                </div>
                <div style={{ color: "var(--foreground-muted)", marginTop: "0.5rem" }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-box">
            <h2>مستعد تبدأ <span className="text-gradient">رحلة النجاح معنا؟</span></h2>
            <p>تواصل معنا اليوم ودعنا نكون شريك نجاحك في التعبئة والتغليف</p>
            <div className="cta-btns">
              <a href="/contact" className="btn btn-primary">تواصل معنا</a>
              <a href="https://wa.me/201010941693" className="btn btn-whatsapp" target="_blank" rel="noopener">💬 واتساب</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
