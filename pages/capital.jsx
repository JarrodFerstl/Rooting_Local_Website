// Capital Structures page
const Capital = ({ go }) =>
<div className="page">
    <section className="section" style={{ paddingTop: 64 }}>
      <div className="container">
        <div className="capital-intro">
          <div>
            <span className="eyebrow">Three capital structures</span>
            <h1 className="mt-24" style={{ fontSize: "clamp(44px, 5.5vw, 76px)", lineHeight: 0.98 }}>
              Rooting Local does not hold <em className="display" style={{ color: "var(--clay)" }}>or operate</em> capital.
            </h1>
          </div>
          <div>
            <p className="lede">
              We architect the financial and operational structures, convene all mission-critical organizations and entities, and co-facilitate their holistic alignment with a Savory Accredited Professional. Once standing, these capital structures run without us.
            </p>
            <div className="callout">
              <h4>Holistic context first.</h4>
              <p>No capital deploys until the necessary watershed regeneration participants have completed and adopted a locally-relevant holistic context. This is a commitment the community makes to itself.</p>
            </div>
          </div>
        </div>

        <div style={{ marginTop: 80, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}>
          <div>
            <CapitalDiagram />
          </div>
          <div>
            <span className="eyebrow">How the three stack</span>
            <p className="lede mt-24">A school district committed to buying local, regenerative food de-risks supply-side lending. Lending and grants grows the number of acres being stewarded regeneratively. .

          </p>
          </div>
        </div>

        <div className="capital-stack">
          {/* 01 */}
          <div className="capital-row">
            <div className="capital-num">01</div>
            <div className="capital-head">
              <span className="tag">Grant fund · Demand-side</span>
              <h3>Local % for Kids Fund</h3>
            </div>
            <div className="capital-body">
              <p>Held at an appropriate community foundation, this fund is supported by annual revenue pledges made by local and regional businesses and deployed as grants, for school districts in the watershed region, that cover the cost-gap between industrial food and local, regenerative food for school meals.</p>
              <p>This is the critical first step for programmatic success because it removes the cost barrier that prevents school districts from being able to purchase local, regenerative food. With a committed institutional buyer, every supply-side investment that follows becomes de-risked.</p>
            </div>
          </div>

          {/* 02 */}
          <div className="capital-row">
            <div className="capital-num">02</div>
            <div className="capital-head">
              <span className="tag">Lending · Supply-side</span>
              <h3>0% Revolving Loan Fund</h3>
            </div>
            <div className="capital-body">
              <p>Held and governed by a vetted and aligned financial entity with demonstrated watershed-level lending capacity. This revolving loan fund supports regenerative land stewards, food hub infrastructure, forward contract bridging, and delivery logistics.</p>
              <p>The adopted community holistic context is a governing document, informing deployment decisions. As loans are repaid, capital either recirculates in the same watershed or is used for the next watershed — or can be reclaimed by the initial investor.</p>
            </div>
          </div>

          {/* 03 */}
          <div className="capital-row">
            <div className="capital-num">03</div>
            <div className="capital-head">
              <span className="tag">Project · Restoration</span>
              <h3>Regeneration Grants</h3>
            </div>
            <div className="capital-body">
              <p>These grants fund projects specific to local food systems, Biological Fire Mitigation, riparian restoration, and soil health.</p>
              <p>Paired with before-and-after ecological testing, the data produced is the foundation for future captive insurance and reinsurance partnerships.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* BFF CONNECTION */}
    <section className="section" style={{ background: "var(--moss)", color: "var(--paper)" }}>
      <div className="container">
        <div className="two-col uneven">
          <div>
            <span className="eyebrow" style={{ color: "var(--wheat)" }}>The BFF connection</span>
            <h2 className="mt-24" style={{ color: "var(--wheat)", fontSize: "48px" }}>
              This is not preparation for a BFF. This is a BFF waiting to be named.
            </h2>
          </div>
          <div>
            <p style={{ color: "rgba(244,237,224,0.85)", fontSize: 17 }}>By the time Rooting Local moves to the next watershed, the community has a functioning fund held at a trusted community foundation, an accessible 0% revolving loan fund, a cohort of Holistic Management-trained food system and land regeneration stewards with an adopted non-extractive shared holistic context, and documented ecological outcomes linked to capital deployment.

          </p>
            <p style={{ color: "rgba(244,237,224,0.85)", fontSize: 17, marginTop: 18 }}>
              The Bioregional Organizing Team, the governance capacity, the capital track record, and the regeneration strategy already have traction and momentum. Formalizing it all into a Bioregional Financing Facility is the obvious next step.
            </p>
          </div>
        </div>
      </div>
    </section>

    {/* REINSURANCE */}
    <section className="section">
      <div className="container">
        <div className="two-col uneven">
          <div>
            <span className="eyebrow">The reinsurance thesis</span>
            <h2 className="mt-24" style={{ fontSize: 44 }}>
              Not as donors — as financial partners with measurable risk-reduction upside.
            </h2>
          </div>
          <div>
            <p style={{ color: "var(--moss-2)" }}>
              When regional risk rises too high, insurance companies raise premiums or leave the market entirely. Reinsurers don't have that option. They hold aggregate exposure across entire regions and across multiple primary insurers simultaneously. They bear the full weight of the worst-case scenario — and have the most to gain from preventing it.
            </p>
            <p style={{ color: "var(--moss-2)", marginTop: 16 }}>
              Reinsurers also operate on actuarial timelines that project risk over decades, giving them the time horizon necessary to value an investment that pays off over years, not quarters. No other institutional funder is structurally positioned to profit from long-term land regeneration the way a reinsurer is.
            </p>
          </div>
        </div>

        <div className="grid-3" style={{ marginTop: 56 }}>
          {[
        { t: "Wildfire", d: "Lower fire intensity and vulnerability reduce catastrophic claims." },
        { t: "Flood & erosion", d: "Reduced erosion and flood velocity reduce infrastructure losses." },
        { t: "Drought", d: "More reliable water access and local hydrological health." }].
        map((c) =>
        <div key={c.t} className="card">
              <span className="eyebrow">Risk reduction</span>
              <h4 style={{ fontSize: 24, marginTop: 12, marginBottom: 10 }}>{c.t}</h4>
              <p style={{ fontSize: 14, color: "var(--moss-2)" }}>{c.d}</p>
            </div>
        )}
        </div>

        <div className="callout" style={{ marginTop: 48 }}>
          <span className="eyebrow">The thesis is not speculative</span>
          <h4 style={{ marginTop: 10, marginBottom: 12 }}>Through the Wilderness — Pollination &amp; Howden, 2024</h4>
          <p style={{ fontSize: 15, color: "var(--moss-2)" }}>
            A 2024 report by Pollination and Howden — two of the world's leading climate finance and insurance firms — documents exactly this logic in practice. Their report, <em>Through the Wilderness: The Role of Insurance in Unlocking Nature Finance,</em> identifies watershed-scale nature-based solutions as a priority area for reinsurance partnership, citing a TNC and Marsh McLennan wildfire study that found establishing managed green-space buffers could significantly reduce average annual losses from catastrophic wildfire events. The report further identifies parametric insurance instruments tied to ecological outcomes as an emerging and credible mechanism for reinsurers seeking measurable risk-reduction returns.
          </p>
          <p style={{ fontSize: 15, color: "var(--moss-2)", marginTop: 12 }}>
            Rooting Local's Phase 2 data collection strategy — tracking water-holding capacity, claim rate changes, and before-and-after ecological outcomes — is designed specifically to produce the evidence base that makes this type of institutional partnership possible.
          </p>
        </div>
      </div>
    </section>
  </div>;


window.Capital = Capital;