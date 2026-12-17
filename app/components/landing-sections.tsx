import { useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  BadgeCheck,
  Banknote,
  Compass,
  HeartHandshake,
  LockKeyhole,
  MapPin,
  ShieldCheck,
  Sparkles,
  UsersRound,
} from "lucide-react";

const realities = [
  { title: "No more solo penalty", body: "Share stays and intercity travel fairly instead of paying 30–50% extra just because you’re going alone.", icon: Banknote },
  { title: "No more ghosting", body: "Everyone commits before plans are finalized, so nobody disappears when it’s time to book.", icon: BadgeCheck },
  { title: "No more unpaid organizer", body: "Skip the Splitwise reminders, hotel tabs, and 400 unread messages. Kithva keeps the whole group in sync.", icon: HeartHandshake },
];

const steps = [
  { number: "01", title: "Verify in seconds", detail: "A real person, every time", icon: BadgeCheck, body: "Quick government ID verification helps ensure every traveler is real and accountable." },
  { number: "02", title: "Meet your small group", detail: "4–6 like-minded travelers", icon: UsersRound, body: "Match with people who share your destination, budget, pace, and travel style." },
  { number: "03", title: "Commit together", detail: "Your money stays yours", icon: LockKeyhole, body: "Each traveler reserves their share safely in their own bank via UPI before booking begins." },
  { number: "04", title: "Pack your bags", detail: "The plan is taken care of", icon: Sparkles, body: "Once the group is in, Kithva finalizes your plan and books your stay and travel. Afterward, travelers rate one another." },
];

const trustCards = [
  { title: "Verified identity, always", icon: ShieldCheck, body: "Every traveler verifies through DigiLocker before joining a group. Female-only cohorts offer another way to travel with peace of mind." },
  { title: "Your money stays safe", icon: Banknote, body: "Your trip share is reserved in your own bank until the group confirms. If the trip doesn’t fill, the reservation is released automatically." },
  { title: "Community accountability", icon: HeartHandshake, body: "After each trip, peer ratings recognize respectful, punctual co-travelers and help keep the Kithva community welcoming." },
];

const corridors = {
  Hyderabad: [
    { place: "Hampi", type: "Heritage & sunsets", duration: "2N / 3D", image: "/images/hampi-editorial.png", alt: "Hampi’s ancient stone temple and granite landscape" },
    { place: "Gokarna", type: "Beaches & cafés", duration: "2N / 3D", image: "/images/gokarna-coast.png", alt: "A quiet crescent beach along Gokarna’s rocky coastline" },
    { place: "Araku Valley", type: "Coffee & hills", duration: "2N / 3D", image: "/images/araku-valley.png", alt: "Green Eastern Ghats hills around Araku Valley" },
  ],
  Bengaluru: [
    { place: "Coorg", type: "Misty estates", duration: "2N / 3D", image: "/images/coorg-estate.png", alt: "Misty coffee estate in the hills of Coorg" },
    { place: "Wayanad", type: "Forest & trails", duration: "2N / 3D", image: "/images/wayanad-forest.png", alt: "A rainforest trail through Wayanad’s green hills" },
    { place: "Gokarna", type: "Coastal escapes", duration: "2N / 3D", image: "/images/gokarna-coast.png", alt: "A quiet crescent beach along Gokarna’s rocky coastline" },
  ],
};

export function Hero() {
  return (
    <section id="top" className="hero-section">
      <div className="hero-inner">
        <div className="hero-copy">
          <div className="hero-pill"><span className="pulse-dot" /> Reimagining weekend travel in India</div>
          <h1 className="font-serif">Travel together. <span>Without the group chat chaos.</span></h1>
          <p className="hero-description">Kithva connects verified solo travelers into small groups of 4 to 6, locks everyone’s commitment upfront, and takes care of the booking—so your weekend plans actually leave the chat.</p>
          <div className="hero-actions">
            <a className="button-quiet" href="#mission">Read our story <ArrowDownRight aria-hidden="true" /></a>
          </div>
          <div className="proof-row" aria-label="Kithva travel promises">
            <span><BadgeCheck aria-hidden="true" />Verified travelers only</span>
            <span><LockKeyhole aria-hidden="true" />Zero flaking</span>
            <span><UsersRound aria-hidden="true" />Female-only trips available</span>
          </div>
        </div>
        <div className="hero-art" aria-label="A preview of a Kithva weekend trip">
          <div className="hero-photo-wrap">
            <img src="/images/hampi-editorial.png" alt="First light over Hampi’s ancient stone temple and granite landscape" className="hero-photo" />
            <div className="photo-shade" />
            <div className="photo-caption"><span className="caption-kicker">A weekend, together</span><strong>Hampi, Karnataka</strong><span>Friday departure · 2 nights</span></div>
            <div className="cohort-stamp"><Compass aria-hidden="true" /><span>Small group<br />good to go</span></div>
          </div>
          <div className="cohort-card">
            <div className="cohort-top"><span className="cohort-status"><span /> A trip with people like you</span><span className="cohort-count">4–6</span></div>
            <div className="cohort-track" aria-hidden="true"><span /><span /><span /><span /></div>
            <div className="cohort-bottom"><span><UsersRound aria-hidden="true" /> Small group, shared plans</span><span className="cohort-price">2N <small>/ 3D</small></span></div>
          </div>
          <div className="orbit-note"><span className="orbit-icon"><HeartHandshake aria-hidden="true" /></span><span><strong>Plans that happen.</strong><small>Less chat. More out there.</small></span></div>
        </div>
      </div>
      <div className="hero-bottomline"><span>Good weekends are better together</span><span>India · 2026</span></div>
    </section>
  );
}

export function MissionSection() {
  return (
    <section className="section mission-section" id="mission">
      <div className="section-inner">
        <div className="section-heading mission-heading">
          <p className="eyebrow">Why Kithva exists</p>
          <h2>Great trips shouldn’t fall apart before they even begin.</h2>
        </div>
        <div className="mission-grid">
          <div className="mission-principles">
            <article className="principle-card"><span className="principle-mark"><Compass aria-hidden="true" /></span><p className="eyebrow">Our vision</p><p>A world where anyone can step out for a weekend adventure—safely, affordably, and with people who genuinely match their vibe.</p></article>
            <article className="principle-card"><span className="principle-mark"><Sparkles aria-hidden="true" /></span><p className="eyebrow">Our mission</p><p>Replace awkward forums, endless WhatsApp debates, and last-minute cancellations with a trusted, effortless way for solo travelers to explore together.</p></article>
          </div>
          <div className="reality-panel">
            <p className="reality-title">The everyday reality we’re changing</p>
            <div className="reality-list">
              {realities.map(({ title, body, icon: Icon }) => <article className="reality-card" key={title}><span className="reality-icon"><Icon aria-hidden="true" /></span><div><h3>{title}</h3><p>{body}</p></div></article>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HowItWorksSection() {
  return (
    <section className="section product-section" id="how-it-works">
      <div className="section-inner">
        <div className="section-heading centered-heading">
          <p className="eyebrow">How it works</p>
          <h2>Four simple steps from <span>“I need a break”</span> to “See you Friday.”</h2>
          <p className="section-lede">A thoughtful little plan, from first hello to the ride home.</p>
        </div>
        <div className="step-grid">
          {steps.map(({ number, title, detail, icon: Icon, body }) => (
            <article className="step-card" key={number}>
              <div className="step-card-head"><span className="step-number font-mono">{number}</span><Icon aria-hidden="true" /></div>
              <div className="step-detail">{detail}</div>
              <h3>{title}</h3>
              <p>{body}</p>
              {number !== "04" && <span className="step-connector" aria-hidden="true"><ArrowRight /></span>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TrustSection() {
  return (
    <section className="section trust-section" id="safety">
      <div className="section-inner">
        <div className="trust-intro">
          <div className="section-heading">
            <p className="eyebrow">Safety first</p>
            <h2>Trust isn’t a feature. It’s the foundation.</h2>
          </div>
          <p className="trust-aside">A good trip starts with feeling comfortable about who’s coming along—and how the plan comes together.</p>
        </div>
        <div className="trust-grid">
          {trustCards.map(({ title, icon: Icon, body }) => (
            <article className="trust-card" key={title}>
              <span className="trust-icon"><Icon aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
        <div className="trust-footnote"><span className="trust-footnote-line" /><span>Verified people. Clear commitments. Room to enjoy the weekend.</span></div>
      </div>
    </section>
  );
}

export function CorridorsSection() {
  const [city, setCity] = useState<keyof typeof corridors>("Hyderabad");
  return (
    <section className="section corridor-section" id="escapes">
      <div className="section-inner">
        <div className="corridor-header">
          <div className="section-heading">
            <p className="eyebrow">Weekend escapes · launching soon</p>
            <h2>Curated 2–3 day getaways from India’s busiest cities.</h2>
            <p className="section-lede">A few good places to begin, with a small group heading the same way.</p>
          </div>
          <div className="city-switch" role="group" aria-label="Choose your departure city">
            {(Object.keys(corridors) as Array<keyof typeof corridors>).map((name) => (
              <button className={city === name ? "city-option active" : "city-option"} key={name} type="button" aria-pressed={city === name} onClick={() => setCity(name)}>
                From {name}
              </button>
            ))}
          </div>
        </div>
        <div className="corridor-grid" aria-live="polite">
          {corridors[city].map((trip, index) => (
            <article className={`corridor-card corridor-card-${index + 1}`} key={trip.place}>
              <div className="corridor-card-top"><span className="duration-tag">{trip.duration}</span><Compass aria-hidden="true" /></div>
              <img className="corridor-photo" src={trip.image} alt={trip.alt} loading="lazy" />
              <div className="corridor-place"><h3>{trip.place}</h3><p>{trip.type}</p></div>
              <div className="corridor-card-bottom"><span><UsersRound aria-hidden="true" /> 4–6 travelers</span><strong>Female-only option</strong></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
