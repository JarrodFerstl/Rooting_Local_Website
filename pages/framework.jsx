// Framework page
const Framework = ({ go }) =>
<div className="page">
    <section className="section" style={{ paddingTop: 64 }}>
      <div className="container">
        <span className="eyebrow">The framework</span>
        <h1 className="mt-24" style={{ fontSize: "clamp(44px, 6vw, 84px)", lineHeight: 0.98, maxWidth: "20ch" }}>
          Why Bioregionalism <em className="display" style={{ color: "var(--clay)" }}>&</em> a Holistic Management Framework.
        </h1>
        <p className="lede mt-40" style={{ maxWidth: "58ch" }}>
          Our work is rooted in two commitments that, together, make watershed regeneration both possible and durable.
        </p>

        <div className="framework-pillars">
          <div className="pillar">
            <span className="pillar-label">Pillar 01 · Geography</span>
            <h3>The zip code doesn't matter. The watershed does.</h3>
            <p>A bioregion — defined by ecology, hydrology, climate, and food production capacity — is the natural unit for a resilient food and land stewardship system. The watershed is not merely a geographic boundary; it is a living system that determines where water flows, where and how fire travels, where soil builds or erodes, and what food can grow.</p>
            <p>Food grown within a bioregion travels shorter distances, employs local labor, keeps money circulating locally, and reflects the actual nutritional needs of the people who live there.</p>
            <p>Bioregionalism is not nostalgia — it is logistics, and it is risk management. Global and national supply chains are brittle and fragile. Bioregional and hyperlocal systems are adaptable and resilient.</p>
          </div>
          <div className="pillar">
            <span className="pillar-label">Pillar 02 · Alignment</span>
            <h3 style={{ width: "218px" }}>Holistic Management is not just a grazing methodology.</h3>
            <p>Developed by Allan Savory and advanced globally by the Savory Institute, the Holistic Management Framework is a context-specific, decision-making framework — a whole-systems alignment method for land stewards, organizations, and communities.</p>
            <p>It asks: What is your holistic context? What are you optimizing for? How do your decisions affect the whole?</p>
            <p>Rooting Local embeds the Holistic Management Framework at every level of the program. It is the condition under which consistently good decisions are made over time — especially important as humans navigate away from reductive, siloed, top-down mandates and move back into realignment with life's natural systems.</p>
          </div>
        </div>
      </div>
    </section>

    {/* PULL QUOTE */}
    <section className="section" style={{ background: "var(--moss)", color: "var(--paper)" }}>
      <div className="container narrow" style={{ textAlign: "center" }}>
        <p className="pullquote" style={{ color: "var(--wheat)", maxWidth: "unset", margin: "0 auto" }}>
          "A watershed is not a line on a map. It is a living system."
        </p>
        <p style={{ marginTop: 32, color: "rgba(244,237,224,0.7)", fontFamily: "var(--f-mono)", fontSize: 12, letterSpacing: "0.2em", textTransform: "uppercase", textAlign: "center" }}>

      </p>
      </div>
    </section>

    {/* HOLISTIC CONTEXT FIRST */}
    <section className="section">
      <div className="container">
        <div className="two-col uneven">
          <div>
            <span className="eyebrow">Holistic context first</span>
            <h2 className="mt-24" style={{ maxWidth: "18ch", fontSize: "54px" }}>
              Capital after context produces investment in a system that already knows where it's going.
            </h2>
          </div>
          <div>
            <p style={{ color: "var(--moss-2)", fontSize: 17 }}>
              No capital deploys until the necessary watershed regeneration participants have completed and adopted a locally-relevant holistic context. This is a commitment the community makes to itself.
            </p>
            <p style={{ color: "var(--moss-2)", fontSize: 17, marginTop: 16 }}>
              Capital before context produces transactions and possible alignment issues. Periodic holistic context checks are part of the ongoing alignment process to ensure consistently aligned outcomes.
            </p>

            <div className="callout" style={{ marginTop: 32 }}>
              <span className="eyebrow">Strategic partner</span>
              <h4 style={{ marginTop: 8 }}>The Savory Institute</h4>
              <p>Their accredited professional network, credibility, and methodology are all integral to how Rooting Local functions. Savory Institute holds a holistic decision-making framework and accredited practitioners across the world.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* WHAT THIS ACHIEVES */}
    <section className="section" style={{ background: "var(--paper)", borderTop: "1px solid var(--rule)", borderBottom: "1px solid var(--rule)" }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
          <div>
            <span className="eyebrow">Ripple effects</span>
            <h2 className="mt-24" style={{ fontSize: 44 }}>
              Addressing the root cause produces compounding positive outcomes.
            </h2>
            <p style={{ color: "var(--moss-2)", marginTop: 24 }}>When communities around the world adopt this program's MVF and align around the regeneration of their watershed, the effects are compounding — healing land, restoring the hydrologic cycle, and contributing to the regeneration of the entire planet and all Life that depends on it.

          </p>
            <p style={{ color: "var(--moss-2)", marginTop: 16 }}>Because the MVF will be an open source, non-proprietary framework, global multiplication requires no central authority to approve or orchestrate it. Any community, in any watershed, anywhere on Earth, can pick it up and begin.

          </p>
          </div>
          <div style={{ maxWidth: 480, margin: "0 auto" }}>
            <img src="assets/ripple.jpg" alt="Concentric ripples spreading across the calm surface of water" style={{ width: "100%", height: 380, objectFit: "cover", borderRadius: 6, border: "1px solid var(--rule)", display: "block" }} />
          </div>
        </div>
      </div>
    </section>

    {/* A NEW AND ANCIENT PARADIGM */}
    <section className="section">
      <div className="container narrow" style={{ textAlign: "center" }}>
        <span className="eyebrow">A new and ancient paradigm</span>
        <p className="pullquote" style={{ margin: "32px auto 0", maxWidth: "28ch" }}>
          Returning humanity to collaborative relationships, common ground, and collective stewardship — based in the Kinship Worldview of all Indigenous cultures across the world.
        </p>
      </div>
    </section>
  </div>;


window.Framework = Framework;