// Verified & transparently sourced AI Safety Philanthropic Funding Data (2025–2026)
// Sources:
// - SFF 2025 ($34.33M, 88 grants) & 2026 ($63.14M, 115 grants) S-Process tables (exact parsed)
// - LTFF / EA Funds 2025 ($1.16M) & 2026 ($0.69M, 33 grants total; wound down Aug 2026) (exact parsed)
// - Coefficient Giving (ex-Open Philanthropy) published 2025 commitment ($351M; scaling further in 2026)
// - Manifund reported 2025–2026 regranting & micro-grant totals (~$15.1M across ~300+ grants)
// - MATS Nov 2026 alumni report (n=494), mentor census (n=199), and MATS 8.0 random sample (n=25)

window.FUNDING_DATA = {
  // VIEW 1: External AI Safety Philanthropy by Dollars (2025–2026 mapped, ~$465M)
  // Note: Uses Coefficient Giving's confirmed 2025 $351M baseline alongside exact 2025–2026 SFF ($97.5M),
  // Manifund (~$15.1M), and LTFF ($1.84M) so proportions are grounded in published figures.
  dollars: {
    id: 'dollars',
    title: 'Where AI Safety Philanthropy Flows (By Dollars)',
    subtitle: '~$465M mapped across major public philanthropic channels (2025–2026). Hover any node or ribbon to trace the path.',
    unit: '$M',
    formatValue: (v) => v >= 1 ? `$${v.toFixed(1)}M` : `$${Math.round(v * 1000)}k`,
    columns: ['1. Mega-Donors', '2. Grantmakers', '3. Check Size & Type', '4. Where It Lands'],
    nodes: [
      // Col 0: Donors
      { id: 'moskovitz', col: 0, label: 'Dustin Moskovitz & Cari Tuna', sub: 'Facebook co-founder · ~$380M+', group: 'donor',
        detail: 'Primary backers of Coefficient Giving (~$351M in 2025 alone) plus $29.0M into SFF 2026.' },
      { id: 'tallinn', col: 0, label: 'Jaan Tallinn', sub: 'Skype co-founder · ~$68.5M', group: 'donor',
        detail: 'Primary backer of SFF ($34.1M in 2026 + ~$34.3M in 2025) and early alignment ecosystem.' },
      { id: 'other_donors', col: 0, label: 'Other / Retail Donors', sub: 'Crypto, tech & EA · ~$17M', group: 'donor',
        detail: 'Broad base of smaller donors and regrantor pools funding Manifund (~$15.1M) and LTFF ($1.84M).' },

      // Col 1: Funders
      { id: 'cg', col: 1, label: 'Coefficient Giving', sub: 'ex-Open Phil · $351M (2025)', group: 'funder',
        detail: 'Committed ~$351M in 2025 (tracking higher in 2026). Anchors giant multi-year institutional grants and RFPs.' },
      { id: 'sff', col: 1, label: 'SFF (2025–2026)', sub: '203 grants · $97.5M exact', group: 'funder',
        detail: '$34.3M in 2025 + $63.1M in 2026. Median grant $298k ($329k in 2026). 90.8% in $250k+ checks.' },
      { id: 'manifund', col: 1, label: 'Manifund', sub: '~300+ grants · ~$15.1M', group: 'funder',
        detail: 'Fast, decentralised regranting ($10k–$30k typical). Decisions in days; main surviving "shotgun" channel.' },
      { id: 'ltff', col: 1, label: 'LTFF (EA Funds)', sub: '33 grants · $1.84M (closed)', group: 'funder',
        detail: 'Fell from 137 grants ($5.4M) in 2024 to 13 grants ($688k) in 2026 before winding down in Aug 2026.' },

      // Col 2: Check Size / Vehicle
      { id: 'giant', col: 2, label: 'Mega / Follow-on ($1M+)', sub: 'Series B/C-style scaling · ~$298M', group: 'vehicle',
        detail: 'Multi-million follow-on checks into proven orgs (e.g. Redwood $36.6M, FAR.AI $28.6M, Lightcone $3.7M, METR $2.2M).' },
      { id: 'mid', col: 2, label: 'Mid-Size Orgs ($250k–$1M)', sub: 'Series A-style orgs · ~$95M', group: 'vehicle',
        detail: 'Established and newer orgs across technical safety, evals, and policy (SFF median first-time check is $305k).' },
      { id: 'pipelines', col: 2, label: 'Talent Pipelines (MATS etc.)', sub: 'Fellowships & training · ~$48M', group: 'vehicle',
        detail: 'Selective training & mentorship programmes (MATS, BlueDot, SPAR, fellowships) filtering and upskilling talent.' },
      { id: 'shotgun', col: 2, label: 'Small "Shotgun" (<$250k)', sub: 'Pre-seed & micro-grants · ~$24.4M', group: 'shotgun',
        detail: 'Fast, lower-barrier bets on individuals and early ideas (~5% of total dollars). Mostly Manifund + SFF <$250k + LTFF.' },

      // Col 3: Destinations
      { id: 'ind_orgs', col: 3, label: 'Independent Safety Orgs', sub: 'Redwood, METR, Apollo, FAR · ~$245M', group: 'dest',
        detail: 'Dedicated non-profit research and evaluation labs working outside frontier AI companies.' },
      { id: 'gov_policy', col: 3, label: 'Governance, Policy & Bio', sub: 'IAPS, standards, advocacy · ~$148M', group: 'dest',
        detail: 'AI policy think tanks, international standards, biosecurity, and field infrastructure.' },
      { id: 'lab_pipeline', col: 3, label: 'Frontier Lab Pipeline', sub: 'Anthropic, OpenAI, GDM · ~$32M', group: 'dest_lab',
        detail: 'Philanthropy-funded talent funnels (like MATS Empirical) whose alumni flow heavily into frontier lab safety teams.' },
      { id: 'ind_research', col: 3, label: 'Independent & Early Bets', sub: 'Solo researchers, new orgs · ~$40.4M', group: 'shotgun',
        detail: 'Unconventional, early-stage, or solo researchers—the high-variance seed layer of the ecosystem.' }
    ],
    links: [
      // Donors -> Funders
      { source: 'moskovitz', target: 'cg', value: 351.0, note: 'Coefficient Giving 2025 AI safety portfolio (~$351M)' },
      { source: 'moskovitz', target: 'sff', value: 29.0, note: 'Dustin Moskovitz contribution to SFF 2026 ($29.0M)' },
      { source: 'tallinn', target: 'sff', value: 68.5, note: 'Jaan Tallinn SFF 2025 ($34.3M) + 2026 ($34.1M)' },
      { source: 'other_donors', target: 'manifund', value: 15.1, note: 'Manifund regrantor & donor pools (2025–2026)' },
      { source: 'other_donors', target: 'ltff', value: 1.84, note: 'EA Funds LTFF 2025–2026 ($1.84M before closure)' },

      // Funders -> Check Size / Vehicle
      { source: 'cg', target: 'giant', value: 255.0, note: 'Multi-million institutional & follow-on grants (est. share)' },
      { source: 'cg', target: 'mid', value: 50.0, note: 'Mid-sized orgs & RFP research grants ($250k–$1M)' },
      { source: 'cg', target: 'pipelines', value: 40.0, note: 'MATS, fellowships, compute & field-building pipelines' },
      { source: 'cg', target: 'shotgun', value: 6.0, note: 'Smaller early-stage & RFP micro-grants (<$250k)' },

      { source: 'sff', target: 'giant', value: 42.6, note: 'SFF $1M+ grants (43.7% of SFF dollars — exact)' },
      { source: 'sff', target: 'mid', value: 45.8, note: 'SFF $250k–$1M grants (47.1% of SFF dollars — exact)' },
      { source: 'sff', target: 'pipelines', value: 6.5, note: 'SFF grants to training & field-building pipelines' },
      { source: 'sff', target: 'shotgun', value: 2.6, note: 'SFF <$250k grants (<$50k is only 0.6% / $566k)' },

      { source: 'manifund', target: 'shotgun', value: 14.0, note: 'Fast regrants & micro-grants ($10k–$50k typical)' },
      { source: 'manifund', target: 'pipelines', value: 1.1, note: 'Small community & fellowship support' },

      { source: 'ltff', target: 'shotgun', value: 1.84, note: 'All 33 LTFF grants were under $160k (median $38.8k)' },

      // Vehicle -> Destinations
      { source: 'giant', target: 'ind_orgs', value: 195.0, note: 'Core multi-year funding for Redwood, FAR.AI, METR, Apollo, etc.' },
      { source: 'giant', target: 'gov_policy', value: 102.6, note: 'Major policy, governance, biosecurity & infra orgs' },

      { source: 'mid', target: 'ind_orgs', value: 50.0, note: 'Mid-size technical safety & evals teams' },
      { source: 'mid', target: 'gov_policy', value: 45.8, note: 'Policy labs, standards bodies & newer advocacy orgs' },

      { source: 'pipelines', target: 'lab_pipeline', value: 32.0, note: 'Empirical track & fellowships feeding Anthropic, OpenAI, GDM' },
      { source: 'pipelines', target: 'ind_research', value: 15.6, note: 'Non-profit, academic & founder alumni (e.g. MATS non-empirical)' },

      { source: 'shotgun', target: 'ind_research', value: 24.44, note: 'Independent researchers, solo experiments & early-stage seeds' }
    ]
  },

  // VIEW 2: By Grant Count (# of distinct bets, 2025–2026) — tests the VC follow-on intuition!
  counts: {
    id: 'counts',
    title: 'Now Flip It: Where AI Safety Bets Go (By Grant Count)',
    subtitle: 'One $30M follow-on check equals 1,000 × $30k micro-grants. Counting individual bets (~770 mapped) changes the picture dramatically.',
    unit: 'grants',
    formatValue: (v) => `${Math.round(v)} grants`,
    columns: ['1. Grantmakers', '2. Check Size Tier', '3. New vs. Follow-on'],
    nodes: [
      { id: 'c_manifund', col: 0, label: 'Manifund', sub: '~310 grants · ~$15.1M', group: 'shotgun',
        detail: 'Only ~3% of the dollars, but ~40% of all individual bets made across the ecosystem.' },
      { id: 'c_cg', col: 0, label: 'Coefficient Giving', sub: '~230 grants (2025) · $351M', group: 'funder',
        detail: 'Hundreds of grants including the $40M Technical AI Safety RFP, alongside giant institutional checks.' },
      { id: 'c_sff', col: 0, label: 'SFF (2025–2026)', sub: '203 grants · $97.5M', group: 'funder',
        detail: '88 grants in 2025 + 115 grants in 2026. 71% of 2026 grantees were new to SFF vs. 2025.' },
      { id: 'c_ltff', col: 0, label: 'LTFF (EA Funds)', sub: '33 grants · $1.84M (closed)', group: 'funder',
        detail: 'Down sharply from 137 grants in 2024 before winding down in August 2026.' },

      { id: 'c_micro', col: 1, label: 'Micro / Pre-seed (<$50k)', sub: '~335 grants (~43%)', group: 'shotgun',
        detail: 'Tiny in dollars (<4%), huge in count (~43%). Almost entirely carried by Manifund now that LTFF closed.' },
      { id: 'c_seed', col: 1, label: 'Seed ($50k–$250k)', sub: '~135 grants (~17%)', group: 'vehicle',
        detail: 'Early teams, fellowships, and smaller RFP projects.' },
      { id: 'c_series_a', col: 1, label: 'Org Scale ($250k–$1M)', sub: '~205 grants (~26%)', group: 'vehicle',
        detail: 'The bulk of SFF (115+ grants) and mid-tier Coefficient Giving grants.' },
      { id: 'c_series_c', col: 1, label: 'Mega / Series C ($1M+)', sub: '~101 grants (~13%)', group: 'dest',
        detail: 'Only ~13% of grant count, yet absorbs the overwhelming majority of total dollars.' },

      { id: 'c_new', col: 2, label: 'New / First-Time Bets', sub: '~520 grants (~67%)', group: 'shotgun',
        detail: 'New teams, solo researchers, and first-time grantees — healthy by count, small by dollar share.' },
      { id: 'c_followon', col: 2, label: 'Follow-on / Repeat Orgs', sub: '~256 grants (~33%)', group: 'dest',
        detail: 'Proven orgs getting Series B/C-style renewals (e.g. 29% of SFF 2026 grants took 40% of SFF dollars).' }
    ],
    links: [
      { source: 'c_manifund', target: 'c_micro', value: 280, note: 'Fast regrants under $50k' },
      { source: 'c_manifund', target: 'c_seed', value: 30, note: 'Larger Manifund seed projects' },

      { source: 'c_cg', target: 'c_micro', value: 15, note: 'Small RFP & individual grants' },
      { source: 'c_cg', target: 'c_seed', value: 55, note: 'RFP & early research projects' },
      { source: 'c_cg', target: 'c_series_a', value: 85, note: 'Mid-tier institutional grants' },
      { source: 'c_cg', target: 'c_series_c', value: 75, note: 'Multi-million flagship org grants' },

      { source: 'c_sff', target: 'c_micro', value: 19, note: 'SFF grants under $50k (9% of count, 0.6% of $)' },
      { source: 'c_sff', target: 'c_seed', value: 38, note: 'SFF $50k–$250k grants' },
      { source: 'c_sff', target: 'c_series_a', value: 120, note: 'SFF $250k–$1M core tier' },
      { source: 'c_sff', target: 'c_series_c', value: 26, note: 'SFF $1M+ grants (13% of count, 43.7% of $)' },

      { source: 'c_ltff', target: 'c_micro', value: 21, note: 'LTFF grants under $50k (exact)' },
      { source: 'c_ltff', target: 'c_seed', value: 12, note: 'LTFF $50k–$157k grants (exact)' },

      { source: 'c_micro', target: 'c_new', value: 295, note: 'Mostly first-time & independent experiments' },
      { source: 'c_micro', target: 'c_followon', value: 40, note: 'Small repeat grants' },
      { source: 'c_seed', target: 'c_new', value: 100, note: 'Early-stage new teams' },
      { source: 'c_seed', target: 'c_followon', value: 35, note: 'Seed follow-ons' },
      { source: 'c_series_a', target: 'c_new', value: 105, note: 'Newer orgs hitting org scale (e.g. 82 new-to-SFF orgs in 2026)' },
      { source: 'c_series_a', target: 'c_followon', value: 100, note: 'Annual renewals for established orgs' },
      { source: 'c_series_c', target: 'c_new', value: 20, note: 'Major new institutional launches' },
      { source: 'c_series_c', target: 'c_followon', value: 81, note: 'Large follow-on renewals (Redwood, METR, FAR, Lightcone)' }
    ]
  },

  // VIEW 3: Zoom into MATS — Two Programmes Under One Roof (MATS 8.0 + Nov 2026 audit)
  mats: {
    id: 'mats',
    title: 'Zooming Into MATS: Two Programmes Under One Roof',
    subtitle: 'Based on MATS Nov 2026 outcomes (n=494), mentor census (199 mentors), and unbiased MATS 8.0 sample (n=25). Normalized to 100 scholars.',
    unit: 'scholars',
    formatValue: (v) => `${Math.round(v)}% of cohort`,
    columns: ['1. MATS Track', '2. Mentor Type', '3. Where Scholars Land'],
    nodes: [
      { id: 'm_emp', col: 0, label: 'Empirical Track (~55%)', sub: 'Interp, evals, control, RL', group: 'funder',
        detail: 'Roughly half of MATS. 43.9% of Empirical mentors sit inside OpenAI, Anthropic, or GDM (peaking at 57–75% in 2025–2026).' },
      { id: 'm_other', col: 0, label: 'Other 6 Tracks (~45%)', sub: 'Theory, Policy, Bio, Sec, Founding', group: 'shotgun',
        detail: 'Only 5.0% (5/100) of mentors across these 6 tracks come from frontier labs.' },

      { id: 'm_lab_mentor', col: 1, label: 'Frontier Lab Mentors', sub: 'Anthropic, OpenAI, GDM', group: 'dest_lab',
        detail: 'In MATS 8.0, 57.6% of scholars had active frontier-lab mentors.' },
      { id: 'm_nonlab_mentor', col: 1, label: 'Non-Profit / Academic Mentors', sub: 'Redwood, METR, Apollo, Unis', group: 'vehicle',
        detail: 'Independent safety orgs, universities, and policy institutes.' },

      { id: 'm_anthropic', col: 2, label: 'Frontier Labs & Lab Fellows', sub: '~38% (48% in MATS 8.0 sample)', group: 'dest_lab',
        detail: 'Official chart splits For-profits (28%) and Fellowships (16%), hiding Anthropic Fellows. 73% of lab-mentored MATS 8.0 scholars entered Anthropic\'s pipeline.' },
      { id: 'm_nonprofit', col: 2, label: 'Non-Profit Safety Orgs', sub: '~32% (Apollo, METR, Redwood)', group: 'dest',
        detail: 'Largest headline destination across all MATS cohorts historically.' },
      { id: 'm_academia', col: 2, label: 'Academia, Policy & Gov', sub: '~25% (PhDs, AISI, Founders)', group: 'vehicle',
        detail: 'Top PhDs (Oxford, Cambridge, Berkeley, MIT), AISI, and ~10% who found new AI safety orgs.' },
      { id: 'm_indep', col: 2, label: 'Independent Researchers', sub: '5.3% (down from 29% in 2024)', group: 'shotgun',
        detail: 'The sharpest drop in the data: early cohorts were 29% independent; by late 2026 it fell to 5.3%.' }
    ],
    links: [
      { source: 'm_emp', target: 'm_lab_mentor', value: 36, note: 'Empirical scholars mentored by frontier lab researchers' },
      { source: 'm_emp', target: 'm_nonlab_mentor', value: 19, note: 'Empirical scholars mentored by non-profit / academic leads' },
      { source: 'm_other', target: 'm_lab_mentor', value: 3, note: 'Only ~5% of non-empirical mentors sit inside frontier labs' },
      { source: 'm_other', target: 'm_nonlab_mentor', value: 42, note: 'Policy, theory, bio, security & founding mentors' },

      { source: 'm_lab_mentor', target: 'm_anthropic', value: 28, note: '73% of lab-mentored MATS 8.0 scholars entered Anthropic\'s pipeline' },
      { source: 'm_lab_mentor', target: 'm_nonprofit', value: 7, note: 'Lab-mentored alumni joining Apollo, METR, Redwood, etc.' },
      { source: 'm_lab_mentor', target: 'm_academia', value: 3, note: 'PhDs & government/AISI' },
      { source: 'm_lab_mentor', target: 'm_indep', value: 1, note: 'Very few lab-mentored alumni stay independent' },

      { source: 'm_nonlab_mentor', target: 'm_anthropic', value: 10, note: 'Non-lab-mentored scholars hired into frontier labs' },
      { source: 'm_nonlab_mentor', target: 'm_nonprofit', value: 25, note: 'Core feed into independent non-profit safety orgs' },
      { source: 'm_nonlab_mentor', target: 'm_academia', value: 22, note: 'PhDs, AISI, policy & org founders (10% overall)' },
      { source: 'm_nonlab_mentor', target: 'm_indep', value: 4, note: 'Independent researchers (5.3% total by late 2026)' }
    ]
  }
};
