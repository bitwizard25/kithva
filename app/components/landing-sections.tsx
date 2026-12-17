import { useEffect, useState, type CSSProperties } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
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
import type { HeroDepartureCity } from "./kithva-site";
import { Reveal } from "./reveal";

const realities = [
  { title: "No more solo penalty", body: "Share stays and intercity travel fairly instead of paying 30–50% extra just because you’re going alone.", icon: Banknote },
  { title: "No more ghosting", body: "Everyone commits before plans are finalized, so nobody disappears when it’s time to book.", icon: BadgeCheck },
  { title: "No more unpaid organizer", body: "Skip the Splitwise reminders, hotel tabs, and 400 unread messages. Kithva keeps the whole group in sync.", icon: HeartHandshake },
];

const steps = [
  { number: "01", title: "Verify in seconds", detail: "A real person, every time", icon: BadgeCheck, body: "Quick government ID verification helps ensure every traveler is real and accountable." },
  { number: "02", title: "Meet your small group", detail: "4–6 like-minded travelers", icon: UsersRound, body: "Match with people who share your destination, budget, pace, and travel style." },
  { number: "03", title: "Commit together", detail: "Reserved via bank UPI", icon: LockKeyhole, body: "Each traveler reserves their share safely in their own bank via UPI before booking begins." },
  { number: "04", title: "Pack your bags", detail: "The plan is taken care of", icon: Sparkles, body: "Once the group is in, Kithva finalizes your plan and books your stay and travel. Afterward, travelers rate one another." },
];

const trustCards = [
  { title: "Verified identity, always", icon: ShieldCheck, body: "Every traveler verifies through DigiLocker before joining a group. Choose mixed, female-only, or male-only cohorts to travel the way you feel most comfortable." },
  { title: "Your money stays safe", icon: Banknote, body: "Your trip share is reserved in your own bank until the group confirms. If the trip doesn’t fill, the reservation is released automatically." },
  { title: "Community accountability", icon: HeartHandshake, body: "After each trip, peer ratings recognize respectful, punctual co-travelers and help keep the Kithva community welcoming." },
];

const corridors = {
  Hyderabad: [
    { place: "Hampi", type: "Heritage & sunsets", cue: "Slow mornings · Heritage walk · ₹6,500–₹8,500 est.", duration: "2N / 3D", image: "/images/hampi-editorial.webp", alt: "Hampi’s ancient stone temple and granite landscape" },
    { place: "Gokarna", type: "Beaches & cafés", cue: "Coastal trail · Cliff cafés · ₹6,500–₹8,500 est.", duration: "2N / 3D", image: "/images/gokarna-coast.webp", alt: "A quiet crescent beach along Gokarna’s rocky coastline" },
    { place: "Araku Valley", type: "Coffee & hills", cue: "Scenic drive · Estate roast · ₹6,000–₹8,000 est.", duration: "2N / 3D", image: "/images/araku-valley.webp", alt: "Green Eastern Ghats hills around Araku Valley" },
  ],
  Bengaluru: [
    { place: "Coorg", type: "Misty estates", cue: "Estate trails · Fireside dinners · ₹6,000–₹8,000 est.", duration: "2N / 3D", image: "/images/coorg-estate.webp", alt: "Misty coffee estate in the hills of Coorg" },
    { place: "Wayanad", type: "Forest & trails", cue: "Early trek · Canopy stays · ₹6,000–₹8,000 est.", duration: "2N / 3D", image: "/images/wayanad-forest.webp", alt: "A rainforest trail through Wayanad’s green hills" },
    { place: "Gokarna", type: "Coastal escapes", cue: "Beach walk · Sunset shack · ₹6,500–₹8,500 est.", duration: "2N / 3D", image: "/images/gokarna-coast.webp", alt: "A quiet crescent beach along Gokarna’s rocky coastline" },
  ],
};

const upcomingCities = [
  { city: "Pune", escapes: "Lonavala · Mahabaleshwar · Konkan coast", window: "Next wave" },
  { city: "Chennai", escapes: "Pondicherry · Yelagiri · Mahabalipuram", window: "Next wave" },
  { city: "Kochi", escapes: "Munnar · Varkala · Vagamon hills", window: "Next wave" },
];

const heroCityMeta: Record<HeroDepartureCity, { destination: string; estimate: string }> = {
  Hyderabad: {
    destination: "Hampi sunrise",
    estimate: "₹6,500–₹8,500",
  },
  Bengaluru: {
    destination: "Coorg sunrise",
    estimate: "₹6,000–₹8,000",
  },
};

const heroCohortPills = [
  { value: "Mixed Cohort", label: "Mixed" },
  { value: "Female-Only Cohort", label: "Female-Only" },
  { value: "Male-Only Cohort", label: "Male-Only" },
] as const;

type CorridorTab = keyof typeof corridors | "ComingSoon";

interface HeroProps {
  selectedCity: HeroDepartureCity;
  selectedInterest: string;
  onCityChange: (city: HeroDepartureCity) => void;
  onInterestChange: (interest: string) => void;
}

export function Hero({
  selectedCity,
  selectedInterest,
  onCityChange,
  onInterestChange,
}: HeroProps) {
  const activeMeta = heroCityMeta[selectedCity];
  const shortCohort =
    heroCohortPills.find((pill) => pill.value === selectedInterest)?.label ?? "Mixed";

  const tripArcStages = [
    {
      code: "A",
      title: "Solo wish",
      detail: "Verify in seconds",
    },
    {
      code: "B",
      title: "Match 4–6",
      detail: `Lock via bank UPI · ${activeMeta.estimate}`,
    },
    {
      code: "Z",
      title: activeMeta.destination,
      detail: `${shortCohort} · Booked & ready`,
    },
  ];

  return (
    <section id="top" className="hero-section">
      <div className="hero-inner">
        <div className="hero-copy">
          <div className="hero-pill hero-stagger" style={{ "--reveal-delay": "0ms" } as CSSProperties}>Small-group weekend travel · India</div>
          <h1 className="hero-stagger" style={{ "--reveal-delay": "60ms" } as CSSProperties}>Travel together. <span>Without the group chat chaos.</span></h1>
          <p className="hero-description hero-stagger" style={{ "--reveal-delay": "120ms" } as CSSProperties}>Kithva connects verified solo travelers into small groups of 4 to 6, locks everyone’s commitment upfront, and takes care of the booking—so your weekend plans actually leave the chat.</p>
          <div className="hero-actions hero-stagger" style={{ "--reveal-delay": "180ms" } as CSSProperties}>
            <a className="button-primary" href="#waitlist">Join early access <ArrowRight aria-hidden="true" /></a>
            <a className="button-quiet" href="#mission">Read our story <ArrowDownRight aria-hidden="true" /></a>
          </div>
          <div className="proof-row hero-stagger" style={{ "--reveal-delay": "240ms" } as CSSProperties} aria-label="Kithva travel promises">
            <span><BadgeCheck aria-hidden="true" />Verified travelers only</span>
            <span><LockKeyhole aria-hidden="true" />Zero flaking</span>
            <span><UsersRound aria-hidden="true" />Mixed, female-only &amp; male-only</span>
          </div>
        </div>
        <div className="hero-art hero-stagger" style={{ "--reveal-delay": "120ms" } as CSSProperties} aria-label="A preview of a Kithva weekend trip">
          <div className="hero-photo-wrap">
            <img src="/images/hampi-editorial.webp" alt="First light over Hampi’s ancient stone temple and granite landscape" className="hero-photo" />
            <div className="photo-shade" />
            <div className="photo-caption">
              <span className="caption-kicker">A weekend, together</span>
              <strong>Hampi, Karnataka</strong>
              <span>Friday departure · 2N / 3D</span>
            </div>
          </div>
          <div className="hero-journey-card" aria-label="Preview and customize your trip preference">
            <div className="journey-head">
              <span className="journey-kicker font-mono">Point A → Point Z</span>
              <a className="journey-link" href="#mission">
                See our mission <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
            <div className="journey-controls">
              <div className="journey-pill-group" role="group" aria-label="Choose departure city">
                {(Object.keys(heroCityMeta) as HeroDepartureCity[]).map((cityName) => (
                  <button
                    key={cityName}
                    type="button"
                    className={selectedCity === cityName ? "journey-pill is-active" : "journey-pill"}
                    aria-pressed={selectedCity === cityName}
                    onClick={() => onCityChange(cityName)}
                  >
                    {cityName}
                  </button>
                ))}
              </div>
              <div className="journey-pill-group" role="group" aria-label="Choose cohort preference">
                {heroCohortPills.map((pill) => (
                  <button
                    key={pill.value}
                    type="button"
                    className={selectedInterest === pill.value ? "journey-pill is-active" : "journey-pill"}
                    aria-pressed={selectedInterest === pill.value}
                    onClick={() => onInterestChange(pill.value)}
                  >
                    {pill.label}
                  </button>
                ))}
              </div>
            </div>
            <ol className="journey-arc">
              {tripArcStages.map((stage) => (
                <li className="journey-stage" key={stage.code}>
                  <span className="journey-badge font-mono" aria-hidden="true">
                    {stage.code}
                  </span>
                  <div className="journey-stage-copy">
                    <strong>{stage.title}</strong>
                    <span>{stage.detail}</span>
                  </div>
                </li>
              ))}
            </ol>
            <div className="journey-footer">
              <a className="journey-lock-link" href="#waitlist">
                Lock this preference <ArrowRight aria-hidden="true" />
              </a>
            </div>
          </div>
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
        <Reveal>
          <div className="section-heading mission-heading">
            <p className="eyebrow">Why Kithva exists</p>
            <h2>Great trips shouldn’t fall apart before they even begin.</h2>
          </div>
        </Reveal>
        <Reveal delayMs={80}>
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
        </Reveal>
      </div>
    </section>
  );
}

export function HowItWorksSection() {
  return (
    <section className="section product-section" id="how-it-works">
      <div className="section-inner">
        <Reveal>
          <div className="section-heading centered-heading">
            <p className="eyebrow">How it works</p>
            <h2>Four simple steps from <span>“I need a break”</span> to “See you Friday.”</h2>
            <p className="section-lede">A thoughtful little plan, from first hello to the ride home.</p>
          </div>
        </Reveal>
        <Reveal delayMs={70}>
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
        </Reveal>

        <Reveal delayMs={120}>
          <aside className="weekend-split-card" aria-label="Sample 2N/3D weekend itinerary and cost split">
            <div className="weekend-split-head">
              <span className="weekend-split-kicker font-mono">Sample 2N / 3D Weekend Split · Hampi</span>
              <span className="weekend-split-compare font-mono">
                <strong>₹6,800 / person</strong>
                <span className="split-note">split 5 ways — stay + travel + coordination</span>
                <span className="split-solo">vs ₹11,500+ solo</span>
              </span>
            </div>
            <ol className="weekend-split-timeline">
              <li>
                <span className="split-time font-mono">Fri 10 PM</span>
                <span>Depart Hyderabad</span>
              </li>
              <li>
                <span className="split-time font-mono">Sat</span>
                <span>Stay &amp; sunrise walk</span>
              </li>
              <li>
                <span className="split-time font-mono">Sun 6:30 PM</span>
                <span>Sunset &amp; return</span>
              </li>
            </ol>
          </aside>
        </Reveal>
      </div>
    </section>
  );
}

export function TrustSection() {
  return (
    <section className="section trust-section" id="safety">
      <div className="section-inner">
        <Reveal>
          <div className="trust-intro">
            <div className="section-heading">
              <p className="eyebrow">Safety first</p>
              <h2>Trust isn’t a feature. It’s the foundation.</h2>
            </div>
            <p className="trust-aside">A good trip starts with feeling comfortable about who’s coming along—and how the plan comes together.</p>
          </div>
        </Reveal>
        <Reveal delayMs={80}>
          <div className="trust-grid">
            {trustCards.map(({ title, icon: Icon, body }) => (
              <article className="trust-card" key={title}>
                <span className="trust-icon"><Icon aria-hidden="true" /></span>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </Reveal>
        <div className="trust-footnote"><span className="trust-footnote-line" /><span>Verified people. Clear commitments. Room to enjoy the weekend.</span></div>
      </div>
    </section>
  );
}

interface CorridorsSectionProps {
  selectedCity: HeroDepartureCity;
  onCityChange: (city: HeroDepartureCity) => void;
}

export function CorridorsSection({ selectedCity, onCityChange }: CorridorsSectionProps) {
  const [activeTab, setActiveTab] = useState<CorridorTab>(selectedCity);

  useEffect(() => {
    setActiveTab(selectedCity);
  }, [selectedCity]);

  const handleSelectCity = (name: HeroDepartureCity) => {
    setActiveTab(name);
    onCityChange(name);
  };

  return (
    <section className="section corridor-section" id="escapes">
      <div className="section-inner">
        <Reveal>
          <div className="corridor-header">
            <div className="section-heading">
              <p className="eyebrow">Weekend escapes · launching soon</p>
              <h2>Curated 2–3 day getaways from India’s busiest cities.</h2>
              <p className="section-lede">A few good places to begin, with a small group heading the same way.</p>
            </div>
            <div className="city-switch" role="group" aria-label="Choose your departure city">
              {(Object.keys(corridors) as Array<keyof typeof corridors>).map((name) => (
                <button
                  className={activeTab === name ? "city-option active" : "city-option"}
                  key={name}
                  type="button"
                  aria-pressed={activeTab === name}
                  onClick={() => handleSelectCity(name)}
                >
                  From {name}
                </button>
              ))}
              <button
                className={activeTab === "ComingSoon" ? "city-option active" : "city-option"}
                type="button"
                aria-pressed={activeTab === "ComingSoon"}
                onClick={() => setActiveTab("ComingSoon")}
              >
                More Cities Coming Soon
              </button>
            </div>
          </div>
        </Reveal>

        <Reveal delayMs={80}>
          <div aria-live="polite">
            {activeTab === "ComingSoon" ? (
              <div className="upcoming-wrap">
                <div className="upcoming-grid">
                  {upcomingCities.map((item) => (
                    <article className="upcoming-card" key={item.city}>
                      <div className="corridor-card-top">
                        <span className="duration-tag">{item.window}</span>
                        <MapPin aria-hidden="true" />
                      </div>
                      <div className="upcoming-body">
                        <h3>Departures from {item.city}</h3>
                        <p>{item.escapes}</p>
                      </div>
                      <div className="corridor-card-bottom">
                        <span><UsersRound aria-hidden="true" /> 4–6 travelers</span>
                        <strong>Mixed · Female · Male</strong>
                      </div>
                    </article>
                  ))}
                </div>
                <div className="upcoming-cta-bar">
                  <p>Based in Pune, Chennai, Kochi, Mumbai, or Delhi NCR? Tell us where you want our next weekend route to launch.</p>
                  <a className="button-primary upcoming-cta" href="#waitlist">
                    Request Your City <ArrowRight aria-hidden="true" />
                  </a>
                </div>
              </div>
            ) : (
              <div className="corridor-grid">
                {corridors[activeTab].map((trip, index) => (
                  <article className={`corridor-card corridor-card-${index + 1}`} key={trip.place}>
                    <div className="corridor-card-top"><span className="duration-tag">{trip.duration}</span><Compass aria-hidden="true" /></div>
                    <div className="corridor-photo-frame">
                      <img className="corridor-photo" src={trip.image} alt={trip.alt} loading="lazy" />
                    </div>
                    <div className="corridor-place">
                      <h3>{trip.place}</h3>
                      <p className="corridor-type">{trip.type}</p>
                      <p className="corridor-cue font-mono">{trip.cue}</p>
                    </div>
                    <div className="corridor-card-bottom"><span><UsersRound aria-hidden="true" /> 4–6 travelers</span><strong>Mixed · Female · Male</strong></div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
