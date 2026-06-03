"use client";

import { useEffect, useState } from "react";

const ORDER = "https://maiwandgrillburtonsville.com/order/";
const PHONE = "tel:+13014219251";

const kabobs = [
  { nm: "Chicken Kabob", ds: "Marinated, charcoal-grilled, with rice", pr: "$16" },
  { nm: "Lamb Chops", ds: "Tender, char-grilled to order", pr: "$24" },
  { nm: "Kofta Kabob", ds: "Seasoned ground beef skewers", pr: "$15" },
  { nm: "Chapli Kabob", ds: "Spiced flat beef patty, Afghan-style", pr: "$15" },
];
const specialties = [
  { nm: "Qabili Palaw", ds: "Lamb over seasoned rice, raisins & carrots", pr: "$18" },
  { nm: "Mantu", ds: "Steamed beef dumplings, yogurt & lentils", pr: "$11" },
  { nm: "Aushak", ds: "Leek dumplings, mint yogurt sauce", pr: "$11" },
  { nm: "Bolani", ds: "Stuffed flatbread with chutney", pr: "$8" },
];

const gallery = [
  { src: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=800&q=80&auto=format&fit=crop", alt: "Grilled kabobs", cls: "g-tall" },
  { src: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=800&q=80&auto=format&fit=crop", alt: "Rice platter", cls: "" },
  { src: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=1000&q=80&auto=format&fit=crop", alt: "Grilled meat spread", cls: "g-wide" },
  { src: "https://images.unsplash.com/photo-1547928576-b822bc410bdf?w=800&q=80&auto=format&fit=crop", alt: "Flatbread", cls: "" },
  { src: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=1000&q=80&auto=format&fit=crop", alt: "Middle eastern feast", cls: "g-wide" },
  { src: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80&auto=format&fit=crop", alt: "Grilled platter", cls: "" },
];

const reviews = [
  { text: "Catered our business meeting and nailed it — everyone raved about the chicken and kofta kabobs with fresh tandoori bread.", who: "Priya N." },
  { text: "Best Afghan food in the area. The Qabili Palaw is incredible and the lamb is always tender and juicy.", who: "Omar H." },
  { text: "Been coming since they opened. 100% halal, charcoal-grilled, never disappoints. A Burtonsville staple.", who: "Daniel C." },
];

const hours = [
  { day: "Sunday", time: "12:00 PM – 9:00 PM", d: 0 },
  { day: "Monday", time: "11:30 AM – 9:00 PM", d: 1 },
  { day: "Tuesday", time: "11:30 AM – 9:00 PM", d: 2 },
  { day: "Wednesday", time: "11:30 AM – 9:00 PM", d: 3 },
  { day: "Thursday", time: "11:30 AM – 9:00 PM", d: 4 },
  { day: "Friday", time: "11:30 AM – 9:00 PM", d: 5 },
  { day: "Saturday", time: "11:30 AM – 9:00 PM", d: 6 },
];

const EMPTY = { name: "", phone: "", email: "", date: "", guests: "", notes: "" };

export default function Home() {
  const [open, setOpen] = useState(false);
  const [today, setToday] = useState(null);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState("idle");

  const openModal = () => { setOpen(false); setStatus("idle"); setForm(EMPTY); setModal(true); };
  const closeModal = () => setModal(false);
  const update = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async () => {
    if (!form.name.trim() || !form.phone.trim()) { setStatus("error"); return; }
    setStatus("sending");
    try {
      const res = await fetch("/api/inquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const d = await res.json();
      setStatus(d.ok ? "done" : "error");
    } catch { setStatus("error"); }
  };

  useEffect(() => {
    setToday(new Date().getDay());
    const onScroll = () => { const h = document.getElementById("hdr"); if (h) h.classList.toggle("scrolled", window.scrollY > 40); };
    window.addEventListener("scroll", onScroll);
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.13 });
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);

  return (
    <>
      {/* NAV */}
      <header id="hdr">
        <div className="wrap">
          <nav>
            <a className="brand" href="#top">
              <span className="mark">M</span>
              <span className="txt">Maiwand <b>Grill</b></span>
            </a>
            <div className={`navlinks ${open ? "open" : ""}`}>
              <a href="#menu" onClick={() => setOpen(false)}>Menu</a>
              <a href="#story" onClick={() => setOpen(false)}>Our Story</a>
              <a href="#catering" onClick={() => setOpen(false)}>Catering</a>
              <a href="#visit" onClick={() => setOpen(false)}>Visit</a>
              <a className="btn btn-saffron nav-book" href={ORDER} target="_blank" rel="noopener noreferrer">Order Direct</a>
            </div>
            <div className="hamb" onClick={() => setOpen((o) => !o)} role="button" aria-label="Menu"><span></span><span></span><span></span></div>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="hero" id="top">
        <div className="hero-bg">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=1600&q=80&auto=format&fit=crop" alt="Charcoal-grilled kabobs" />
        </div>
        <div className="wrap hero-inner">
          <span className="badge anim d1"><span className="stars">★★★★★</span> <b>4.4</b> · 509 reviews · 100% Halal</span>
          <h1 className="anim d2">Authentic Afghan,<br /><span className="saf">charcoal-grilled</span></h1>
          <p className="lead anim d3">
            Family-run in Burtonsville since 2002 — kabobs marinated overnight, grilled over charcoal,
            and served with fresh tandoori bread. Order direct for pickup or delivery.
          </p>
          <div className="hero-cta anim d4">
            <a className="btn btn-saffron" href={ORDER} target="_blank" rel="noopener noreferrer">Order Direct →</a>
            <a className="btn btn-ghost" href="#menu">View Menu</a>
          </div>
        </div>
        <div className="scrolldown"><span>Scroll</span><span className="line"></span></div>
      </section>

      {/* MARQUEE */}
      <div className="marquee">
        <div className="marquee-track">
          <span>100% Halal</span><span>Charcoal Kabobs</span><span>Since 2002</span><span>Pickup &amp; Delivery</span><span>Catering</span><span>Vegetarian Options</span>
          <span>100% Halal</span><span>Charcoal Kabobs</span><span>Since 2002</span><span>Pickup &amp; Delivery</span><span>Catering</span><span>Vegetarian Options</span>
        </div>
      </div>

      {/* ORDER DIRECT */}
      <section className="direct block">
        <div className="wrap inner">
          <div className="reveal">
            <span className="eyebrow">Order Direct</span>
            <h2 className="serif">Straight from <span className="saf">our kitchen</span></h2>
            <p>Skip the delivery apps and order right here — the same great food, lower fees, and it goes straight to our kitchen so it&apos;s fresher and faster.</p>
            <a className="btn btn-saffron" href={ORDER} target="_blank" rel="noopener noreferrer">Order Pickup or Delivery →</a>
          </div>
          <div className="perks reveal">
            <div className="perk"><div className="ic">💸</div><div><div className="t serif">No extra app fees</div><div className="d">Ordering direct skips the third-party service charges.</div></div></div>
            <div className="perk"><div className="ic">🔥</div><div><div className="t serif">Fresher &amp; faster</div><div className="d">Your order hits our kitchen instantly — no middle-man delay.</div></div></div>
            <div className="perk"><div className="ic">🥘</div><div><div className="t serif">Catering, too</div><div className="d">Feeding 20–500? We&apos;ve got you — ask about catering.</div></div></div>
          </div>
        </div>
      </section>

      {/* MENU */}
      <section className="block" id="menu">
        <div className="wrap">
          <div className="sec-head reveal">
            <h2 className="serif">The <span className="saf">Menu</span></h2>
            <p>Charcoal-grilled kabobs and Afghan classics, 100% halal, marinated fresh daily. Prices vary slightly by portion.</p>
          </div>
          <div className="menu-cols">
            <div className="menu-col reveal">
              <h3 className="serif">Charcoal Kabobs</h3>
              {kabobs.map((m) => (
                <div className="menu-item" key={m.nm}>
                  <span className="nm">{m.nm}<span className="ds">{m.ds}</span></span>
                  <span className="dot"></span><span className="pr">{m.pr}</span>
                </div>
              ))}
            </div>
            <div className="menu-col reveal">
              <h3 className="serif">Afghan Specialties</h3>
              {specialties.map((m) => (
                <div className="menu-item" key={m.nm}>
                  <span className="nm">{m.nm}<span className="ds">{m.ds}</span></span>
                  <span className="dot"></span><span className="pr">{m.pr}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ marginTop: 40 }} className="reveal">
            <a className="btn btn-saffron" href={ORDER} target="_blank" rel="noopener noreferrer">See Full Menu &amp; Order →</a>
          </div>
        </div>
      </section>

      {/* STORY */}
      <section className="story block" id="story">
        <div className="wrap inner">
          <div className="reveal">
            <span className="eyebrow">Since 2002</span>
            <h2 className="serif">Two decades of <span className="saf">tradition</span></h2>
            <p>Maiwand Grill has served authentic Afghan cuisine to Burtonsville for over twenty years. We use only 100% halal meat, delivered fresh daily and marinated overnight.</p>
            <p>Everything is grilled to order over charcoal — the way it&apos;s meant to be. From the kabobs to the fresh tandoori bread, it&apos;s the taste of home, plated for you.</p>
          </div>
          <div className="imgs reveal">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600&q=80&auto=format&fit=crop" alt="Afghan rice platter" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="https://images.unsplash.com/photo-1547928576-b822bc410bdf?w=600&q=80&auto=format&fit=crop" alt="Fresh bread" />
          </div>
        </div>
      </section>

      {/* CATERING */}
      <section className="cater block" id="catering">
        <div className="wrap inner">
          <div className="reveal" style={{ textAlign: "center" }}>
            <div className="big">20–500<span>Guests catered</span></div>
          </div>
          <div className="reveal">
            <span className="eyebrow">Catering &amp; Events</span>
            <h2 className="serif">Feeding a <span className="saf">crowd?</span></h2>
            <p>From office lunches to weddings, we cater groups of 20 to 500+. Tell us about your event and we&apos;ll put together a menu — we&apos;ll get back to you fast.</p>
            <button className="btn btn-saffron" onClick={openModal}>Request Catering →</button>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="block" id="gallery" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head reveal">
            <h2 className="serif">The <span className="saf">Food</span></h2>
            <p>Charcoal-grilled, plated generously, and always fresh.</p>
          </div>
          <div className="gallery reveal">
            {gallery.map((g, i) => (
              <div className={`gcell ${g.cls}`} key={i}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={g.src} alt={g.alt} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="block" id="reviews" style={{ background: "var(--bg-2)", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
        <div className="wrap">
          <div className="sec-head reveal">
            <h2 className="serif">Loved Since <span className="saf">2002</span></h2>
            <p>4.4 stars across 509 reviews — and a neighborhood that keeps coming back.</p>
          </div>
          <div className="rev-grid">
            {reviews.map((r) => (
              <div className="rev reveal" key={r.who}>
                <span className="stars">★★★★★</span>
                <p>{r.text}</p>
                <span className="who">— {r.who}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VISIT */}
      <section className="block" id="visit">
        <div className="wrap">
          <div className="sec-head reveal">
            <h2 className="serif">Find <span className="saf">Us</span></h2>
            <p>On Old Columbia Pike in Burtonsville. Dine-in, pickup &amp; delivery — vegetarian options available.</p>
          </div>
          <div className="visit reveal">
            <div className="visit-info">
              <span className="eyebrow">Hours</span>
              <ul className="hours">
                {hours.map((h) => (
                  <li key={h.day} className={today === h.d ? "today" : ""}>
                    <span className="day">{h.day}</span><span>{h.time}</span>
                  </li>
                ))}
              </ul>
              <div className="contact-row">
                <span className="lbl">Address</span>
                <a href="https://maps.google.com/?q=15508+Old+Columbia+Pike+Burtonsville+MD+20866" target="_blank" rel="noopener noreferrer">15508 Old Columbia Pike, Burtonsville, MD 20866</a>
              </div>
              <div className="contact-row">
                <span className="lbl">Call / Order</span>
                <a href={PHONE}>301-421-9251</a>
              </div>
              <div style={{ marginTop: 30 }}>
                <a className="btn btn-saffron" href={ORDER} target="_blank" rel="noopener noreferrer">Order Direct →</a>
              </div>
            </div>
            <div className="visit-map">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="https://images.unsplash.com/photo-1524813686514-a57563d77965?w=1000&q=80&auto=format&fit=crop" alt="Map area" />
              <div className="pin"><div className="dot"></div><span style={{ fontFamily: "var(--font-marcellus)", fontSize: "1.1rem" }}>Maiwand Grill</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-band">
        <div className="wrap">
          <h2 className="serif">Hungry? <span className="saf">Order Direct.</span></h2>
          <p>Pickup, delivery, or catering — straight from our kitchen to your table.</p>
          <div className="hero-cta">
            <a className="btn btn-saffron" href={ORDER} target="_blank" rel="noopener noreferrer">Order Direct →</a>
            <button className="btn btn-ghost" onClick={openModal}>Request Catering</button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="wrap">
          <div className="foot-grid">
            <div className="foot-brand">
              <span className="txt">Maiwand <b>Grill</b></span>
              <p>Authentic, 100% halal Afghan cuisine in Burtonsville, MD since 2002. Charcoal-grilled, made fresh.</p>
            </div>
            <div className="foot-col">
              <h4>Explore</h4>
              <a href="#menu">Menu</a>
              <a href="#story">Our Story</a>
              <a href="#catering">Catering</a>
              <a href="#visit">Hours &amp; Location</a>
            </div>
            <div className="foot-col">
              <h4>Visit</h4>
              <p>15508 Old Columbia Pike<br />Burtonsville, MD 20866</p>
              <a href={PHONE}>301-421-9251</a>
            </div>
            <div className="foot-col">
              <h4>Order</h4>
              <a className="btn btn-saffron" href={ORDER} target="_blank" rel="noopener noreferrer" style={{ marginTop: 4 }}>Order Direct →</a>
            </div>
          </div>
          <div className="foot-bottom">
            <span>© 2026 Maiwand Grill · Burtonsville, MD</span>
            <span>Demo redesign by Digital Market Mart</span>
          </div>
        </div>
      </footer>

      {/* CATERING MODAL */}
      {modal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="close" onClick={closeModal} aria-label="Close">×</button>
            {status === "done" ? (
              <div className="success">
                <div className="check">✓</div>
                <h3 className="serif">Request Received</h3>
                <p>Thanks {form.name.trim().split(" ")[0] || "friend"}! We&apos;ve got your catering request and will get back to you shortly with a menu and quote.</p>
                <button className="btn btn-saffron" onClick={closeModal}>Done</button>
              </div>
            ) : (
              <>
                <h3 className="serif">Request <span className="saf">Catering</span></h3>
                <p className="sub">Tell us about your event — we&apos;ll reply fast with a menu and quote.</p>
                <div className="field"><label>Name</label><input value={form.name} onChange={(e) => update("name", e.target.value)} placeholder="Your name" /></div>
                <div className="field-row">
                  <div className="field"><label>Phone</label><input type="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)} placeholder="(301) 555-0123" /></div>
                  <div className="field"><label>Email</label><input type="email" value={form.email} onChange={(e) => update("email", e.target.value)} placeholder="you@email.com" /></div>
                </div>
                <div className="field-row">
                  <div className="field"><label>Event date</label><input type="date" value={form.date} onChange={(e) => update("date", e.target.value)} /></div>
                  <div className="field"><label>Guests</label><input type="number" value={form.guests} onChange={(e) => update("guests", e.target.value)} placeholder="e.g. 50" /></div>
                </div>
                <div className="field"><label>Notes</label><textarea value={form.notes} onChange={(e) => update("notes", e.target.value)} placeholder="Menu preferences, dietary needs, etc. (optional)"></textarea></div>
                {status === "error" && <p className="form-err">Please add your name and phone number, then try again.</p>}
                <button className="btn btn-saffron" onClick={submit} disabled={status === "sending"}>
                  {status === "sending" ? "Sending…" : "Send Request →"}
                </button>
                <div className="booking-note"><span className="dot"></span> The restaurant is notified instantly by email &amp; WhatsApp</div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
