// Growing Together Tour page
const Tour = ({ go }) =>
<div className="page">
    <section className="section" style={{ paddingTop: 64, paddingBottom: 32 }}>
      <div className="container">
        <div className="tour-hero">
          <div>
            <span className="eyebrow">Phase 1 · June — November 2026</span>
            <h1 className="mt-24" style={{ fontSize: "clamp(44px, 6.5vw, 92px)", lineHeight: 0.97 }}>
              The <em className="display" style={{ color: "var(--clay)" }}>Growing Together</em> Tour.
            </h1>
            <p className="lede mt-40">
              Assess readiness, challenge assumptions, and deepen the relationships that make the next phases possible.
            </p>
            <p style={{ marginTop: 20, color: "var(--moss-2)" }}>
              The Growing Together Tour covers approximately 920 miles across Colorado's four major watersheds — the Colorado, South Platte, Arkansas, and Rio Grande — touching communities all across Colorado. Beginning in Durango and moving through the San Juans, the Western Slope, the Front Range, Pueblo, and the San Luis Valley.
            </p>
          </div>
          <div>
            <img src="assets/co-watersheds.jpg" alt="Map of Colorado's four major watersheds — Colorado, South Platte, Arkansas, and Rio Grande" style={{ width: "100%", height: "auto", borderRadius: 6, border: "1px solid var(--rule)", display: "block" }} />
          </div>
        </div>

        <div className="tour-stats">
          <div className="tour-stat"><div className="val">920</div><div className="lbl">Miles</div></div>
          <div className="tour-stat"><div className="val">4</div><div className="lbl">Major Watersheds</div></div>
          <div className="tour-stat"><div className="val">6</div><div className="lbl">Months</div></div>
          <div className="tour-stat"><div className="val">343K</div><div className="lbl">Engaged Audience</div></div>
        </div>
      </div>
    </section>

    {/* THREE OBJECTIVES */}
    <section className="section">
      <div className="container">
        <span className="eyebrow">Three objectives</span>
        <h2 className="mt-24" style={{ fontSize: 44, maxWidth: "26ch" }}>
          Three objectives guide every conversation on the road.
        </h2>
        <div className="grid-3" style={{ marginTop: 40 }}>
          <div className="card">
            <span className="eyebrow">01</span>
            <h3 style={{ marginTop: 14, fontSize: 28 }}>Assess readiness</h3>
            <p style={{ marginTop: 12, fontSize: 14.5, color: "var(--moss-2)" }}>Discover which Colorado watershed(s) have the conditions for full regenerative watershed activation in Phase 2 — active regenerative land stewards, basic local food system infrastructure, local food momentum in schools, and business community engagement.</p>
          </div>
          <div className="card">
            <span className="eyebrow">02</span>
            <h3 style={{ marginTop: 14, fontSize: 28 }}>Challenge assumptions</h3>
            <p style={{ marginTop: 12, fontSize: 14.5, color: "var(--moss-2)" }}>The model exists on paper. The tour introduces it to the people who are in relationship with the land, the schools, the community finance landscape, and the ecological realities on the ground.</p>
          </div>
          <div className="card">
            <span className="eyebrow">03</span>
            <h3 style={{ marginTop: 14, fontSize: 28 }}>Deepen relationships</h3>
            <p style={{ marginTop: 12, fontSize: 14.5, color: "var(--moss-2)" }}>The work is built on trust. The tour is an opportunity to listen deeply and honor the already existing efforts of the people and organizations with which we are already connected in communities throughout Colorado.</p>
          </div>
        </div>
      </div>
    </section>

    {/* LANDSCAPE ILLUS */}
    <section style={{ background: "var(--paper)", borderTop: "1px solid var(--rule)", borderBottom: "1px solid var(--rule)" }}>
      <div className="container" style={{ padding: "32px 40px" }}>
        <img src="assets/mountain-road.jpg" alt="A winding mountain road through a Colorado valley beneath snow-capped peaks" style={{ width: "100%", height: 460, objectFit: "cover", borderRadius: 6, display: "block" }} />
      </div>
    </section>

    {/* TIMELINE */}
    <section className="section">
      <div className="container">
        <span className="eyebrow">Phase 1 timeline</span>
        <h2 className="mt-24" style={{ fontSize: 40 }}>Two and a half months of preparation. One month on the road. Two and a half months of reporting.</h2>

        <div className="timeline">
          {[
        { month: "Prep · June", title: "Foundations Set", body: "Planning for on-tour meetings. Social systems and technology set up. Tour logistics — lodging, van rental, and route." },
        { month: "Prep · July", title: "Campaign Launches", body: "Tour logistics finalized. On-tour content production strategy. % for Kids Campaign launched. Brand pledge pipeline activated. Local news networks engaged." },
        { month: "On Tour · August", title: "On The Road", body: "Colorado watersheds assessment. Content captured daily. Whole-systems watershed regeneration architecture and Holistic Context conversations initiated. Local news networks met." },
        { month: "On Tour · Sept", title: "Production & Gathering", body: "Vlog content captured and published. Ground-Truthing Report drafted. Post-tour virtual gathering and Crestone Energy Fair presentations." },
        { month: "Post-Tour · Oct", title: "Phase 2 Conversations", body: "Brand pledge pipeline maturing. Phase 2 funding conversations initiated. Phase 2 watershed selection process initiated." },
        { month: "Close · November", title: "Launch Phase 2", body: "Brand pledge relationships finalized. Phase 2 funding conversations continued. Ground-Truthing Report delivered. Phase 2 watershed selection process finalized." }].
        map((r) =>
        <React.Fragment key={r.month}>
              <div className="timeline-month">{r.month}</div>
              <div className="timeline-content">
                <h4>{r.title}</h4>
                <p>{r.body}</p>
              </div>
            </React.Fragment>
        )}
        </div>
      </div>
    </section>

    {/* WHAT THE TOUR PRODUCES */}
    <section className="section" style={{ background: "var(--moss)", color: "var(--paper)" }}>
      <div className="container">
        <span className="eyebrow" style={{ color: "var(--wheat)" }}>What the tour produces</span>
        <h2 className="mt-24" style={{ color: "var(--wheat)", fontSize: 44, maxWidth: "22ch" }}>
          A Ground-Truthing Report. A growing audience. A maturing brand pledge network.
        </h2>

        <div className="grid-3" style={{ marginTop: 48 }}>
          <div className="card-earth" style={{ background: "rgba(244,237,224,0.06)", border: "1px solid rgba(244,237,224,0.15)" }}>
            <h3 style={{ color: "var(--wheat)", fontSize: 26 }}>Ground-Truthing Report</h3>
            <p style={{ color: "rgba(244,237,224,0.8)", fontSize: 14.5, marginTop: 12 }}>A watershed-by-watershed assessment of real conditions: who is ready, what infrastructure exists, what is missing, and where the enabling environments for regenerative activation already exist. The evidentiary foundation for every Phase 2 decision.</p>
          </div>
          <div className="card-earth" style={{ background: "rgba(244,237,224,0.06)", border: "1px solid rgba(244,237,224,0.15)" }}>
            <h3 style={{ color: "var(--wheat)", fontSize: 26 }}>Growing Audience</h3>
            <p style={{ color: "rgba(244,237,224,0.8)", fontSize: 14.5, marginTop: 12 }}>A media presence that meets people where they are — through journalism, a fully produced vlog series, social media relations, and local and regional news networks. Making the invisible visible.</p>
          </div>
          <div className="card-earth" style={{ background: "rgba(244,237,224,0.06)", border: "1px solid rgba(244,237,224,0.15)" }}>
            <h3 style={{ color: "var(--wheat)", fontSize: 26 }}>Maturing Brand Pledge Network</h3>
            <p style={{ color: "rgba(244,237,224,0.8)", fontSize: 14.5, marginTop: 12 }}>Mission-aligned brands engaged throughout Phase 1 are getting close to or are ready to make % for Kids revenue pledge commitments. The tour builds a committed and growing audience which directly strengthens the case for brands to commit.</p>
          </div>
        </div>

        <div className="grid-2" style={{ marginTop: 24 }}>
          <div className="card-earth" style={{ background: "rgba(244,237,224,0.06)", border: "1px solid rgba(244,237,224,0.15)" }}>
            <h3 style={{ color: "var(--wheat)", fontSize: 26 }}>Community Crowdfunding</h3>
            <p style={{ color: "rgba(244,237,224,0.8)", fontSize: 14.5, marginTop: 12 }}>Alongside the Growing Together Tour, a community crowdfunding campaign opens a participatory on-ramp for anyone who wants to follow the tour into Phase 2 and beyond.</p>
          </div>
          <div className="card-earth" style={{ background: "rgba(244,237,224,0.06)", border: "1px solid rgba(244,237,224,0.15)" }}>
            <h3 style={{ color: "var(--wheat)", fontSize: 26 }}>Post-Tour Sharing</h3>
            <p style={{ color: "rgba(244,237,224,0.8)", fontSize: 14.5, marginTop: 12 }}>A live virtual gathering open to anyone who followed the tour. The Crestone Energy Fair. Conference presentations. Every invitation is an opportunity to share the tour's findings. The tour ends but the momentum continues.</p>
          </div>
        </div>
      </div>
    </section>

    {/* PHASE 1 AT A GLANCE */}
    <section className="section">
      <div className="container">
        <div className="two-col uneven">
          <div>
            <span className="eyebrow">Phase 1 at a glance</span>
            <h2 className="mt-24" style={{ fontSize: "46px" }}>
              Two and a half months of prep. <span className="display" style={{ color: "var(--clay)" }}>One month on the road.</span> Two and a half months of reporting.
            </h2>
          </div>
          <div>
            <p style={{ color: "var(--moss-2)" }}>
              Phase 1 unfolds across six months — preparation, the tour itself, and a post-tour reporting period dedicated to content, brand pledge finalization, and Phase 2 watershed selection.
            </p>
            <div style={{ marginTop: 32, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 0, borderTop: "1px solid var(--rule)", borderBottom: "1px solid var(--rule)" }}>
              <div style={{ padding: "20px", borderRight: "1px solid var(--rule)" }}>
                <div style={{ fontFamily: "var(--f-display)", fontSize: 32, color: "var(--moss)" }}>2.5 mo</div>
                <div style={{ fontFamily: "var(--f-mono)", fontSize: 10, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--moss-2)", marginTop: 4 }}>Preparation</div>
              </div>
              <div style={{ padding: "20px", borderRight: "1px solid var(--rule)" }}>
                <div style={{ fontFamily: "var(--f-display)", fontSize: 32, color: "var(--moss)" }}>1 mo</div>
                <div style={{ fontFamily: "var(--f-mono)", fontSize: 10, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--moss-2)", marginTop: 4 }}>On the road</div>
              </div>
              <div style={{ padding: "20px" }}>
                <div style={{ fontFamily: "var(--f-display)", fontSize: 32, color: "var(--moss)" }}>2.5 mo</div>
                <div style={{ fontFamily: "var(--f-mono)", fontSize: 10, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--moss-2)", marginTop: 4 }}>Post-tour</div>
              </div>
            </div>
            <p style={{ marginTop: 16, fontSize: 13, color: "var(--moss-2)", fontStyle: "italic" }}>
              Target: June through November 2026.
            </p>
          </div>
        </div>
      </div>
    </section>

    {/* GLOBAL % FOR KIDS */}
    <section className="section" style={{ background: "var(--paper)", borderTop: "1px solid var(--rule)" }}>
      <div className="container narrow">
        <span className="eyebrow">Launching during the tour</span>
        <h2 className="mt-24" style={{ fontSize: 44 }}>
          The Global % for Kids Campaign.
        </h2>
        <p className="lede mt-24">
          Global and national brands already committed to sourcing from and/or supporting regenerative land stewards are invited to pledge a percentage of certified and/or verified regenerative product-line revenue to Rooting Local.
        </p>
        <p style={{ marginTop: 20, color: "var(--moss-2)" }}>
          Our primary focus is on brands operating within verified regenerative communities — including Savory's Land to Market, Regenerative Organic Certified (ROC), Real Organic Project, Regenified, and other third-party verified frameworks. The % for Kids Campaign gives them a mission-aligned impact partnership: traceable supply systems connected to documented watershed health and child nutrition outcomes in communities.
        </p>
      </div>
    </section>
  </div>;


window.Tour = Tour;