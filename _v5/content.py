"""Earth Voice V5 content: one source for the website and the shared content document.

Structure follows Rodolphe's "Public website: architecture and page briefs" (v2, Dec 2026).
Brand decision (Vikas, 19 Dec 2026): Earth Voice is the umbrella brand. The Earth Voice Index
and the Earth Voice Forum are its parts.

Second pass (19 Dec 2026): same architecture, with the river story, the pacing and the
illustrations of V1 and V4 brought back. Every page still opens with a plain statement.

Every section may carry `status` ("live" | "progress" | "planned"), `fine` (a small caption shown
on the site) and `note` (an internal comment shown only in the content document, never on the site).
"""

TAGLINE = 'Field-validated evidence for better nature-related decisions'
DESCRIPTION = 'The annual index of Earth habitability, validated by those who observe nature on the ground'
INDEPENDENCE = 'Sponsors have no influence on methodology or scores.'
PROVISIONAL = 'Illustrative research from the Aquitaine pilot, pending scientific validation.'

NAV = [('mission', 'Mission'), ('index-hub', 'The Index'), ('how-it-works', 'How it works'),
       ('who-its-for', 'Who it’s for'), ('join', 'Join us')]

NEWS = [
    ('December 2026', 'Team workshop sets the Proof of Concept workstreams', 'Twenty actions and seven open decisions from the 4 December workshop now drive the preparation work.'),
    ('December 2026', 'First regional pilot: Aquitaine, southwest France', 'An illustrative nine-pillar assessment tests the method on one region before the Proof of Concept.'),
    ('2027', 'Proof of Concept launch', 'Dates to be confirmed.')]

PAGES = {}

PAGES['index'] = dict(
    title='Earth Voice', menu='Home', question='What is Earth Voice, in one screen?',
    brief='Give an immediate understanding of what Earth Voice is and send each visitor to the right page within one or two clicks. The statement comes first; one story follows it.',
    sections=[
        dict(type='hero', label='Earth Voice &nbsp;/&nbsp; Giving nature a voice',
             heading='The annual index of Earth habitability, <em>validated by those who observe nature on the ground.</em>',
             body=['Satellites and sensors measure the planet. The people who walk its rivers, forests and shores notice what the numbers miss. Earth Voice brings both into one picture of how habitable each place remains, published every year.'],
             cta=('mission.html', 'Discover the mission'), secondary=('join.html#forum', 'Join the Forum'),
             cue='Begin with a river',
             note='Hero keeps the main description, option B from the brief. The tagline (“Field-validated evidence for better nature-related decisions”) is the browser title and sits in the footer. Option A remains open for discussion. The label brings back “Giving nature a voice” from V1 and V4.'),
        dict(type='memory', label='Audenge, Arcachon Bay &nbsp;/&nbsp; September 2026',
             heading='A stream stopped flowing.',
             body=['On the eastern shore of Arcachon Bay, the regional park reported that water had stopped moving in the Milieu stream.',
                   'It was the first interruption in the local record. That record begins in <b>2023.</b>',
                   'Was this unusual, or only the first time someone wrote it down?'],
             fine=PROVISIONAL + ' The aerial view shows the landscape, not flow conditions in September.',
             note='The one story element below the fold (Rodolphe’s recommendation for decision 2). It is the opening of V1, shortened to a single screen: the aerial view pulls back from the creek to the bay as you scroll.'),
        dict(type='center', label='The missing years',
             heading='How far back does a river’s <em>memory</em> go?',
             body=['Three years of measurements can tell us what happened in September. They can’t tell us whether the stream ran dry in earlier summers too.',
                   'The fishing federation has surveyed these waters since the 1980s. Its records may hold the answer. So far, no index has asked.'],
             cta=('aquitaine/index.html', 'Follow the water in Aquitaine ↗'), quiet=True),
        dict(type='split', id='ambition', night=True, art='story', label='Why Earth Voice',
             heading='One planet.<br><em>Millions of observers.</em>',
             body=['A scientist measures the height of a river. A fishing association counts the fish that make it upstream. A family remembers the summers when the children could swim there.',
                   'One record sits in a database. Another in a notebook. The third may disappear when the family moves away. Earth Voice brings them into one index, so that decisions about a place can draw on everything known about it.'],
             thirds=[
                 ('Why?', 'Public data arrives late, at coarse resolution and without context. Decisions about nature need what is seen on the ground too.', 'mission.html', 'The mission'),
                 ('What?', 'The Earth Voice Index scores habitability across nine independent pillars and publishes comparable territorial profiles every year.', 'index-hub.html', 'The Index'),
                 ('How?', 'Every score combines qualified public data, AI-assisted synthesis and validation by a vetted panel of NGOs, under independent scientific oversight.', 'how-it-works.html', 'How it works')],
             note='The three short statements (Why, What, How) from the brief, each linking to its menu page. The opening paragraph and the drawing are from V4.'),
        dict(type='image', src='aquitaine/assets/watershed.png',
             alt='An illustrated watershed: mountains, vineyards, a river town, pine forest, tidal flats and the Atlantic coast',
             caption='From the Pyrenees to the Atlantic, water connects forests, farms, towns and tidal flats.'),
        dict(type='doors', id='doors', label='Start here', heading='Every place has people <em>who know it.</em>', items=[
            ('I am an NGO', 'How far could your <em>local knowledge</em> travel?', 'See what you bring to the Forum and the annual survey, and what comes back to your organisation.', 'join.html#forum', 'Join the Forum', 'ngo'),
            ('I use nature data in decisions', 'What do your figures <em>leave out?</em>', 'See what the Index produces and how it can sit alongside your existing risk tools.', 'who-its-for.html', 'Use cases', 'outlook'),
            ('I want to support Earth Voice', 'What will we know <em>when the grant ends?</em>', 'Fund the Proof of Concept, become a member or open a door to a partner. ' + INDEPENDENCE, 'join.html#sponsor', 'Ways to support', 'funders')],
             note='Three entry doors from the brief. Each now carries one of the audience questions from V4 and its line drawing from the field guide.'),
        dict(type='status', label='Where Earth Voice stands today', heading='What exists today, <em>and what comes next.</em>', items=[
            ('Methodology', 'Nine-pillar architecture and three layers of evidence documented', 'live'),
            ('Aquitaine regional pilot', 'Illustrative, provisional assessments; pending scientific validation', 'progress'),
            ('Earth Voice Forum and annual survey', 'Registration opens with the survey application', 'progress'),
            ('Proof of Concept', '15–20 countries, a panel of 250+ NGOs, 12 months', 'planned'),
            ('First annual report', 'Published at the end of the Proof of Concept', 'planned')],
             note='Update at each milestone. Headline figures added once the first report is out.'),
        dict(type='news', label='News and events', heading='Latest.', items=NEWS,
             note='Placeholder items. Who maintains news, and how often, is an open question in the brief.'),
        dict(type='story', label='Earth Voice &nbsp;/&nbsp; Proof of Concept in preparation',
             heading='Giving nature <em>a voice.</em>',
             body=['The panel of NGOs is where the Index begins. If your organisation watches over a river, a forest, a coast or a city’s air, we would like to hear from you.'],
             cta=('join.html#forum', 'Join the Forum'), secondary=('join.html#sponsor', 'Support Earth Voice'),
             note='A closing band so the page ends on the mission and the main call to action, not on the news list. This makes seven sections against the “five or six” in the brief: say if it should go.'),
    ])

PAGES['mission'] = dict(
    title='Mission', menu='Mission', question='Why?',
    brief='Explain why Earth Voice is needed and what it aims to achieve. Audiences: sponsors and funders, users of the index, media.',
    sections=[
        dict(type='lead', label='Mission', art='about',
             heading='Nature data alone <em>can’t see everything.</em>',
             body=['Quantitative data cannot capture nature-related risks with enough granularity, frequency and context. Earth Voice complements it with the structured knowledge of the people who observe ecosystems every day.']),
        dict(type='water', id='water', label='In practice &nbsp;/&nbsp; Lot-et-Garonne, November 2026',
             heading='Thirty days. <em>Three rivers.</em>',
             body=['Three gauges recorded flows below their local crisis thresholds. Each thread stands for one day in November. Gold marks the days below the threshold.'],
             readings=[('Osse', 'Andiran', 14), ('Tolzac', 'Varès', 10), ('Baïse', 'Nérac', 7)],
             fine=PROVISIONAL + ' Monthly totals, grouped for comparison. The curves are decorative: they don’t show dates, flow rates or consecutive days.',
             takeaway=('Fourteen days on the Osse.<br>Where did the fish go?',
                       'A gauge can tell us how much water passed a point. It can’t tell us whether fish could still reach a deeper pool upstream. That takes someone who knows the river.'),
             note='From V1 (“Thirty days. Three rivers.”). It shows the problem before the page names it. Figures are provisional pilot readings: confirm they can stay on the main site, or replace with a validated example.'),
        dict(type='figure', id='problem', label='The problem', heading='A gap between the data <em>and the decisions.</em>',
             body=['Banks, companies and public authorities increasingly have to account for nature-related risks. The references they can use, such as the IUCN Red List, the Living Planet Index and the Planetary Boundaries framework, are scientifically authoritative. They are not built to give a comparable, decision-grade signal for one territory, every year.',
                   'Meanwhile, environmental NGOs on the ground often see degradation first. Their knowledge rarely reaches the decisions that depend on it.'],
             src='aquitaine/assets/section.png',
             alt='Illustrated cutaway of a forest, a river pool, fields and the groundwater layers beneath them',
             caption='A monitoring station records the surface. Much of what keeps a river alive lies above it, below it and upstream.',
             fine='Conceptual illustration. No specific site or measured underground flow is depicted.'),
        dict(type='thirds', id='our-mission', label='Our mission', heading='Two commitments.', night=True, items=[
            ('Complement quantitative data', 'For a better-informed integration of nature-related risks in public and private decisions.', None, None),
            ('Amplify the voice of nature stewards', 'To help preserve Earth habitability: the conditions that let people, and the species they depend on, lead healthy and dignified lives.', None, None)]),
        dict(type='cards', id='rationale', label='Rationale', heading='Four reasons <em>this is needed now.</em>', items=[
            ('Local knowledge is called for', 'IPBES (Values Assessment, 2022) and the TNFD LEAP approach have highlighted the need to combine quantitative data with locally grounded knowledge.', None),
            ('Quantitative data has limits', 'It is often too coarse, too infrequent, hard to interpret locally and incomplete for assessing nature-related risks.', None),
            ('Ad hoc studies don’t compare', 'One-off studies are costly and cannot be compared across geographies and ecosystems.', None),
            ('Early signals come from the field', 'Field NGOs have historically flagged emerging degradation, such as Amazon logging fronts, Pacific coral bleaching and mining pressure in Central Africa, before formal publication. These are historical illustrations; the Proof of Concept will test the hypothesis systematically.', None)],
             note='Wording rule: IPBES and the TNFD “highlighted the need”, never “recommend” or “endorse” Earth Voice. Open question: which two or three early-signal cases can be cited publicly?'),
        dict(type='center', label='Our purpose', heading='Giving nature <em>a voice.</em>',
             body=['What if the people holding different pieces of the answer could be heard in the same place, every year, in a form a decision-maker can use?'],
             routes=[('how-it-works.html', 'See how the Index works →'), ('who-its-for.html', 'Who it’s for →')]),
    ])

PAGES['index-hub'] = dict(
    title='The Index', menu='The Index', question='What?',
    brief='Describe what the Index measures, what it produces and where it stands. Audiences: users of the index, sponsors, researchers.',
    sections=[
        dict(type='lead', label='The Earth Voice Index', art='outlook',
             heading='Habitability, measured <em>across nine pillars.</em>',
             body=['The Earth Voice Index measures how habitable a territory remains: whether it gives people and communities the capacity to lead healthy, meaningful and dignified lives. It produces comparable scores and territorial profiles each year.']),
        dict(type='pillars', id='pillars', label='What the Index measures', heading='Nine independent <em>pillars.</em>',
             body=['Seven pillars follow the living and physical systems of the Planetary Boundaries. Two more cover what those boundaries leave out: how a place is governed, and how people relate to the nature around them. Each pillar is fed by drivers chosen for the local context, so the architecture stays fixed while the evidence fits the place.'],
             items=[('P1', 'Climatic Viability', 'Whether heat, humidity and rainfall stay within what people and living systems can bear.', 'climate'),
                    ('P2', 'Atmospheric Quality', 'The air people breathe and the protection the atmosphere provides.', 'air'),
                    ('P3', 'Water Availability & Quality', 'Rivers, aquifers and soil moisture, and how clean the water is.', 'water'),
                    ('P4', 'Soil & Land Integrity', 'Living soil, erosion and sealing, and the shape of the landscape.', 'soil'),
                    ('P5', 'Living Systems Integrity', 'Species, intact ecosystems and the work they do, such as pollination.', 'living'),
                    ('P6', 'Chemical & Material Burden', 'The load of synthetic substances, from PFAS and pesticides to plastics.', 'chemical'),
                    ('P7', 'Marine Systems Integrity', 'The state of oceans and coasts: warming, acidification, reefs and fish stocks.', 'marine'),
                    ('P8', 'Environmental Governance', 'Rules, their enforcement, and the say that civil society has in decisions.', 'governance'),
                    ('P9', 'Relational Habitability', 'Access to nature, attachment to place and a dignified life within it.', 'relational')],
             note='One line and one icon per pillar, as the brief asks. The lines are plain-language drafts condensed from the Methodology Source of Truth (Sept 2026), section 1.2: Anna or Rodolphe to check each one.'),
        dict(type='cards', id='outputs', label='What the Index produces', heading='Scores you can <em>compare and question.</em>', items=[
            ('Scores by pillar and territory', 'A 0–100 score for each pillar, from regional level up to national and global.', None),
            ('Territorial profiles', 'The set of pillar scores for one territory, read together.', None),
            ('Confidence levels', 'Every score carries a transparent statement of how firmly the evidence supports it.', None),
            ('The data set', 'The associated data, published with the annual report.', 'planned')]),
        dict(type='statement', id='poc', label='The Proof of Concept', status='planned',
             heading='Twelve months <em>to prove it works.</em>',
             figures=[('15–20', 'countries'), ('250+', 'NGOs on the panel'), ('12', 'months'), ('1', 'annual report')],
             body=['The Proof of Concept is the first phase of Earth Voice. Alongside the NGO panel it brings together one academic consortium, one annual publication and one launch event in Geneva.',
                   'Three deliverables carry most of its value: the methodology handbook, the first Earth Voice global score and threat ranking, and a documented NGO panel with a response rate above 60%.'],
             note='Figures from the Investor FAQ (Sept 2026). The budget figure shown in the first V5 draft is removed here, in line with decision 4 (budget details stay with sponsors). Timeline and milestones to be confirmed. Open question: which PoC figures can be published?'),
        dict(type='story', id='pilots', label='Regional pilots &nbsp;/&nbsp; Illustrative and provisional', status='progress',
             heading='Our first test is <em>in Aquitaine.</em>',
             body=['From the Pyrenees to the Atlantic, water connects forests, farms, towns and tidal flats. Can a record kept on one stretch of a stream change our understanding of a whole region?',
                   'The pilot applies the method to one region, with illustrative assessments pending scientific validation. Future regions will follow the same model.'],
             cta=('aquitaine/index.html', 'Explore the Aquitaine pilot ↗'),
             note='Research is provisional while Guillaume completes the proper research. Open question: does the Aquitaine site keep its own design or adopt the main template?'),
        dict(type='statement', id='annual-report', label='The annual report', status='planned', tint=True,
             heading='One report, <em>every year.</em>',
             body=['The annual report will present the scores, territorial profiles and their confidence levels, with the associated data set. It is written for decision-makers in finance, business and public policy, for NGOs and for the media. Launch event and press materials will appear here at publication.'],
             routes=[('aquitaine/index.html', 'Explore the Aquitaine pilot ↗'), ('how-it-works.html', 'Read how the Index is built →')]),
    ])

PAGES['how-it-works'] = dict(
    title='How it works', menu='How it works', question='How?',
    brief='Explain how scores are built, how NGOs take part and why the results can be trusted. Audiences: NGOs, researchers, users of the index, sponsors.',
    sections=[
        dict(type='lead', label='How it works', art='method',
             heading='Data, synthesis, <em>then the people who know the place.</em>',
             body=['Every score combines qualified public data, AI-assisted synthesis and validation by a vetted panel of NGOs, under independent scientific oversight.']),
        dict(type='layers', id='layers', label='Three layers of evidence', heading='How a score <em>is built.</em>', items=[
            ('Public data, qualified', 'All relevant public data is gathered for each driver and weighted by the legitimacy of its source, how widely others use it and how recent it is.'),
            ('AI-assisted synthesis', 'Specialised AI agents, coordinated by an orchestrating agent, synthesise the evidence into a standardised 0–100 score for each pillar, following the OECD/JRC handbook for composite indicators.'),
            ('NGO validation', 'Environmental NGOs review that baseline: they validate or contest it, flag what the data misses and add context. Their informed judgement is what turns the baseline into the published index.')],
             oversight='Independent scientific oversight: an academic consortium arbitrates every methodological choice.'),
        dict(type='aside', label='In practice &nbsp;/&nbsp; Illustrative',
             quote='The baseline says the stream is within its normal range. The people who fish it say it ran dry in September. The annual survey is where the two meet.',
             note='A short return to the river story from the homepage, to show what NGO validation changes. Illustrative only.'),
        dict(type='cards', id='methodology', label='Methodology', heading='Principles <em>we hold ourselves to.</em>', paper=True, items=[
            ('Comparability', 'A fixed architecture, comparable across geographies and over time.', None),
            ('Transparency', 'Published methodology and confidence levels attached to every score.', None),
            ('Reproducibility', 'Aggregation that others can reproduce and audit, input by input.', None),
            ('Independence', 'Methodological choices arbitrated by an independent academic consortium. ' + INDEPENDENCE, None)],
             body=['NGO input is framed at every step: selection for field presence and technical credibility, standardised questionnaires, responses to an already-characterised baseline rather than a blank page, anonymous aggregation and bias correction, including outlier treatment.'],
             cta=('mailto:contact@earthvoiceindex.org?subject=Methodology%20summary', 'Request the methodology summary'),
             note='Methodology handbook added once certified by the academic consortium. Open question: how much methodological detail is public before certification?'),
        dict(type='split', id='forum', night=True, art='forum', label='The Forum and the annual survey', status='progress',
             heading='One question.<br><em>Many ways of knowing.</em>',
             body=['The Earth Voice Forum is the community of NGOs and nature stewards who take part. Once a year, its participants answer the annual survey: for each pillar relevant to their territory, they see the AI-computed baseline and validate it, contest it or enrich it with field evidence.',
                   'The survey does four things. It calibrates the scores, detects signals not yet visible in official data, puts the numbers in local context and anchors the Index in civil society knowledge.',
                   'Registration opens with the survey application.'],
             cta=('join.html#forum', 'Join the Forum'),
             note='Glossary: the Forum’s definition is still to be confirmed by the team. Open question: does the Forum get its own menu item once live? Heading and drawing are from V4’s Forum page.'),
        dict(type='thirds', id='governance', label='Governance and independence', heading='Independence <em>by design.</em>', plain=True,
             body=['Three circles share responsibility.'],
             items=[
                ('The bureau', 'The bureau of the association sets direction.', None, None),
                ('The donor committee', 'Brings sponsors together around the co-directors. ' + INDEPENDENCE, None, None),
                ('The academic consortium', 'An international consortium is the independent guarantor of the methodology. Its rulings on NGO selection, questionnaires, aggregation and bias treatment are final.', None, None)],
             after=['A sponsor ethical charter sets out mutual commitments. After the Proof of Concept, a Scientific and Strategic Council will open governance to reference organisations and independent scientists.'],
             routes=[('join.html#forum', 'Join the Forum (NGOs) →'), ('mailto:contact@earthvoiceindex.org?subject=Methodology%20summary', 'Request the methodology summary →')]),
    ])

PAGES['who-its-for'] = dict(
    title='Who it’s for', menu='Who it’s for', question='For whom?',
    brief='Show each audience how Earth Voice can support its decisions or its work.',
    sections=[
        dict(type='lead', label='Who it’s for', art='participate',
             heading='A field-validated view <em>of nature-related risks.</em>',
             body=['Earth Voice gives each audience a view of nature-related risks that complements its existing tools. Find a question like yours.']),
        dict(type='usecases', id='use-cases', label='Use cases', heading='What brings <em>you here?</em>', items=[
            ('finance', 'Banks, investors and insurers', 'Which risks need <em>a closer look?</em>', 'Nature-related risk that portfolio data misses, at the level where it matters.', 'Territorial profiles and confidence levels that can feed TNFD-aligned risk assessment, CSRD reporting and capital allocation.', 'standard'),
            ('corporations', 'Corporations', 'What does your work <em>depend on?</em>', 'Understanding the state of nature where you source, operate and sell.', 'A comparable view across sites and supply regions, including signals from the field that operational data does not show.', 'map'),
            ('authorities', 'Public authorities', 'Did the decision help <em>the place it was meant to?</em>', 'Knowing where pressure on nature is building and where action is most needed.', 'An independent, annual assessment of the territory that complements national monitoring and brings civil society knowledge into view.', 'authorities'),
            ('ngos', 'NGOs and citizens', 'How far could your <em>local knowledge</em> travel?', 'Making field knowledge count in decisions about your territory.', 'A structured way to have your observations heard by decision-makers, visibility for your work and peer benchmarking with other Forum participants.', 'ngo'),
            ('researchers', 'Researchers and academia', 'Where does the <em>evidence end?</em>', 'Comparable, annually renewed data on habitability and its drivers.', 'Access to the data set, methodological collaboration and authorship and citation opportunities.', 'researchers'),
            ('funders', 'Foundations and funders', 'What will we know <em>when the grant ends?</em>', 'Supporting a public good for nature with credible, independent governance.', 'An independently governed index you can fund without influencing. ' + INDEPENDENCE, 'funders')],
             fine='These use cases are hypotheses. We will refine them with users during the Proof of Concept.',
             note='Same three elements per card as the brief (need, how Earth Voice can help, link), now each with its question and drawing from V4. Open questions: reduce six cards to four for readability? Which use cases can be published without naming institutions? Banking card to draw on the anonymised banking use-case deck.'),
        dict(type='story', label='Start a conversation',
             heading='Tell us about <em>your decision.</em>',
             body=['A place, a portfolio, a policy or a project: tell us what you are deciding and what you wish you knew about nature there.'],
             cta=('join.html#contact', 'Request a conversation')),
    ])

PAGES['join'] = dict(
    title='Join us', menu='Join us', question='How can I engage?',
    brief='Present the organisation and turn interest into action. Audiences: NGOs, sponsors, prospective members, media.',
    sections=[
        dict(type='lead', label='Join us', art='funders',
             heading='An independent non-profit <em>anyone can join, support or contact.</em>',
             body=['Earth Voice is carried by a Swiss non-profit association. Join the Forum, become a member or sponsor, or simply get in touch.']),
        dict(type='statement', id='who', label='Who we are', heading='The association.',
             body=['A Swiss non-profit association (Verein), with a French affiliate planned as its first local chapter. It is led day to day by its co-directors, Alicia Montoya and Rodolphe Bocquet, under the direction of its bureau.'],
             note='Glossary: call Earth Voice “the association”, never an “NGO”.'),
        dict(type='team', id='team', label='Our team', heading='The founding team.', items=[
            ('Rodolphe Bocquet', 'Co-director · Project direction and methodology', 'Works across responsible investment, environmental finance, sustainability strategy and public policy, and as an operating partner to start-ups.'),
            ('Alicia Montoya', 'Co-director · NGOs and partner engagement', 'Impact economist with thirteen years at Swiss Re; develops sustainability impact metrics and transition analytics.'),
            ('Anna Georgieva', 'Methodology and data analysis', 'Sustainable-finance specialist across ESG data, index design, asset-owner policy and portfolio implementation; natural capital and biodiversity metrics.'),
            ('Gavin Montgomery', 'Communications and media', 'Four decades of marketing, communications and investor relations, including the WEF Global Risks Report.'),
            ('Vikas Mohan', 'Technology and product architecture', 'Builds AI-enabled research systems, decision-support tools and digital products for impact and sustainability.'),
            ('Anne-Laure Felix', 'Legal and compliance', 'Financial-markets lawyer translating regulation and governance into operational reality for funds and non-profits.')],
             note='Draft bios condensed from the Impact Advisory Workshop sheet and the Investor FAQ. Each person to confirm their own. Open question: which members and bios are published, and is the wider collective shown?'),
        dict(type='split', id='forum', night=True, art='ngo', label='Join the Forum &nbsp;/&nbsp; For NGOs', status='progress',
             heading='What comes back <em>to your organisation?</em>',
             body=['The Forum is open to environmental NGOs and nature stewards with a field presence and technical credibility on one or more of the nine pillars. Participants answer the annual survey once a year.',
                   'Registration opens with the survey application. Leave your details and we will contact you first.'],
             thirds=[
                 ('A hearing', 'A structured way to have your observations reach the decision-makers who use the Index.', None, None),
                 ('Visibility', 'Recognition for the work your organisation already does on the ground.', None, None),
                 ('Peers', 'A view of how your observations compare with those of other Forum participants.', None, None)],
             cta=('mailto:contact@earthvoiceindex.org?subject=Join%20the%20Forum', 'Register your interest'),
             note='Heading from V1 (“What comes back to your organisation?”), which the brief singled out as a clear value proposition for NGOs. Decision 7 (form only vs account-based) pending legal advice. Until then, interest is collected by email only.'),
        dict(type='statement', id='member', label='Become a member', status='planned',
             heading='Membership.',
             body=['Membership categories and how to apply will be published here.'],
             note='Open question: are membership categories and fees ready for publication?'),
        dict(type='statement', id='sponsor', label='Become a sponsor', tint=True,
             heading='Support a public good <em>for nature.</em>',
             body=['The Proof of Concept is funded by sponsorship from public and private institutions. Sponsors join the donor committee, get priority access to data and deliverables, and contribute use cases.',
                   INDEPENDENCE + ' No sponsor may claim a favourable score for promotion without the full set of scores being published at the same time.'],
             cta=('mailto:contact@earthvoiceindex.org?subject=Sponsorship%20meeting', 'Request a meeting'),
             note='Wording rule: never name prospective sponsors or partners before disclosure is approved. Budget details stay with sponsors (decision 4).'),
        dict(type='statement', id='partners', label='Partners and sponsors', status='planned',
             heading='Partners.', body=['Partners and sponsors will be listed here once disclosure has been approved. ' + INDEPENDENCE]),
        dict(type='contact', id='contact', label='Contact', heading='Get in touch.',
             items=[('General enquiries', 'General enquiry'), ('Media', 'Media enquiry'), ('Propose a region', 'Propose a region'), ('Sponsorship', 'Sponsorship meeting')],
             body=['contact@earthvoiceindex.org']),
    ])

PAGES['news'] = dict(
    title='News and events', menu='News', question='Footer', footer=True,
    brief='Milestones, Forum activities, report launch.',
    sections=[
        dict(type='lead', label='News and events', art='edition', heading='News <em>and events.</em>', body=['Milestones, Forum activities and the report launch.']),
        dict(type='news', label='Latest', heading='2026.', items=NEWS),
    ])

PAGES['faq'] = dict(
    title='FAQ', menu='FAQ', question='Footer', footer=True,
    brief='A public, shortened version of the Investor FAQ.',
    sections=[
        dict(type='lead', label='Frequently asked questions', art='standard', heading='Questions, <em>answered.</em>', body=['A short public version of the questions we are asked most often.']),
        dict(type='faq', label='FAQ', heading='Frequently asked.', items=[
            ('Isn’t this already covered by existing indices?', 'The IUCN Red List, the Living Planet Index and the Planetary Boundaries are scientifically authoritative, but they are not built to deliver a comparable, decision-grade signal for each territory every year. Earth Voice is designed to fill that gap, combining quantitative data with locally grounded knowledge.'),
            ('Why haven’t others done this before?', 'Three barriers: competition and neutrality concerns among NGOs, the risk of bias without independent academic oversight, and, until recently, a lack of regulatory pull. TNFD, CSRD and the Global Biodiversity Framework have changed that.'),
            ('How do you prevent advocacy bias?', 'By scale (250+ NGOs), by selecting for field presence and technical credibility, through standardised questionnaires answered against an existing baseline, through anonymous aggregation with bias correction, and through independent academic oversight.'),
            ('Can sponsors influence the scores?', 'No. ' + INDEPENDENCE + ' The academic consortium’s rulings are final and not subject to donor approval.'),
            ('What geographic scope does Earth Voice cover?', 'Regions roll up into national, continental and global scores. The Proof of Concept covers 15–20 countries, with full coverage targeted for the second year.'),
            ('How is Earth Voice funded?', 'The Proof of Concept is funded by sponsorship as a public good. ' + INDEPENDENCE + ' Data licensing and other own-source revenue are later-phase options, contingent on an established index.')]),
    ])

PAGES['legal'] = dict(
    title='Legal notice and privacy', menu='Legal', question='Footer', footer=True, status='planned',
    brief='Legal notice, privacy policy and cookie policy in line with Swiss and EU data-protection rules, in particular for Forum registration.',
    sections=[
        dict(type='lead', label='Legal', art='map', heading='Legal notice, <em>privacy and cookies.</em>',
             body=['This preview does not collect personal data and sets no cookies. Contact links open an email in your own mail program.'],
             note='Full texts to come from legal advice before Forum registration opens.'),
    ])

GLOSSARY = [
    ('Earth Voice', 'The umbrella brand of the initiative. The Index and the Forum are its parts. (Changed from the brief, which proposed “Earth Voice Index” only: decision taken 19 Dec 2026.)'),
    ('Earth Voice Index (EVI)', 'The annual index of Earth habitability that Earth Voice produces.'),
    ('The Earth Voice Forum', 'The community of participating NGOs and nature stewards. [Definition to be confirmed by the team.]'),
    ('The association', 'The Swiss non-profit association (Verein) that runs Earth Voice. Avoid “NGO” for Earth Voice itself.'),
    ('Nature stewards', 'Organisations and people who observe and protect ecosystems on the ground.'),
    ('The annual survey', 'The yearly questionnaire through which Forum participants validate and enrich the scores.'),
    ('The NGO panel', 'The vetted group of NGOs whose survey responses feed the Index (250+ in the Proof of Concept).'),
    ('Pillar', 'One of the nine independent dimensions of habitability measured by the Index.'),
    ('Score / profile', 'The result by pillar and territory / the set of pillar scores for one territory.'),
    ('Proof of Concept (PoC)', 'The first 12-month phase. Never “MVP”.'),
]

DECISIONS = [
    ('Brand name', 'Decided: Earth Voice as the umbrella; Index and Forum as its parts.'),
    ('Homepage opening', 'Applied: mission-first. The statement opens the page; the river story from V1 follows it as the one story element.'),
    ('Nostos Collective', 'Applied: removed from the site.'),
    ('Content from the sponsor site', 'Applied: PoC scope and team published; budget details stay with sponsors (the budget figure is no longer shown).'),
    ('Private sponsor area', 'Open. Not included in V5.'),
    ('Languages at launch', 'EN + FR planned. V5 is EN; the FR switch is shown as “in preparation”.'),
    ('Forum registration', 'Open, pending legal advice. V5 collects interest by email only.'),
    ('Sign-off of scientific claims', 'Bureau for now, academic consortium once contracted.'),
    ('Aquitaine regional site', 'Open. V5 keeps its own design, linked from The Index.'),
]

CHANGES = [
    'Structure is unchanged: five menu items, a plain statement opening every page, three entry doors, status labels, the independence line wherever sponsors appear.',
    'Home: the river story from V1 (“A stream stopped flowing”, “How far back does a river’s memory go?”) returns as the one story element, directly after the statement.',
    'Home: “One planet. Millions of observers.” and its drawing return from V4 and now introduce the Why, What and How statements.',
    'The line drawings from the field guide, the watershed panorama and the river cutaway are back, and each entry door and use case has its own drawing and question.',
    'Mission: “Thirty days. Three rivers.” returns from V1 to show the gap before the page explains it.',
    'The Index: each pillar has one plain-language line and an icon, as the brief asks. The budget figure is removed (decision 4).',
    'Join us: the Forum section is headed “What comes back to your organisation?”, the V1 line the brief praised.',
]
