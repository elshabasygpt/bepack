import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "الخدمات | Be Pack – حلول التعبئة والتغليف",
  description: "تعرف على خدمات بي باك للتعبئة والتغليف – بولي إيثيلين، نايلون، OPP، فاكيوم، فلاير شحن وأكثر",
};

const services = [
  {
    id: "polyethylene",
    icon: "🛍️",
    title: "بولى إيثيلين – هاي دِنستي",
    desc: "أجود خامات البولي إيثيلين عالي الكثافة للتغليف القوي والمتين. يتميز بقوة التحمل والمقاومة العالية للتمزق. مثالي للاستخدامات الصناعية والتجارية، ومتوفر بأحجام وسماكات متعددة حسب الطلب.",
    features: ["مقاوم للتمزق", "عالي الكثافة", "أحجام متعددة", "مناسب للطباعة"],
  },
  {
    id: "nylon",
    icon: "🧊",
    title: "Nylon Bags – نايلون",
    desc: "أكياس نايلون شفافة ومقاومة للحرارة لكافة الاستخدامات الغذائية والصناعية. توفر حماية ممتازة للمنتجات مع الحفاظ على مظهرها الاحترافي. متوفرة بمقاسات مختلفة.",
    features: ["مقاوم للحرارة", "شفافية عالية", "آمن للأغذية", "حماية ممتازة"],
  },
  {
    id: "opp",
    icon: "✨",
    title: "أكياس OPP (اورينت، سلوفان)",
    desc: "أكياس بريق مميز تعطي مظهراً احترافياً لمنتجاتك. مثالية للحلويات والهدايا والمنتجات التي تحتاج عرض جذاب. تتميز بالشفافية العالية والمتانة.",
    features: ["بريق مميز", "مثالي للهدايا", "شفافية كريستالية", "متانة عالية"],
  },
  {
    id: "pp",
    icon: "📐",
    title: "بروبلين PP",
    desc: "مواد تعبئة مرنة ومقاومة للرطوبة والثقوب بأعلى المعايير. خيار ممتاز للتغليف الصناعي والتجاري مع إمكانية الطباعة بجودة عالية.",
    features: ["مقاوم للرطوبة", "مرونة عالية", "قابل للطباعة", "صديق للبيئة"],
  },
  {
    id: "vacuum",
    icon: "🔒",
    title: "فاكيوم Vacuum Packaging",
    desc: "تغليف فاكيوم يحافظ على أطول فترة صلاحية لمنتجك. يمنع دخول الهواء والرطوبة مما يحافظ على جودة ونضارة المنتجات لفترات طويلة.",
    features: ["حفظ طويل المدى", "عزل تام", "مناسب للأغذية", "مقاوم للثقوب"],
  },
  {
    id: "mailers",
    icon: "📦",
    title: "فلاير شحن – Shipping Mailers",
    desc: "فلايرز شحن متينة لحماية منتجاتك أثناء الشحن والتوصيل. مصممة خصيصاً للتجارة الإلكترونية مع إمكانية طباعة البراند الخاص بك.",
    features: ["حماية أثناء الشحن", "طباعة براند", "لاصق ذاتي", "مقاوم للماء"],
  },
  {
    id: "lamination",
    icon: "♻️",
    title: "ليمنيشن (رولات أو أكياس)",
    desc: "ليمنيشن عالي الجودة لحماية وتغليف المنتجات بأشكال متنوعة. يوفر طبقة حماية إضافية ومظهر احترافي مميز لمنتجاتك.",
    features: ["حماية إضافية", "مظهر احترافي", "رولات وأكياس", "متعدد الاستخدامات"],
  },
  {
    id: "trash",
    icon: "🗑️",
    title: "Trash Bags – أكياس قمامة",
    desc: "أكياس قمامة قوية ومتينة بأحجام مختلفة للاستخدام المنزلي والتجاري. مصنوعة من خامات عالية الجودة لتحمل الأوزان الثقيلة.",
    features: ["أحجام متعددة", "تحمل عالي", "مانعة للتسريب", "خامات قوية"],
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>
            خدمات <span className="text-gradient">التعبئة والتغليف</span>
          </h1>
          <p>نوفر تشكيلة واسعة من حلول التغليف التي تناسب كل الصناعات والأنشطة التجارية</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
            {services.map((service, i) => (
              <div
                className="glass-panel"
                key={i}
                id={service.id}
                style={{
                  display: "grid",
                  gridTemplateColumns: "auto 1fr",
                  gap: "2rem",
                  alignItems: "center",
                }}
              >
                <div
                  style={{
                    width: "100px",
                    height: "100px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "3rem",
                    background: "linear-gradient(135deg, rgba(37, 99, 235, 0.1), rgba(139, 92, 246, 0.1))",
                    border: "1px solid rgba(37, 99, 235, 0.15)",
                    borderRadius: "var(--radius-lg)",
                  }}
                >
                  {service.icon}
                </div>
                <div>
                  <h2 style={{ fontSize: "var(--font-size-2xl)", fontWeight: 700, marginBottom: "0.75rem" }}>
                    {service.title}
                  </h2>
                  <p style={{ color: "var(--foreground-muted)", lineHeight: 1.8, marginBottom: "1rem" }}>
                    {service.desc}
                  </p>
                  <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                    {service.features.map((f, j) => (
                      <span
                        key={j}
                        style={{
                          padding: "0.35rem 0.85rem",
                          background: "rgba(37, 99, 235, 0.08)",
                          border: "1px solid rgba(37, 99, 235, 0.15)",
                          borderRadius: "var(--radius-full)",
                          fontSize: "var(--font-size-sm)",
                          color: "var(--blue-500)",
                          fontWeight: 600,
                        }}
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-box">
            <h2>تحتاج منتج مخصص؟ <span className="text-gradient">نحن هنا لمساعدتك</span></h2>
            <p>تواصل معنا للحصول على عرض سعر مخصص يناسب احتياجاتك بالضبط</p>
            <div className="cta-btns">
              <a href="tel:01010941693" className="btn btn-primary">📞 اتصل الآن</a>
              <a href="https://wa.me/201010941693" className="btn btn-whatsapp" target="_blank" rel="noopener">💬 واتساب</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
