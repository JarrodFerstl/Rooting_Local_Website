// Team Bios page
const Team = ({ go }) => {
  const leadership = [
  {
    i: "AM", name: "Arron Mansika", role: "Program Director", seed: 1, photo: "assets/arron-mansika.png",
    bio: "As an entrepreneur turned executive, Arron Mansika aligns his professional endeavors with his personal values. He has devoted his career to building organizations and communities — often from the ground up. Arron is most \"on purpose\" when leading with a team to grow mission-driven businesses and nonprofits.\n\nArron co-created, led, and scaled the largest conscious business community in the U.S. natural products market, serving 25,000+ companies across eleven cities. He led a leadership institute focused on public and environmental health, founded a collaborative nonprofit to expand the market for regenerative agriculture, and maintains his own firm delivering awareness-based professional development. The community-centered initiatives Arron has produced have engaged 100,000+ participants."
  },
  {
    i: "MM", name: "Mandy Magill", role: "Holistic Alignment & Regenerative Vision", seed: 2, photo: "assets/mandy-magill.png",
    bio: "Mandy is a regenerative systems-designer, public speaker and intuitive networker devoted to reawakening our collective relationship with Mother Earth. As a Trust Steward of the Earth Regeneration Alliance and with a decade of experience working in the Regenerative Migration, she leads the cultivation of bioregional and global networks, regenerative migration narratives and design, and community-driven pathways toward regeneration.\n\nWith a gift for translating vision into grounded momentum, Mandy ensures that Rooting Local’s work stays connected to the heart of Nature, the passions of people, and the inevitability of a more beautiful future.",
    highlights: [
    "Trained in Holistic Management (Savory Institute)",
    "Good Business Colorado Legislative Rock Star Award 2024 — for her work on the local/regenerative food sourcing tax credit bill",
    "Creation of regenerative agriculture education panels (initial installation at the James Ranch in Durango, CO) — available for widespread adoption in 2026"]

  },
  {
    i: "BC", name: "Ben Clark", role: "Content Creation & Storysharing", seed: 3, photo: "assets/ben-clark-v2.png",
    bio: "Ben Clark is a storyteller, speaker, and steward holding space where inner healing and Earth healing become one. His work is devoted to supporting humanity in remembering our relationship with Nature – with regenerative culture as the foundation for life-nourishing systems.\n\nHis background spans wetland restoration, sustainability consulting, and community stewardship, grounding his voice in both lived experience and systems-level understanding. Over the past four years, Ben has shared his journey online, growing an Instagram audience of 338,000+ people and reaching over 45 million worldwide through content rooted in truth, depth, and reconnection.\n\nAs Storysharing Steward for Rooting Local, Ben documents the Growing Together tour in real time—bridging the people doing the work with the audience ready to support it, and turning visibility into tangible momentum for regeneration.",
    highlights: [
    "343,000+ Instagram followers built over the past four years",
    "45 million+ people reached worldwide through content rooted in truth, depth, and reconnection"]

  },
  {
    i: "JF", name: "Jarrod Ferstl", role: "Bioregional Finance & Regenerative Strategy", seed: 4, photo: "assets/jarrod-ferstl.png",
    bio: "Jarrod Ferstl is a regenerative capital systems architect devoted to redirecting the flow of resources toward life-sustaining outcomes for people, planet, and all living systems. His work centers on building bioregional finance models and purpose-driven trust structures that hold equity in regenerative enterprises and steward land, water, and community infrastructure with long-term integrity—treating ecological and community health as symptoms of the same cause.\n\nJarrod integrates the financial and relational scaffolding that allows right-sized capital to meet right-aligned initiatives at the right moment, ensuring resources flow toward what is truly ready to grow rather than what is merely urgent. Through Rooting Local, this work takes shape at the bioregional level—designing capital pathways that restores economic sovereignty and ecological health from the ground up.",
    highlights: [
    "2024 — Good Business Colorado Leveled Up Action Award",
    "2023 — BizWest Northern Colorado 40 Under Forty Honoree",
    "2023 — Boulder County Leadership Fellow Graduate",
    "2022–2024 — Boulder Young Professionals Board Member"]

  }];


  const advisors = [
  {
    i: "JD", name: "John Dawes", role: "ED, The Commons · Technology, Operations & Fiscal Stewardship", seed: 5, photo: "assets/john-dawes.png",
    bio: "John leads project strategy at The Commons, overseeing system design, product development, and digital tools built for environmental impact. He transformed The Commons from a small fiscally sponsored GIS program into a stand-alone nonprofit delivering leveraged digital products and services to organizations working to improve water quality nationwide.\n\nCentral to that mission is the FieldDoc Platform — which John helped conceive, design, and scale — supporting environmental practitioners in mapping, managing, and documenting restoration activities across the country. FieldDoc now serves a growing network of foundations, state agencies, and local governments, including the National Fish and Wildlife Foundation, the Chesapeake Bay Program, and the Maryland Department of Natural Resources.\n\nJohn holds a B.A. in Environmental Policy from Juniata College and an M.S. in GIS from Johns Hopkins University. A self-taught front-end developer, he brings a rare combination of technical fluency and design sensibility to his work — and outside the office, helps manage his family's grass-fed Angus beef operation in Pennsylvania."
  },
  {
    i: "LG", name: "Lucy Garrity", role: "Founder, Lucid Narratives · Storysharing & Documentation Partner", seed: 9, photo: "assets/lucy-garrity.png",
    bio: "Lucy has been inspired by the wonder of nature and the goodness of humans from the start. Growing up in Colorado — hiking mountains and taking in the landscape — instilled in her a deep sense of beauty, freedom, and personal integrity that has shaped everything since.\n\nHer career began in business and economic development, where she contributed to major projects across the Denver Metro area, including the Lowry Economic Recovery Project, the Rocky Mountain Arsenal National Wildlife Refuge transition, and the Scientific and Cultural Facilities District market research study. She then pivoted to story-sharing through Denver's Channel 6/RMPBS, and after earning advanced degrees in organizational behavior and experiential learning, expanded her documentary work into online learning. In 2019–2020, she led the team that produced Regenerative Agriculture 101 for Soil Health Academy.\n\nSince discovering regenerative agriculture, Lucy has dedicated herself to supporting organizations and visionaries who share the understanding that life thrives systemically — that everything is interconnected, and every action carries multiple implications. Connecting those dots for broad audiences is her consulting and storytelling gift, and it's what she brings to Rooting Local."
  },
  {
    i: "MJ", name: "Myra L. Jackson", role: "Savory & The Commons Board Member · Rights of Nature & Ecological Civics", seed: 7, photo: "assets/myra-jackson.png",
    bio: "Myra L. Jackson is a Renaissance woman whose life's work bridges science, policy, Earth stewardship, and spiritual inquiry. After an early career as an Electrical Engineer and Project Manager at San Diego Gas & Electric, she retired at 38 to follow a deeper calling toward systems thinking and planetary service — moving into Holistic Organizational Development as a Master Trainer and leadership coach, including work at the Howard Hughes Medical Institute.\n\nIn the international policy sphere, Myra served on the UN Open Working Group on Sustainable Development Goals and currently serves as UNFCCC Head of Delegation for Earth Law Center. As Founder and Global Lead of the Global Freshwaters Summit, she focuses on non-anthropocentric approaches to restoring Earth's freshwaters and advancing Earth Jurisprudence. She carries the title of Diplomat of the Biosphere, awarded by the Stockholm Resilience Centre, and speaks internationally on restoring human bonds with Nature. She also mentors future leaders as a Visiting Instructor and Mindfulness Innovator in Residence at Colorado College, co-leading field study programs to UN climate conferences and fostering explorations in whole-Earth consciousness and ecological civics."
  },
  {
    i: "HM", name: "Holly McCann", role: "Co-Founder, Blueridge Foodshed Commons · Regenerative Systems & Governance Innovation", seed: 10, photo: "assets/holly-mccann.png",
    bio: "Holly leads the regenerative systems design, legal & governance innovation, and ecosystem development work for Blue Ridge Foodshed Commons — helping to weave independent food businesses into an interconnected, mutually thriving living system. A former Silicon Valley corporate attorney and award-winning entrepreneur, she brings a unique depth and breadth of legal expertise, entrepreneurial success, and whole-systems leadership cultivated across three distinct careers spanning more than 30 years. Holly is the creator of the Roundtable Operating System and has spent the past decade guiding leaders worldwide in the transition from extractive business practices to conscious stewardship. She now applies her expertise in regenerative organizational design and systems thinking to catalyze thriving food economies."
  },
  {
    i: "AC", name: "Andrew McCue", role: "Circular Fractional Network Economy Advisor · Circularity, Landscape & Food Systems Finance", seed: 6, photo: "assets/andrew-mccue.png",
    bio: "Andrew has been working in sustainable agrifood systems since 2014, when he began working on a diversified farm in the US. Since then, his work has spanned agtech, vertical farming, circular economy, nature positive supply chains, and nature finance. Most recently, Andrew held consulting, growth, and business development roles at Metabolic, a global leader in deploying systems thinking to build an economy that works within planetary boundaries.\n\nToday, Andrew works as an independent consultant providing market and business development advice in projects on Landscape Finance, Circular Economy, and Regenerative Food Systems. He has over 10 years' experience translating complex systems and nature-related challenges into actionable business cases, funding strategies, partner coalitions, and program designs. Increasingly focused on nature finance, landscape restoration, and the enabling conditions to build a future that supports all kinds of life.\n\nOriginally from New England, Andrew has been living and working in Amsterdam, the Netherlands since 2018."
  },
  {
    i: "RP", name: "Roman Pérez", role: "The Commons Board Member · Watershed Scientist & Land Steward", seed: 8, photo: "assets/roman-perez.png",
    bio: "Roman Pérez is a watershed scientist, digital strategist, and farmer based in Central New Jersey. His approach to environmental regeneration is deeply informed by his Taíno (Puerto Rican and Dominican) ancestry and lived experience as a queer environmental scientist — a lens through which he has worked hand in hand with communities in the Mid-Atlantic, Spain, Puerto Rico, and South America.\n\nRoman's community-based work spans land protection, agricultural restoration, urban green stormwater infrastructure, and brownfield restoration, with a major focus on democratizing data and making complex science accessible for community-level environmental planning. He has extensive experience working within Environmental Justice communities disproportionately affected by generational disinvestment and polluted landscapes.\n\nAn independent environmental consultant, seed keeper, and farmer, Roman serves on the boards of The Commons and the Norris Square Neighborhood Project in Philadelphia. Prior to consulting, he served as Environmental Data Science Department Director at The Academy of Natural Sciences of Drexel University. He holds a B.S. in Environmental and Forest Biology and a Master of Landscape Architecture from SUNY College of Environmental Science and Forestry."
  },
  {
    i: "AS", name: "Alexander “Brave Journey” Sterling", role: "ED, Turtle Island Community Capital · Native CDFIs & Speaker", seed: 11, photo: "assets/alexander-sterling.png",
    bio: "Alexander “Brave Journey” Sterling is Co-Founder and CEO of Turtle Island Community Capital, where he is leading the establishment of a Native-led Community Development Financial Institution (CDFI) expanding access to capital for Indigenous communities, small businesses, and clean energy projects. He brings deep experience in energy project development, financial structuring, and tribal engagement, including oversight of more than $45 million in utility-scale solar projects and leadership on a $135 million Solar For All initiative serving 14 Native communities.\n\nAlexander is a nationally recognized speaker on Native-led energy and regenerative finance and has built extensive partnerships across philanthropy, impact investing, and Native CDFIs to advance Indigenous economic self-determination."
  },
  {
    i: "KS", name: "Karel Stroebel", role: "Founder, Climate Risk Management · Captive Insurance Innovation", seed: 12, photo: "assets/karel-stroebel.png",
    bio: "Born in South Africa and having spent most of his adult life in the United Kingdom, Karel brings a unique blend of international experience and strategic thinking to agriculture. With a background in economics and investment banking, he was introduced to farming by his Canadian better half — transforming what was once a “city boy” perspective into a passion for agricultural innovation.\n\nApproaching farming differently from traditional models, Karel focuses on developing practical solutions that strengthen and protect farming operations. This thinking led to the introduction of Captive Insurance solutions for agriculture, designed to help farmers better manage risk and build long-term resilience."
  }];


  return (
    <div className="page">
      <section className="section" style={{ paddingTop: 64 }}>
        <div className="container">
          <span className="eyebrow">Who we are</span>
          <h1 className="mt-24" style={{ fontSize: "clamp(44px, 6vw, 88px)", lineHeight: 1.02, maxWidth: "18ch" }}>
            A team <em className="display" style={{ color: "var(--clay)" }}>in relationship</em> with the land and with each other.
          </h1>
          <p className="lede" style={{ maxWidth: "60ch", marginTop: 48 }}>
            Rooting Local is committed to learning and listening. We understand this is an ever-evolving process, continually informed and improved upon by each community we meet.
          </p>

          <div style={{ marginTop: 72 }}>
            <span className="eyebrow">Leadership team</span>
            <div className="team-grid">
              {leadership.map((m) =>
              <div key={m.name} className="bio" style={{ gridTemplateColumns: "100px 1fr", alignItems: "start" }}>
                  <div className="bio-avatar" style={{ width: 100, height: 100, overflow: "hidden" }}>
                    {m.photo ?
                  <img src={m.photo} alt={m.name} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", borderRadius: "inherit" }} /> :

                  <>
                        <AvatarRings seed={m.seed} />
                        <span style={{ fontSize: 32 }}>{m.i}</span>
                      </>
                  }
                  </div>
                  <div>
                    <h4>{m.name}</h4>
                    <div className="role">{m.role}</div>
                    {m.bio.split("\n\n").map((para, k) =>
                  <p key={k} style={k > 0 ? { marginTop: 12 } : undefined}>{para}</p>
                  )}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div style={{ marginTop: 96 }}>
            <span className="eyebrow">Circle of advisors · More to come</span>
            <div className="team-grid">
              {advisors.map((m) =>
              <div key={m.name} className="bio" style={{ gridTemplateColumns: "100px 1fr", alignItems: "start" }}>
                  <div className="bio-avatar" style={{ background: "var(--sage-2)", width: 100, height: 100, overflow: "hidden" }}>
                    {m.photo ?
                  <img src={m.photo} alt={m.name} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", borderRadius: "inherit" }} /> :

                  <>
                        <AvatarRings seed={m.seed} />
                        <span style={{ fontSize: 32 }}>{m.i}</span>
                      </>
                  }
                  </div>
                  <div>
                    <h4>{m.name}</h4>
                    <div className="role">{m.role}</div>
                    {m.bio.split("\n\n").map((para, k) =>
                  <p key={k} style={k > 0 ? { marginTop: 12 } : undefined}>{para}</p>
                  )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FISCAL SPONSOR */}
      <section className="section" style={{ background: "var(--paper)", borderTop: "1px solid var(--rule)" }}>
        <div className="container">
          <span className="eyebrow">Fiscal sponsor</span>
          <h2 className="mt-24" style={{ fontSize: "clamp(36px, 4.5vw, 56px)", maxWidth: "24ch" }}>
            Rooting Local is fiscally sponsored by the <span className="display" style={{ color: "var(--clay)" }}>Savory Institute</span>.
          </h2>

          <div className="two-col" style={{ marginTop: 48 }}>
            <div>
              <span className="eyebrow">What the 9% fee covers</span>
              <p style={{ color: "var(--moss-2)", marginTop: 16 }}>
                The fiscal sponsorship fee is 9% of gross program revenue. It covers the administrative and institutional infrastructure that allows Rooting Local to operate as a program under a proven, established nonprofit — without having to build those systems from scratch.
              </p>
              <ul style={{ marginTop: 20, listStyle: "none", paddingLeft: 0, borderTop: "1px solid var(--rule)" }}>
                {[
                ["Financial", "Accounting, audit, bookkeeping, and 501(c)(3) fund administration."],
                ["Legal", "Contracts, grant agreements, and regulatory compliance."],
                ["Compliance", "Nonprofit reporting, IRS filings, and donor-advised-fund readiness."],
                ["Insurance", "General liability and organizational coverage extended to Rooting Local."],
                ["Board costs", "Governance oversight by Savory Institute's board and leadership."]].
                map(([k, v]) =>
                <li key={k} style={{ padding: "14px 0", borderBottom: "1px solid var(--rule)", display: "grid", gridTemplateColumns: "140px 1fr", gap: 20 }}>
                    <span style={{ fontFamily: "var(--f-mono)", fontSize: 11, letterSpacing: "0.15em", color: "var(--clay-deep)", textTransform: "uppercase", paddingTop: 2 }}>{k}</span>
                    <span style={{ fontSize: 14.5, color: "var(--moss)" }}>{v}</span>
                  </li>
                )}
              </ul>
            </div>
            <div>
              <span className="eyebrow">What Savory Institute brings strategically</span>
              <p style={{ color: "var(--moss-2)", marginTop: 16 }}>
                Beyond administrative stewardship, Savory Institute contributes three capacities the model requires — making it a core strategic partner, not just a host.
              </p>
              <ul style={{ marginTop: 20, listStyle: "none", paddingLeft: 0, borderTop: "1px solid var(--rule)" }}>
                <li style={{ padding: "14px 0", borderBottom: "1px solid var(--rule)" }}>
                  <strong style={{ color: "var(--moss)" }}>Holistic context &amp; decision-making frameworks</strong>
                  <p style={{ fontSize: 14, color: "var(--moss-2)", marginTop: 6 }}>For communities to ensure consistent alignment and streamlined capital flows.</p>
                </li>
                <li style={{ padding: "14px 0", borderBottom: "1px solid var(--rule)" }}>
                  <strong style={{ color: "var(--moss)" }}>Accredited Holistic Management practitioners</strong>
                  <p style={{ fontSize: 14, color: "var(--moss-2)", marginTop: 6 }}>Able to work with land stewards across many watersheds.</p>
                </li>
                <li style={{ padding: "14px 0", borderBottom: "1px solid var(--rule)" }}>
                  <strong style={{ color: "var(--moss)" }}>Ecological Outcome Verification (EOV) protocol</strong>
                  <p style={{ fontSize: 14, color: "var(--moss-2)", marginTop: 6 }}>Providing a regenerative verification backbone.</p>
                </li>
              </ul>
              <div className="callout" style={{ marginTop: 24 }}>
                <p style={{ fontFamily: "var(--f-display)", fontSize: 22, fontStyle: "italic", color: "var(--moss)", lineHeight: 1.35 }}>
                  47 Savory Hubs · 30 countries · 6 continents · 100M+ acres of land transformed.
                </p>
                <p style={{ fontSize: 13, color: "var(--moss-2)", marginTop: 10 }}>This sponsorship is solidly rooted in fertile ground.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="section">
        <div className="container narrow" style={{ textAlign: "center" }}>
          <span className="eyebrow">Partnership inquiries</span>
          <p className="pullquote" style={{ margin: "24px auto 0", maxWidth: "28ch", textAlign: "center" }}>
            Partnership, collaboration, and community stewardship — that is how watersheds regenerate.
          </p>
          <div style={{ marginTop: 40, display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap", fontFamily: "var(--f-mono)", fontSize: 13, letterSpacing: "0.05em", color: "var(--moss)" }}>
            <a href="mailto:jarrod@earthregenerationalliance.com" style={{ padding: "12px 20px", border: "1px solid var(--rule)", borderRadius: 999 }}>jarrod@earthregenerationalliance.com</a>
            <a href="mailto:mandy@earthregenerationalliance.com" style={{ padding: "12px 20px", border: "1px solid var(--rule)", borderRadius: 999 }}>mandy@earthregenerationalliance.com</a>
          </div>
        </div>
      </section>
    </div>);

};

window.Team = Team;