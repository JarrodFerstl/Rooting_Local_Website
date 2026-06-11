// Phased Process page — The three-phase model
const Phased = ({ go }) => (
  <div className="page">
    <section className="section" style={{paddingTop: 64}}>
      <div className="container">
        <span className="eyebrow">The three-phase model</span>
        <h1 className="mt-24" style={{fontSize: "clamp(44px, 6vw, 84px)", lineHeight: 0.98, maxWidth: "20ch"}}>
          Each phase builds the <em className="display" style={{color: "var(--clay)"}}>evidence and trust</em> that makes the next phase more efficient.
        </h1>
        <p className="lede mt-40" style={{maxWidth: "60ch"}}>
          Rooting Local unfolds across three phases — each deliberately sequenced. Phase 1 listens. Phase 2 proves. Phase 3 replicates. The architecture is designed so each phase compounds on the one before it.
        </p>

        <div className="phases" style={{marginTop: 64}}>
          <div className="phase-card highlight">
            <span className="eyebrow">Phase 1 · 6 months</span>
            <h3 className="mt-24" style={{fontSize: 30, color: "var(--wheat)"}}>Growing Together Tour</h3>
            <p style={{marginTop: 14}}>A Colorado watershed tour. Assess readiness, challenge assumptions, and deepen the relationships that make the next phases possible.</p>
            <p style={{fontFamily: "var(--f-mono)", fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--wheat)", marginTop: 24}}>Target: June — November 2026</p>
            <button className="btn btn-ghost" style={{marginTop: 20, borderColor: "var(--wheat)", color: "var(--wheat)"}} onClick={() => go('tour')}>View the tour →</button>
          </div>

          <div className="phase-card">
            <span className="eyebrow">Phase 2 · 2–3 years</span>
            <h3 className="mt-24" style={{fontSize: 30}}>First Watershed Activation</h3>
            <p style={{marginTop: 14, color: "var(--moss-2)"}}>Apply the learnings and activate the infrastructure. Demonstrate that watershed regeneration is fundable, measurable, and replicable. Every capital structure activated becomes the evidence base for Phase 3.</p>
            <p style={{fontFamily: "var(--f-mono)", fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--clay-deep)", marginTop: 24}}>Post-Phase 1 · 2–3 years</p>
          </div>

          <div className="phase-card">
            <span className="eyebrow">Phase 3 · Ongoing</span>
            <h3 className="mt-24" style={{fontSize: 30}}>MVF & Replication</h3>
            <p style={{marginTop: 14, color: "var(--moss-2)"}}>Distill the learnings into a Minimum Viable Framework — the leanest, most transferable version of the Rooting Local activation playbook. The infrastructure compounds. Each new watershed requires less time and less capital than the one before.</p>
            <p style={{fontFamily: "var(--f-mono)", fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--clay-deep)", marginTop: 24}}>Open source · Non-proprietary</p>
          </div>
        </div>
      </div>
    </section>

    {/* WHY THE SEQUENCING MATTERS */}
    <section className="section tight" style={{background: "var(--paper)", borderTop: "1px solid var(--rule)", borderBottom: "1px solid var(--rule)"}}>
      <div className="container">
        <div className="two-col uneven">
          <div>
            <span className="eyebrow">Why the sequencing matters</span>
            <h2 className="mt-24" style={{fontSize: 40}}>
              Each phase produces what the next one needs.
            </h2>
          </div>
          <div>
            <p style={{color: "var(--moss-2)"}}>
              Phase 1 will produce the grounded understanding of a specific watershed — its readiness, its relationships, its risks — that Phase 2 requires to activate capital responsibly. Phase 2 will produce the ecological and economic evidence that Phase 3 requires to replicate the model elsewhere.
            </p>
            <p style={{color: "var(--moss-2)", marginTop: 16}}>
              The goal is not to build an organization that every watershed and community depends on — quite the opposite. The goal is to build a framework replicable and intuitive enough that each new watershed not only requires less time and less capital than the one before it, but can take root and grow simultaneously in watersheds across the world, because it is open-source and non-proprietary. The infrastructure compounds. The Rooting Local footprint stays lean, and watersheds keep getting healthier.
            </p>
          </div>
        </div>
      </div>
    </section>

    {/* PARTNER ECOSYSTEM */}
    <section className="section" style={{background: "var(--paper)", borderTop: "1px solid var(--rule)"}}>
      <div className="container">
        <span className="eyebrow">Partner ecosystem</span>
        <h2 className="mt-24" style={{fontSize: 44, maxWidth: "26ch"}}>
          Rooting Local convenes the table. Four categories of partners sit at it.
        </h2>

        <div className="partner-group">
          <h3>Community Partners</h3>
          <p className="partner-lede">Trust, relationships, and local governance — the network through which the capital architecture becomes credible, functional, and locally stewarded.</p>
          <div className="partner-list">
            <div className="partner"><h5>School Districts & Nutrition Directors</h5><p>The institutional buyers whose purchasing decisions the % for Kids Fund exists to support.</p></div>
            <div className="partner"><h5>Indigenous Communities</h5><p>Essential voices in each bioregion, whose historic relationship to the land precedes every other institution.</p></div>
            <div className="partner"><h5>Community Foundations</h5><p>The anchor institution for the local % for Kids Fund — providing credibility that makes local pledges possible.</p></div>
            <div className="partner"><h5>Local & Regional Businesses</h5><p>Pledge a percentage of revenue, tied to a visible local outcome.</p></div>
            <div className="partner"><h5>Local Government & Public Departments</h5><p>Force multipliers clearing permit pathways and aligning grant programs.</p></div>
          </div>
        </div>

        <div className="partner-group">
          <h3>Capital Partners</h3>
          <p className="partner-lede">Grants, loans, and risk-reduction finance — philanthropic, concessional, market-rate, and actuarial capital, each filling a distinct role.</p>
          <div className="partner-list">
            <div className="partner"><h5>Financial Lending Partner</h5><p>Holds and deploys the 0% loan fund within the community's holistic context.</p></div>
            <div className="partner"><h5>Family Offices, Foundations & DAFs</h5><p>Patient, values-aligned capital motivated by ecological outcomes and long-term systems change.</p></div>
            <div className="partner"><h5>Nationally & Globally Aligned Brands</h5><p>Operating within verified regenerative certification programs — the % for Kids campaign's primary pledge focus.</p></div>
            <div className="partner"><h5>Reinsurance Companies</h5><p>Financial partners with measurable risk-reduction upside on actuarial timelines.</p></div>
          </div>
        </div>

        <div className="partner-group">
          <h3>Technology Partners</h3>
          <p className="partner-lede">A curated stack of purpose-built tools — each selected because it solves a specific operational, verification, or land stewardship need.</p>
          <div className="partner-list">
            <div className="partner"><h5>Ryzosphere</h5><p>Connects food hubs, institutions, and land stewards into a single purchasing infrastructure.</p></div>
            <div className="partner"><h5>Path to Plate</h5><p>Enables forward contracting, giving land stewards the market certainty required for production investments.</p></div>
            <div className="partner"><h5>FieldDoc</h5><p>Supports regenerative land stewardship planning, translating management decisions into documented outcomes.</p></div>
            <div className="partner"><h5>Verification & Certification</h5><p>EOV, Regenerative Organic Certified, Regenified, Real Organic Project, and others.</p></div>
          </div>
        </div>

        <div className="partner-group">
          <h3>Regenerative Steward Partners</h3>
          <p className="partner-lede">Land, food systems, and local ecology — the operational core of watershed regeneration.</p>
          <div className="partner-list">
            <div className="partner"><h5>Land Stewards, Farmers & Ranchers</h5><p>The supply-side foundation and frontline agents of watershed regeneration.</p></div>
            <div className="partner"><h5>Food Hub Stewards</h5><p>The aggregation and distribution infrastructure that makes local supply viable at institutional scale.</p></div>
            <div className="partner"><h5>Other Critical Regenerative Businesses</h5><p>Connective tissue turning raw harvests into products and services rooted in the watershed.</p></div>
            <div className="partner"><h5>Watershed & Conservation Organizations</h5><p>Co-designers of restoration plans on public lands and riparian zones.</p></div>
            <div className="partner"><h5>Savory Accredited Professionals</h5><p>Facilitate the Holistic Management training — the sequencing gate for all capital deployment.</p></div>
          </div>
        </div>
      </div>
    </section>

    {/* NEXT */}
    <section className="section">
      <div className="container narrow" style={{textAlign: "center"}}>
        <span className="eyebrow">Up next</span>
        <h2 className="mt-24" style={{fontSize: 44, maxWidth: "22ch", margin: "24px auto 0"}}>
          See how this process creates the conditions for communities to create a Bioregional Financing Facility.
        </h2>
        <div style={{marginTop: 40, display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap"}}>
          <button className="btn btn-primary" onClick={() => go('process')}>Bioregional Financing Facility →</button>
          <button className="btn btn-ghost" onClick={() => go('tour')}>2026 Tour</button>
        </div>
      </div>
    </section>
  </div>
);

window.Phased = Phased;
