// Home page
const Home = ({ go }) =>
<div className="page">
    {/* HERO */}
    <section className="hero">
      <div className="container">
        <div className="hero-grid">
          <div>
            <span className="eyebrow"></span>
            <h1 style={{ marginTop: 18, maxWidth: "600px", width: "500px" }}>
              Partnering with communities to <em>regenerate watersheds.</em>
            </h1>
            <p className="hero-sub">A watershed is not a line on a map. It is a living system. Stewarding at the watershed scale means stewarding the whole-system.</p>
            <div className="hero-meta">
              <button className="btn btn-ghost" onClick={() => go('kids')}>
                % for Kids
              </button>
              <button className="btn btn-primary" onClick={() => go('tour')}>
                The Growing Together Tour →
              </button>
            </div>
          </div>
          <div className="hero-illus">
            <NestedSystems />
          </div>
        </div>
      </div>
    </section>

    {/* SPONSOR STRIP */}
    <div className="sponsor-strip">
      <div className="container">
        <span className="eyebrow">An Earth Regeneration Alliance program fiscally sponsored by</span>
        <div className="brand-line"><a href="https://savory.global" target="_blank" rel="noopener noreferrer" style={{ color: "inherit", textDecoration: "none", borderBottom: "1px solid currentColor", paddingBottom: 1 }}>the Savory Institute</a></div>
        <div className="facts">
          <div className="fact"><strong>47</strong>Savory Hubs</div>
          <div className="fact"><strong>30</strong>Countries · 6 Continents</div>
          <div className="fact"><strong>100M+</strong>Acres Transformed</div>
        </div>
      </div>
    </div>

    {/* THE PROBLEM */}
    <section className="problem-band">
      <div className="container">
        <span className="eyebrow">The core challenge facing the regenerative movement</span>
        <h2 style={{ marginTop: 20 }}>
          Degraded watersheds are one of the core symptoms of multiple cascading crises across the world.
        </h2>
        <div className="two-col uneven" style={{ marginTop: 40 }}>
          <p style={{ color: "rgba(244,237,224,0.85)" }}>
            The root cause of watershed degeneration and degradation is extractive and destructive land and water management methods — derived from reductive, linear mindsets shaped to enforce siloed and extractive modes of competition.
          </p>
          <p>
            Colorado's watersheds are degrading. Fire frequency and intensity are escalating. Riparian zones are collapsing. Soil organic matter is declining. Hydrologic cycles are destabilizing. Aquifers struggle to recharge through dying soils. These are all symptoms of a single underlying failure: lands and waters managed for extraction rather than regeneration.
          </p>
        </div>

        <div className="consequences">
          {[
        { t: "Climate", d: "Degraded soils release stored carbon and increase surface temperatures.", r: "Healthy soils sequester carbon and lower temps." },
        { t: "Water", d: "Bare, compacted land sheds moisture.", r: "Healthy, living soil absorbs it during floods and holds it during droughts." },
        { t: "Fire", d: "Low biological diversity and dry fuel loads accelerate and intensify wildfires.", r: "Restoring watersheds addresses both." },
        { t: "Housing", d: "Watershed degradation threatens infrastructure and raises insurance costs.", r: "A resilient watershed protects local infrastructure and lowers insurance costs." },
        { t: "Food", d: "Nutrient-depleted soils produce nutrient-depleted food.", r: "Regenerative land produces food with measurably higher nutrient density." },
        { t: "Health", d: "Industrial food makes humans vulnerable to chronic health issues.", r: "Local, nutrient-dense, toxin-free food leads to health and ease." }].
        map((c) =>
        <div key={c.t} className="consequence">
              <h4>{c.t}</h4>
              <div className="degraded">
                <span className="label">Degraded</span>
                {c.d}
              </div>
              <div className="regen">
                <span className="label">Regenerated</span>
                {c.r}
              </div>
            </div>
        )}
        </div>
      </div>
    </section>

    {/* OUR APPROACH */}
    <section className="section">
      <div className="container">
        <div className="two-col uneven">
          <div>
            <span className="eyebrow">The core response from Rooting Local</span>
            <h2 className="mt-24" style={{ fontSize: "45px" }}>
              Rooting Local is not addressing the symptoms. It addresses the underlying systems-level cause.
            </h2>
          </div>
          <div>
            <p className="lede">
              We start where community relationships already exist and call in Indigenous Peoples — while extending the invitation to all — and then partner with and support individuals and entities in whole-systems thinking and a Holistic Management Framework.
            </p>
            <p style={{ marginTop: 20, color: "var(--moss-2)" }}>
              This, at once, initiates a new and ancient paradigm — returning humanity to collaborative relationships, reciprocity, common ground, and collective stewardship based in the Kinship Worldview of all Indigenous cultures across the world.
            </p>
          </div>
        </div>

        <div className="response-grid">
          <div className="card">
            <span className="eyebrow">Rooting local food in schools</span>
            <h3 className="mt-24" style={{ fontSize: 30 }}>The lunch tray and the land are connected.</h3>
            <p style={{ marginTop: 16, color: "var(--moss-2)" }}>
              Every school meal sourced from a regenerative land steward is also a vote for the land management practices that reverse ecological damage. Regeneratively raised meat, dairy, and produce carry low-to-no toxicity and measurably higher nutrient density — more of what a developing child's brain and body require.
            </p>
          </div>
          <div className="card">
            <span className="eyebrow">Rooting local water-holding capacity</span>
            <h3 className="mt-24" style={{ fontSize: 30 }}>Healthy soils moderate hydrologic extremes.</h3>
            <p style={{ marginTop: 16, color: "var(--moss-2)" }}>
              As more water is held in the soil, less runs off. Flood peaks slow. Stream flow becomes more reliable during drought. Restored riparian vegetation stabilizes banks, reduces erosion, and creates natural firebreaks — directly lowering regional insurance exposure.
            </p>
          </div>
        </div>

        <div style={{ marginTop: 64, display: "grid", gridTemplateColumns: "1fr 1.1fr", gap: 64, alignItems: "center" }}>
          <img src="assets/soil.jpg" alt="A pulled clump of grass revealing a deep, dense root system bound in living soil" style={{ width: "100%", height: 420, objectFit: "cover", borderRadius: 6, border: "1px solid var(--rule)", display: "block" }} />
          <div>
            <span className="eyebrow">What healthy soil does</span>
            <p className="lede mt-24" style={{ fontSize: "36px" }}>Holistic, regenerative land management not only grows nutrient-dense food, but it also improves soil organic matter, increases water-holding capacity, and sequesters carbon at scale.

          </p>
          </div>
        </div>
      </div>
    </section>

    {/* ARCHITECT & CONVENER */}
    <section className="section" style={{ background: "var(--paper)", borderTop: "1px solid var(--rule)", borderBottom: "1px solid var(--rule)" }}>
      <div className="container">
        <div className="narrow">
          <span className="eyebrow">What Rooting Local is</span>
          <h2 className="mt-24" style={{ fontSize: 52 }}>
            Convener <span className="display" style={{ color: "var(--clay)" }}>&</span> co-architect.
          </h2>
          <p className="lede mt-24" style={{ color: "var(--moss-2)" }}>
            We gather the right parties around the table, co-design the systems, and step back once the infrastructure runs itself. Most organizations working in food systems and land stewardship are operators — they sustain themselves by remaining indispensable. Rooting Local is built on a different premise: the goal is to support these systems in becoming sovereign and interdependent, eventually operating fully without Rooting Local.
          </p>
        </div>
      </div>
    </section>

    {/* WHAT WE PROVE */}
    <section className="section">
      <div className="container narrow">
        <span className="eyebrow">What this program proves</span>
        <h2 className="mt-24" style={{ fontSize: "clamp(40px, 5vw, 64px)" }}>
          Watershed regeneration is financially self-sustaining, systemically reinforcing, and replicable.
        </h2>
        <div className="prove-list">
          {[
        { t: "Healthy Kids", d: "Local, regenerative food in schools." },
        { t: "Resilient Ecology", d: "Rehydrated soil and a restored water cycle." },
        { t: "Regenerative Economy", d: "Housing access and local, regenerative entrepreneurship." }].
        map((item, i) =>
        <div key={i} className="prove-item">
              <span className="num">0{i + 1}</span>
              <p><strong style={{ fontStyle: "normal", color: "var(--clay)" }}>{item.t}</strong> — {item.d}</p>
            </div>
        )}
        </div>
      </div>
    </section>
  </div>;


window.Home = Home;