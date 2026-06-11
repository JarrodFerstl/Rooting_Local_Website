// % for Kids page
const Kids = ({ go }) =>
<div className="page">
    {/* HERO */}
    <section className="section" style={{ paddingTop: 64 }}>
      <div className="container">
        <div className="capital-intro">
          <div>
            <span className="eyebrow">A capital structure &amp; a campaign</span>
            <h1 className="mt-24" style={{ fontSize: "clamp(44px, 5.5vw, 80px)", lineHeight: 0.96 }}>
              <em className="display" style={{ color: "var(--clay)" }}>% for Kids</em>
            </h1>
          </div>
          <div>
            <p className="lede">
              The cost of real, regenerative food is higher than what school districts can pay today. % for Kids closes that gap — pledged revenue from local and regional businesses funds the school meals directly, while regenerative brand pledges fund the work that makes the whole system possible.
            </p>
            <div className="callout">
              <h4>Remove the cost barrier first.</h4>
              <p>When a school district has committed funding to buy local regenerative food, every supply-side investment that follows becomes de-risked.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* THE COST-GAP */}
    <section className="section tight" style={{ background: "var(--paper)", borderTop: "1px solid var(--rule)", borderBottom: "1px solid var(--rule)" }}>
      <div className="container">
        <div className="two-col uneven">
          <div>
            <span className="eyebrow">The cost-gap</span>
            <h2 className="mt-24" style={{ lineHeight: 1.02, fontSize: "28px" }}>
              Industrial commodity food is not the same as food grown from healthy soil.
            </h2>
          </div>
          <div>
            <p style={{ color: "var(--moss-2)", fontSize: 17 }}>
              Local, nutrient-dense food in the school system becomes possible when the land is healthy, local supply systems are functioning, and a capital structure exists to close the gap between what regenerative food costs and what school districts can currently pay.
            </p>
            <p style={{ color: "var(--moss-2)", fontSize: 17, marginTop: 16 }}>The local % for Kids Fund is that structure. It is the demand-side foundation the entire regenerative supply system is built upon.

          </p>
          </div>
        </div>
      </div>
    </section>

    {/* TWO ENGINES */}
    <section className="section">
      <div className="container">
        <span className="eyebrow">Two engines, one outcome</span>
        <div className="capital-stack" style={{ marginTop: 32 }}>
          {/* LOCAL */}
          <div className="capital-row">
            <div className="capital-num">01</div>
            <div className="capital-head">
              <span className="tag">Local · Demand-side fund</span>
              <h3>Local % for Kids Fund</h3>
            </div>
            <div className="capital-body">
              <p>Held at an appropriate community foundation, this fund is supported by annual revenue pledges made by local and regional businesses — and deployed as grants to school districts in the watershed region that cover the cost-gap between industrial food and local, regenerative food for school meals.</p>
              <p>It removes the barrier that prevents districts from buying local regenerative food. With a committed institutional buyer in place, every supply-side investment that follows is de-risked, strengthening the case for low-cost lending.</p>
            </div>
          </div>

          {/* GLOBAL */}
          <div className="capital-row">
            <div className="capital-num">02</div>
            <div className="capital-head">
              <span className="tag">Global · Brand campaign</span>
              <h3>Global % for Kids Campaign</h3>
            </div>
            <div className="capital-body">
              <p>Global and national brands already committed to regenerative sourcing are invited to pledge a percentage of certified or verified regenerative product-line revenue to Rooting Local — brands within Savory's Land to Market, Regenerative Organic Certified, Real Organic Project, Regenified, and other third-party verified frameworks.</p>
              <p>In return they get a mission-aligned impact partnership: traceable supply systems connected to documented watershed health and child nutrition outcomes. Pledges fund Rooting Local's operations across all phases — a stable, ongoing revenue structure that compounds as brand participation grows.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* HOW THE LOCAL FUND GETS BUILT */}
    <section className="section" style={{ background: "var(--moss)", color: "var(--paper)" }}>
      <div className="container">
        <span className="eyebrow" style={{ color: "var(--wheat)" }}>How the local fund gets built</span>
        <h2 className="mt-24" style={{ color: "var(--wheat)", fontSize: "clamp(32px, 4vw, 52px)", maxWidth: "18ch" }}>
          Relationship first. Pledge second. Grants flow third.
        </h2>
        <div className="grid-3" style={{ marginTop: 56 }}>
          {[
        { i: "01", t: "Follow the aligned leaders", d: "We begin with prominent, aligned local organizations, then build relationships with local school district leaders and business associations — rotary clubs, chambers of commerce, and similar civic networks." },
        { i: "02", t: "Invite the pledge", d: "We confirm institutional demand and identify the businesses most aligned with the program, then invite them to make a percentage-of-revenue pledge to their local % for Kids Fund." },
        { i: "03", t: "Cover the cost-gap", d: "The fund is set up and administered by the appropriate community foundation, structured specifically to cover the cost-gap between industrial food and local, regenerative school meals." }].
        map((s) =>
        <div key={s.i} style={{ borderTop: "1px solid rgba(244,237,224,0.25)", paddingTop: 20 }}>
              <div style={{ fontFamily: "var(--f-mono)", fontSize: 13, color: "var(--wheat)", letterSpacing: "0.1em" }}>{s.i}</div>
              <h4 style={{ color: "var(--paper)", fontSize: 22, marginTop: 14, marginBottom: 10 }}>{s.t}</h4>
              <p style={{ color: "rgba(244,237,224,0.82)", fontSize: 15 }}>{s.d}</p>
            </div>
        )}
        </div>
      </div>
    </section>

    {/* WHO MAKES IT WORK */}
    <section className="section">
      <div className="container">
        <span className="eyebrow">Who makes it work</span>
        <div className="grid-3" style={{ marginTop: 32 }}>
          {[
        { t: "School Districts & Nutrition Directors", d: "The institutional buyers the fund exists to support. They define the real cost-gap, identify supplier capacity needs, and redirect purchasing toward local regenerative supply." },
        { t: "Community Foundations", d: "The anchor institution that holds the local fund, disburses grants to the district on an agreed schedule, and provides the credibility that makes local business pledges possible." },
        { t: "Local & Regional Businesses", d: "The annual pledge base. Watershed businesses pledge a percentage of revenue to a trusted institution they already know — tied to a visible local outcome." },
        { t: "Regenerative Brands", d: "Brands within verified regenerative frameworks pledge a percentage of product-line revenue, supporting operations with surplus flowing to the three capital structures." },
        { t: "Regenerative Land Stewards", d: "The producers whose food fills school trays — de-risked by committed institutional demand and supported by the revolving loan fund downstream." },
        { t: "The Watershed's Children", d: "The reason the structure exists: nutrient-dense food grown from healthy soil, sourced from the land their own community is regenerating." }].
        map((c) =>
        <div key={c.t} className="card">
              <h4 style={{ fontSize: 20, marginTop: 4, marginBottom: 10 }}>{c.t}</h4>
              <p style={{ fontSize: 14, color: "var(--moss-2)" }}>{c.d}</p>
            </div>
        )}
        </div>

        <div className="callout" style={{ marginTop: 48 }}>
          <span className="eyebrow">Designed to phase itself out</span>
          <p style={{ fontSize: 15, color: "var(--moss-2)", marginTop: 10 }}>In theory, as food hub aggregation volume grows, the per-meal cost-gap shrinks — and the fund can be redirected toward other community health and resilience priorities. The goal is not a permanent subsidy. It is a bridge to a food system that sustains itself.

        </p>
        </div>

        <div style={{ marginTop: 48, display: "flex", gap: 12, flexWrap: "wrap" }}>
          <button className="btn btn-primary" onClick={() => go('capital')}>See the three capital structures →</button>
          <button className="btn btn-ghost" onClick={() => go('tour')}>2026 Tour</button>
        </div>
      </div>
    </section>
  </div>;


window.Kids = Kids;