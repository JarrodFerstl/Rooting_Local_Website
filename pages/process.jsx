// Process page — Community relationship building → Bioregional Financing Facility
const Process = ({ go }) => (
  <div className="page">
    <section className="section" style={{paddingTop: 64}}>
      <div className="container">
        <span className="eyebrow">BFF connection</span>
        <h1 className="mt-24" style={{fontSize: "clamp(44px, 6vw, 84px)", lineHeight: 0.98, maxWidth: "20ch"}}>
          From community <em className="display" style={{color: "var(--clay)"}}>relationships</em> to a Bioregional Financing Facility.
        </h1>
        <p className="lede mt-40" style={{maxWidth: "60ch"}}>
          A Bioregional Financing Facility cannot be launched cold. Rooting Local doesn't build BFFs — it helps structure and connect the preconditions that make them inevitable.
        </p>

        <div style={{marginTop: 64}}>
          <ProcessFlow />
        </div>

        <div className="process-flow">
          {[
            { i: "01", t: "Relationships", d: "We begin where relationships already exist — in Colorado communities where trust has been built and local leaders are already doing the work." },
            { i: "02", t: "Holistic Context", d: "Communities adopt a shared, locally-relevant Holistic Context. This is a commitment the community makes to itself." },
            { i: "03", t: "Capital Structures", d: "Three capital structures are co-created and accessible: Local % for Kids Fund, 0% revolving loan fund, and Regeneration Grants." },
            { i: "04", t: "Ecological Outcomes", d: "Before-and-after ecological testing documents watershed health — the foundation for reinsurance partnerships." },
            { i: "05", t: "BFF", d: "The preconditions are in place. The community formalizes its infrastructure into a sovereign, locally-governed BFF." },
          ].map(s => (
            <div key={s.i} className="flow-step">
              <span className="idx">{s.i}</span>
              <h4>{s.t}</h4>
              <p>{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* BFF PRECONDITIONS */}
    <section className="section tight" style={{background: "var(--paper)", borderTop: "1px solid var(--rule)", borderBottom: "1px solid var(--rule)"}}>
      <div className="container">
        <div className="two-col uneven">
          <div>
            <span className="eyebrow">Making BFFs inevitable</span>
            <h2 className="mt-24" style={{fontSize: 40}}>
              According to the BioFi framework, a BFF cannot be launched cold.
            </h2>
          </div>
          <div>
            <p style={{color: "var(--moss-2)"}}>
              The BioFi Project book is explicit on this point: Bioregional Financing Facilities should be designed and implemented once there is already a strong foundation of organizing and activation in the bioregion. That foundation requires a dedicated Bioregional Organizing Team embedded in local communities and trusted across the bioregion; a process of mapping and analysis that builds shared understanding of the region's assets, risks, and opportunities; and a trust-building phase.
            </p>
            <p style={{color: "var(--moss-2)", marginTop: 16}}>
              The book warns that if financial resources come in before local stakeholders have built trust through practical experiments in coordination and the cultivation of shared identity and purpose, they could undermine the efficacy of the effort, possibly irreversibly. Trying to establish a BFF before that foundation is in place produces an institution without roots — structurally sound on paper, ungovernable and unsuccessful in practice.
            </p>
          </div>
        </div>

        <div style={{marginTop: 48}}>
          <span className="eyebrow">The BioFi book's five phases of bioregional regeneration</span>
          <div className="grid-5-phases" style={{display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 0, marginTop: 24, borderTop: "1px solid var(--rule)"}}>
            {[
              ["01", "Preparation"],
              ["02", "Mapping & Analysis"],
              ["03", "Convening & Activation"],
              ["04", "Co-initiation & Co-creation"],
              ["05", "Co-evolution"],
            ].map(([n, t], idx, arr) => (
              <div key={n} style={{padding: "20px 18px", borderRight: idx < arr.length - 1 ? "1px solid var(--rule)" : "none"}}>
                <span style={{fontFamily: "var(--f-mono)", fontSize: 11, letterSpacing: "0.18em", color: "var(--clay-deep)"}}>{n}</span>
                <h4 style={{fontSize: 19, marginTop: 10, lineHeight: 1.15}}>{t}</h4>
              </div>
            ))}
          </div>
          <p style={{color: "var(--moss-2)", marginTop: 24, maxWidth: "75ch"}}>
            By the time Rooting Local moves to its next watershed, the BFF setup activities described in Phase 4 of the book — establishing governance, identifying board members, aligning existing projects with a regeneration strategy — will already be underway. The BFF is not a hope; it is the inevitable result of the conditions being built.
          </p>
        </div>
      </div>
    </section>
  </div>
);

window.Process = Process;
