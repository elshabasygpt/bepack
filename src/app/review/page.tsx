"use client";

import { useState, type FormEvent } from "react";

export default function ReviewPage() {
  const [formState, setFormState] = useState({
    name: "",
    rating: 5,
    content: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      });

      if (res.ok) {
        setSubmitted(true);
        setFormState({ name: "", rating: 5, content: "" });
      }
    } catch {
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>
            تقييم <span className="text-gradient">الخدمة</span>
          </h1>
          <p>رأيك يهمنا! ساعدنا نطور خدمتنا من خلال تقييمك</p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: 650 }}>
          <div className="glass-panel" style={{ padding: "3rem" }}>
            {submitted ? (
              <div style={{ textAlign: "center", padding: "2rem 0" }}>
                <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>🌟</div>
                <h3 style={{ fontSize: "var(--font-size-2xl)", marginBottom: "0.75rem" }}>
                  شكراً لتقييمك!
                </h3>
                <p style={{ color: "var(--foreground-muted)" }}>
                  نقدّر وقتك ورأيك يساعدنا في تحسين خدمتنا باستمرار
                </p>
                <button
                  className="btn btn-secondary"
                  style={{ marginTop: "1.5rem" }}
                  onClick={() => setSubmitted(false)}
                >
                  إرسال تقييم آخر
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h3
                  style={{
                    fontSize: "var(--font-size-xl)",
                    fontWeight: 700,
                    marginBottom: "0.5rem",
                    textAlign: "center",
                  }}
                >
                  نموذج تقييم الخدمة
                </h3>
                <p
                  style={{
                    color: "var(--foreground-muted)",
                    fontSize: "var(--font-size-sm)",
                    textAlign: "center",
                    marginBottom: "2rem",
                  }}
                >
                  شاركنا رأيك عن تجربتك مع Be Pack
                </p>

                <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                  {/* Name */}
                  <div className="form-group">
                    <label className="form-label" htmlFor="review-name">
                      الاسم *
                    </label>
                    <input
                      id="review-name"
                      className="form-input"
                      type="text"
                      placeholder="اسمك"
                      required
                      value={formState.name}
                      onChange={(e) =>
                        setFormState({ ...formState, name: e.target.value })
                      }
                    />
                  </div>

                  {/* Rating */}
                  <div className="form-group">
                    <label className="form-label">التقييم *</label>
                    <div className="rating-input">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <span
                          key={star}
                          className={`rating-star ${star <= formState.rating ? "active" : ""}`}
                          onClick={() =>
                            setFormState({ ...formState, rating: star })
                          }
                          role="button"
                          tabIndex={0}
                          aria-label={`${star} نجوم`}
                        >
                          ★
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="form-group">
                    <label className="form-label" htmlFor="review-content">
                      رأيك في الخدمة *
                    </label>
                    <textarea
                      id="review-content"
                      className="form-textarea"
                      placeholder="اكتب تقييمك هنا..."
                      required
                      value={formState.content}
                      onChange={(e) =>
                        setFormState({ ...formState, content: e.target.value })
                      }
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="btn btn-primary"
                    style={{ width: "100%", padding: "1rem" }}
                    disabled={loading}
                  >
                    {loading ? "جاري الإرسال..." : "إرسال التقييم"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
