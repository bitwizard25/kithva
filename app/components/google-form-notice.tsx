export function GoogleFormNotice() {
  return (
    <section className="section google-form-section" id="google-form">
      <div className="section-inner">
        <div className="google-form-card">
          <div className="google-form-copy">
            <p className="eyebrow">A little more weekend, a lot less planning</p>
            <h2>Ready for your next weekend out?</h2>
            <p>Tell us what kind of weekend escape you&apos;re dreaming about. We&apos;ll be in touch when the next trip takes shape.</p>
          </div>
          <div className="google-form-embed">
            <iframe
              src="https://docs.google.com/forms/d/e/1FAIpQLScWuGFtSzpQ8uHkLZkHYth5A6YHU6XpnEzg6dD76CubTT4vCQ/viewform?embedded=true"
              title="Kithva weekend trip interest form"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
