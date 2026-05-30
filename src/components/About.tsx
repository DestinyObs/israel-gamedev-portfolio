import { useReveal } from '../hooks/useReveal';

export default function About() {
  const textRef = useReveal();
  const cardRef = useReveal();

  return (
    <section className="section about-section" id="about">
      <div className="container">
        <div className="section-eye mono">// about me</div>
        <div className="about-grid">

          <div className="about-text reveal" ref={textRef as React.RefObject<HTMLDivElement>}>
            <h2 className="section-title">Building Worlds.<br />One Frame<br />at a Time.</h2>
            <p className="body-text">
              I'm a game developer based in Ottawa, Canada with a deep passion for crafting interactive experiences that blur the line between the real and the imagined. From the physics of a single falling leaf to the architecture of a 100-player multiplayer server — every detail matters.
            </p>
            <p className="body-text">
              My work is grounded in engineering discipline: clean systems, scalable architectures, and obsessive performance tuning. But it's driven by a simple goal — make something that feels <em>alive</em>.
            </p>
            <div className="platform-chips">
              {['PC', 'PlayStation 5', 'Xbox Series X', 'Switch', 'iOS / Android', 'VR / AR', 'WebGL'].map((p) => (
                <span key={p} className="chip">{p}</span>
              ))}
            </div>
          </div>

          <div className="about-card-wrap reveal" ref={cardRef as React.RefObject<HTMLDivElement>}>
            <div className="about-card">
              <div className="about-card-glow" />
              <div className="about-avatar">IO</div>
              <div className="about-card-info">
                <div className="about-name">Israel Okonkwo</div>
                <div className="about-role mono">Game Developer & Technical Artist</div>
              </div>
              <div className="about-meta">
                <div className="meta-row">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
                  </svg>
                  Ottawa, ON, Canada
                </div>
                <div className="meta-row">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.26 12.4a19.79 19.79 0 0 1-3-8.63A2 2 0 0 1 3.18 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9a16 16 0 0 0 6.85 6.85l.61-.61a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  +1 613-600-6819
                </div>
                <div className="meta-row">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" />
                  </svg>
                  vinceisrael7@gmail.com
                </div>
              </div>
              <div className="engine-tags">
                <span className="etag ue">Unreal Engine 5</span>
                <span className="etag unity">Unity DOTS</span>
                <span className="etag godot">Godot 4</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
