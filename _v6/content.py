"""Earth Voice V6 content: one source for the website and the shared content document.

V6 keeps V5's look and changes its content after the team review of 21 December 2026:
mission first, fewer words, honest charts, researchers as contributors, one definition of
habitability, a page for individual contributions and a page for the Forum.

This repository is public: keep budget figures, names of prospective partners and
attributed team comments out of this file. `note` is shown only in the content document.
"""

TAGLINE = 'Field-validated evidence for better nature-related decisions'
DESCRIPTION = 'The annual index of Earth habitability, validated by those who observe nature on the ground'
INDEPENDENCE = 'Sponsors have no influence on methodology or scores.'
PROVISIONAL = 'Illustrative research from the Aquitaine pilot, pending scientific validation.'
HABITABILITY = ('Habitability is a place’s capacity to sustain <em>healthy life for all the species that share it,</em> '
                'and healthy, meaningful and dignified lives for its people.')
MAIL = 'mailto:contact@earthvoiceindex.org?subject='

NAV = [('mission', 'Mission'), ('index-hub', 'The Index'), ('how-it-works', 'How it works'),
       ('who-its-for', 'Who it’s for'), ('join', 'Join us')]

# Social channels in the footer. An icon becomes a link once its address is filled in.
SOCIAL = [('LinkedIn', None), ('Bluesky', None), ('Substack', None)]

NEWS = [
    ('December 2026', 'First regional pilot: Aquitaine, southwest France', 'An illustrative nine-pillar assessment tries the method on one region.'),
    ('2027', 'Proof of Concept launch', 'Dates to be confirmed.')]

# The band that closes every page except Home, Join us and Share what you see.
JOINBAND = [
    ('For organisations', 'Join the Forum', 'NGOs, nature stewards and academic institutions.', 'forum.html'),
    ('For everyone', 'Share what you see', 'How your own observations will count.', 'contribute.html'),
    ('For funders', 'Support Earth Voice', 'Fund a public good for nature.', 'join.html#sponsor')]

PAGES = {}

PAGES['index'] = dict(
    title='Earth Voice', menu='Home', question='What is Earth Voice, in one screen?',
    brief='Lead with the mission and its short story, then the river, then send each visitor to the right page.',
    sections=[
        dict(type='hero', label='Earth Voice &nbsp;/&nbsp; Giving nature a voice',
             heading='One planet.<br><em>Millions of observers.</em>',
             body=['A scientist measures the height of a river. A fishing association counts the fish that make it upstream. A family remembers the summers when the children could swim there.',
                   'Earth Voice brings what they know together in a yearly index of how habitable each place remains, so that decisions can draw on all of it.'],
             cta=('mission.html', 'Discover the mission'), secondary=('join.html', 'Join us'),
             cue='Begin with a river',
             note='Replaces the V5 opening (“The annual index of Earth habitability…”), which now introduces the Index page.'),
        dict(type='memory', label='Audenge, Arcachon Bay &nbsp;/&nbsp; September 2026',
             heading='A stream stopped flowing.',
             body=['The regional park reported that water had stopped moving in the Milieu stream. It was the first interruption in the local record.',
                   'That record begins in <b>2023.</b>'],
             fine=PROVISIONAL + ' The aerial view shows the landscape, not flow conditions in September.'),
        dict(type='record', id='missing-years', label='The missing years',
             heading='How far back does a river’s <em>memory</em> go?',
             body=['Was this unusual, or only the first time someone wrote it down?'],
             axis=(1980, 2026),
             rows=[('Local flow record', 'Regional park', 2023, 2026, 'From 2023', 'solid'),
                   ('Fish surveys in Gironde', 'Fishing federation', 1980, 2026, 'Records reach back to the 1980s', 'fuzzy'),
                   ('What residents remember', 'Families, anglers, walkers', 1980, 2026, 'Not yet collected', 'empty')],
             event=(2026, 'The stream stops'),
             fine='Bars show how far back each record reaches, not how complete it is. Which sites and years the fish surveys cover here is still to be checked, and fish counts alone cannot establish past flows. ' + PROVISIONAL,
             cta=('aquitaine/index.html', 'Follow the water in Aquitaine ↗'), quiet=True,
             note='Two paragraphs replaced by a coverage timeline. It shows only which records exist. No flow values are drawn for the years before 2023, because none are known.'),
        dict(type='split', id='ambition', night=True, art='story', label='Why Earth Voice',
             heading='What the numbers miss, <em>people notice.</em>',
             body=['Satellites and sensors measure the planet. The people who walk its rivers, forests and shores see the rest.'],
             thirds=[
                 ('Why?', 'Decisions about nature need what is seen on the ground, not only what is measured from afar.', [('mission.html', 'The mission')]),
                 ('What?', 'One index of how habitable each territory remains, and one community that keeps it honest.', [('index-hub.html', 'The Index'), ('forum.html', 'The Forum')]),
                 ('How?', 'Public data, AI-assisted synthesis and validation by NGOs, under independent scientific oversight.', [('how-it-works.html', 'How it works')])],
             note='“What?” now has two entries, the Index and the Forum, on one site.'),
        dict(type='doors', id='doors', label='Start here', heading='Every place has people <em>who know it.</em>', items=[
            ('I am part of an NGO', 'How far could your <em>local knowledge</em> travel?', 'Bring your field evidence to the Forum.', 'forum.html', 'Meet the Forum', 'ngo'),
            ('I know a place well', 'What do you <em>remember</em> about it?', 'See how individual observations will count.', 'contribute.html', 'Share what you see', 'residents'),
            ('I use nature data', 'What do your figures <em>leave out?</em>', 'Put the Index alongside your risk tools.', 'who-its-for.html#deciders', 'Use cases', 'outlook'),
            ('I want to support this', 'What will we know <em>when the grant ends?</em>', INDEPENDENCE, 'join.html#sponsor', 'Ways to support', 'funders')],
             note='A fourth door brings back the residents’ path from V4 as a visible way in for individuals.'),
        dict(type='status', label='Where Earth Voice stands', heading='What exists today, <em>and what comes next.</em>', items=[
            ('Methodology', 'Nine pillars, three layers of evidence', 'live'),
            ('Aquitaine pilot', 'Illustrative, pending scientific validation', 'progress'),
            ('Forum and annual survey', 'Charter in draft, registration to follow', 'progress'),
            ('Proof of Concept', '15–20 countries, 250+ NGOs, 12 months', 'planned'),
            ('Individual observations', 'Storage and review rules to be agreed first', 'planned'),
            ('First annual report', 'At the end of the Proof of Concept', 'planned')]),
        dict(type='news', label='News and events', heading='Latest.', items=NEWS),
        dict(type='story', label='Earth Voice &nbsp;/&nbsp; Proof of Concept in preparation',
             heading='Giving nature <em>a voice.</em>',
             body=['Do you watch over a river, a forest, a coast or a city’s air? We would like to hear from you.'],
             cta=('join.html', 'Join us'), secondary=('contribute.html', 'Share what you see'),
             ),
    ])

PAGES['mission'] = dict(
    title='Mission', menu='Mission', question='Why?',
    brief='Explain why Earth Voice is needed and what it aims to achieve.',
    sections=[
        dict(type='lead', label='Mission', art='about',
             heading='Nature data alone <em>can’t see everything.</em>',
             body=['Earth Voice adds the structured knowledge of the people who observe ecosystems every day.']),
        dict(type='days', id='water', label='In practice &nbsp;/&nbsp; Lot-et-Garonne, November 2026',
             heading='Thirty days. <em>Three rivers.</em>',
             body=['Days in November when the flow was below the local crisis threshold.'],
             readings=[('Osse', 'Andiran', 14), ('Tolzac', 'Varès', 10), ('Baïse', 'Nérac', 7)], total=30,
             fine='Monthly totals from three gauges; the days were not necessarily consecutive. ' + PROVISIONAL,
             takeaway=('Fourteen days on the Osse.<br>Where did the fish go?',
                       'A gauge measures the water that passes. Whether fish could still reach a deeper pool upstream takes someone who knows the river.'),
             note='Redrawn: each bar is the number of days out of 30. The decorative curves and their disclaimer are gone. The source gives monthly totals only, so no individual dates are shown.'),
        dict(type='split', id='problem', art='edition', label='The problem', heading='A gap between the data <em>and the decisions.</em>',
             body=['Banks, companies and public authorities increasingly have to account for nature-related risks. The leading scientific references are not built to give them a comparable signal for one territory, every year.',
                   'NGOs on the ground often see degradation first. Their knowledge rarely reaches those decisions.']),
        dict(type='thirds', id='our-mission', label='Our mission', heading='Two commitments.', night=True, items=[
            ('Complete the data', 'Better-informed public and private decisions on nature-related risks.', None, None),
            ('Amplify nature stewards', 'Their evidence helps to preserve Earth habitability.', None, None)]),
        dict(type='definition', id='habitability', label='What we mean by habitability', text=HABITABILITY,
             note='One definition, used word for word on Mission, The Index and the FAQ. It now covers living species as well as people. DRAFT WORDING: to be confirmed by the methodology lead.'),
        dict(type='cards', id='rationale', label='Rationale', heading='Why <em>now.</em>', items=[
            ('Local knowledge is called for', 'IPBES (Values Assessment, 2022) and the TNFD LEAP guidance have highlighted the need for local and Indigenous knowledge.', None),
            ('Data has limits', 'It is often too coarse, too infrequent and hard to interpret locally.', None),
            ('One-off studies don’t compare', 'They are costly, and each uses its own yardstick.', None),
            ('Early signals come from the field', 'NGOs flagged Amazon logging fronts and Pacific coral bleaching before formal publication. The Proof of Concept will test this pattern systematically.', None)],
             routes=[('how-it-works.html', 'See how the Index works →'), ('who-its-for.html', 'Who it’s for →')],
             note='Wording rule: IPBES and the TNFD “highlighted the need”, never “recommend” or “endorse”. Early-signal cases still need approval for public use.'),
    ])

PAGES['index-hub'] = dict(
    title='The Index', menu='The Index', question='What?',
    brief='Describe what the Index measures, what it produces and where it stands.',
    sections=[
        dict(type='lead', label='The Earth Voice Index', art='outlook',
             heading='Habitability, measured <em>across nine pillars.</em>',
             body=[DESCRIPTION + '.']),
        dict(type='definition', id='habitability', label='What we mean by habitability', text=HABITABILITY),
        dict(type='pillars', id='pillars', label='What the Index measures', heading='Nine independent <em>pillars.</em>',
             body=['Seven follow the living and physical systems of the planet. Two more cover how a place is governed and how people relate to the nature around them.'],
             items=[('P1', 'Climatic Viability', 'Heat, humidity and rainfall that living systems can bear.', 'climate'),
                    ('P2', 'Atmospheric Quality', 'The air we breathe and the protection it gives.', 'air'),
                    ('P3', 'Water Availability & Quality', 'Rivers, aquifers and soil moisture, and how clean they are.', 'water'),
                    ('P4', 'Soil & Land Integrity', 'Living soil, erosion and sealing.', 'soil'),
                    ('P5', 'Living Systems Integrity', 'Species, intact ecosystems and the work they do.', 'living'),
                    ('P6', 'Chemical & Material Burden', 'From PFAS and pesticides to plastics.', 'chemical'),
                    ('P7', 'Marine Systems Integrity', 'Oceans and coasts, reefs and fish stocks.', 'marine'),
                    ('P8', 'Environmental Governance', 'Rules, enforcement and civil society’s say.', 'governance'),
                    ('P9', 'Relational Habitability', 'Access to nature and attachment to place.', 'relational')]),
        dict(type='profile', id='sample-profile', label='What a profile looks like &nbsp;/&nbsp; Aquitaine pilot', status='progress',
             heading='One region, <em>nine readings.</em>',
             body=['Two pillars raise high concern in Aquitaine. For most, the evidence is still thin, and the profile says so.'],
             levels=['Low', 'Moderate', 'High'],
             items=[('Climate', 'High', 'Moderate'), ('Air', 'Moderate', 'Moderate'), ('Fresh water', 'Moderate', 'Moderate'),
                    ('Soil and land', 'Moderate', 'Low'), ('Living systems', 'High', 'Low'), ('Chemical pollution', 'Moderate', 'Low'),
                    ('Marine', 'Moderate', 'Low'), ('Governance', 'Moderate', 'Low'), ('People and nature', 'Moderate', 'Low')],
             fine='Concern for the 12 months to December 2027. ' + PROVISIONAL + ' The published Index will use 0–100 scores.',
             cta=('aquitaine/outlook.html', 'Read the Aquitaine report ↗'),
             note='New. Ratings are taken unchanged from the Aquitaine pilot report (evidence cutoff 14 December 2026).'),
        dict(type='cards', id='outputs', label='What the Index produces', heading='Scores you can <em>compare and question.</em>', items=[
            ('Scores', '0–100 for each pillar, from region to nation to globe.', None),
            ('Profiles', 'All nine scores for one territory, read together.', None),
            ('Confidence levels', 'How firmly the evidence supports each score.', None),
            ('The data set', 'Published with the annual report.', 'planned')]),
        dict(type='statement', id='poc', label='The Proof of Concept', status='planned',
             heading='Twelve months <em>to prove it works.</em>',
             figures=[('15–20', 'countries'), ('250+', 'NGOs on the panel'), ('12', 'months'), ('1', 'annual report')],
             body=['It delivers the methodology handbook, the first global score and threat ranking, and a documented NGO panel.']),
        dict(type='statement', id='annual-report', label='The annual report', status='planned', tint=True,
             heading='One report, <em>every year.</em>',
             body=['Scores, territorial profiles, confidence levels and the data behind them, written for decision-makers, NGOs and the media.'],
             routes=[('how-it-works.html', 'How the Index is built →'), ('aquitaine/index.html', 'Explore the Aquitaine pilot ↗')]),
    ])

PAGES['how-it-works'] = dict(
    title='How it works', menu='How it works', question='How?',
    brief='Explain how scores are built, how NGOs take part and why the results can be trusted.',
    sections=[
        dict(type='lead', label='How it works', art='method',
             heading='Data, synthesis, <em>then the people who know the place.</em>',
             body=['Three layers of evidence build every score.']),
        dict(type='steps', id='layers', label='Three layers of evidence', heading='How a score <em>is built.</em>', step='Layer', items=[
            ('Public data, qualified', 'Gathered for each driver, then weighted by source, use and age.'),
            ('AI-assisted synthesis', 'AI agents draft a 0–100 baseline for each pillar, following the OECD/JRC handbook for composite indicators.'),
            ('NGO validation', 'NGOs confirm or contest the baseline, flag what it misses and add context.')],
             oversight='Throughout: independent oversight by an academic consortium.'),
        dict(type='aside', label='In practice &nbsp;/&nbsp; Illustrative',
             quote='The baseline says the stream is within its normal range. The people who fish it say it ran dry in September. The annual survey is where the two meet.'),
        dict(type='cards', id='methodology', label='Methodology', heading='Principles <em>we hold ourselves to.</em>', paper=True, items=[
            ('Comparable', 'One fixed architecture, across places and years.', None),
            ('Transparent', 'Published method, and a confidence level on every score.', None),
            ('Reproducible', 'Others can audit the result, input by input.', None),
            ('Independent', 'Academics settle the method. ' + INDEPENDENCE, None)],
             cta=(MAIL + 'Methodology%20summary', 'Request the methodology summary')),
        dict(type='split', id='forum', night=True, art='forum', label='The annual survey', status='progress',
             heading='One question.<br><em>Many ways of knowing.</em>',
             body=['Once a year, NGOs in the Earth Voice Forum see the baseline for their territory. They validate it, contest it or enrich it with field evidence.',
                   'Vetted participants, standard questions and anonymous aggregation keep advocacy out of the scores.'],
             cta=('forum.html', 'Meet the Forum')),
        dict(type='thirds', id='governance', label='Governance', heading='Independence <em>by design.</em>', plain=True, items=[
            ('The bureau', 'Sets the direction of the association.', None, None),
            ('The academic consortium', 'Guards the method. Its rulings are final.', None, None),
            ('The donor committee', 'Brings sponsors together. ' + INDEPENDENCE, None, None)],
             after=['After the Proof of Concept, a Scientific and Strategic Council will open governance to reference organisations and independent scientists.']),
    ])

PAGES['who-its-for'] = dict(
    title='Who it’s for', menu='Who it’s for', question='For whom?',
    brief='Show who builds the Index and who uses it.',
    sections=[
        dict(type='lead', label='Who it’s for', art='participate',
             heading='Some people build it. <em>Others decide with it.</em>',
             body=['Many do both. Find a question like yours.']),
        dict(type='usecases', id='contributors', label='Those who build it', heading='What you know <em>shapes the Index.</em>', items=[
            ('researchers', 'Researchers and academia', 'How should nature <em>be scored?</em>',
             'You help shape the method', 'Pillars, drivers, aggregation and bias treatment, all open to scientific challenge.',
             'You work with the results', 'Comparable data, renewed every year, with authorship and citation opportunities.',
             (MAIL + 'Research%20contribution', 'Contribute to the method →'), 'researchers'),
            ('ngos', 'NGOs and nature stewards', 'How far could your <em>local knowledge</em> travel?',
             'You validate the scores', 'Your field evidence confirms, contests or corrects the baseline.',
             'Your work is heard', 'By decision-makers, alongside other organisations.',
             ('forum.html', 'Meet the Forum →'), 'ngo'),
            ('residents', 'Individuals and civil society', 'What do you <em>remember</em> about this place?',
             'You notice change', 'The stream that ran dry, the birds that came back.',
             'It adds to the picture', 'A way to share observations is being prepared.',
             ('contribute.html', 'Share what you see →'), 'residents')],
             note='Researchers come first, as contributors to the method and then as users of the data. The V5 question “Where does the evidence end?” is removed. Audience profiles will be developed at the January workshop.'),
        dict(type='usecases', id='deciders', tint=True, label='Those who decide with it', heading='What brings <em>you here?</em>', items=[
            ('finance', 'Banks, investors and insurers', 'Which risks need <em>a closer look?</em>',
             'The need', 'Nature-related risk that portfolio data misses.',
             'How Earth Voice can help', 'Profiles and confidence levels that can feed TNFD-aligned risk assessment and CSRD reporting.',
             ('join.html#contact', 'Request a conversation →'), 'standard'),
            ('corporations', 'Corporations', 'What does your work <em>depend on?</em>',
             'The need', 'The state of nature where you source, operate and sell.',
             'How Earth Voice can help', 'A comparable view across sites and supply regions.',
             ('join.html#contact', 'Request a conversation →'), 'map'),
            ('authorities', 'Public authorities', 'Did the decision help <em>the place it was meant to?</em>',
             'The need', 'Knowing where pressure on nature is building.',
             'How Earth Voice can help', 'An independent yearly reading that complements national monitoring.',
             ('join.html#contact', 'Request a conversation →'), 'authorities'),
            ('funders', 'Foundations and funders', 'What will we know <em>when the grant ends?</em>',
             'The need', 'A credible public good for nature.',
             'How Earth Voice can help', 'An index you can fund without influencing. ' + INDEPENDENCE,
             ('join.html#sponsor', 'Ways to support →'), 'funders')],
             fine='These use cases are hypotheses, to be refined with users during the Proof of Concept.'),
    ])

PAGES['forum'] = dict(
    title='The Forum', menu='From “What?” on Home, How it works and the footer', question='What?',
    brief='Present the Earth Voice Forum as the community behind the Index. Source: Forum founding brief v1.1 and concept deck (December 2026), both drafts.',
    sections=[
        dict(type='lead', label='The Earth Voice Forum', art='forum',
             heading='The people closest to nature, <em>heard together.</em>',
             body=['The Forum is the community of NGOs, nature stewards and academics behind the Index.']),
        dict(type='thirds', id='role', label='What the Forum does', heading='One evidence base. <em>Many voices.</em>', night=True, items=[
            ('Contribute', 'Members bring field evidence to the Index through the annual survey.', None, None),
            ('Amplify', 'Members promote one another’s work, so small organisations are heard too.', None, None),
            ('Connect', 'Members meet the people whose decisions affect nature.', None, None)]),
        dict(type='ratio', id='why-together', label='Why work together', heading='Capacity <em>decides results.</em>',
             body=['Marine protected areas with enough staff had 2.9 times the ecological effect of those without.'],
             rows=[('Adequate staff capacity', 2.9, '2.9×'), ('Inadequate staff capacity', 1, '1×')],
             fine='Relative ecological effect. Source: <a href="https://doi.org/10.1038/nature21708">Gill et al., Nature, 2017</a>. The study covers protected areas, not networks like the Forum. That pooling skills and reach can help in the same way is our inference.',
             note='Figure from the Forum case study on cooperation. The caution about inference is the case study’s own.'),
        dict(type='cards', id='values', label='Values', heading='Five values, <em>each tied to a habit.</em>', items=[
            ('Reciprocity', 'Every member promotes the others.', None),
            ('Evidence', 'Contributions cite their sources and state their limits.', None),
            ('Independence', 'Members keep their own positions. ' + INDEPENDENCE, None),
            ('Inclusion', 'Large or small, every region has an equal place.', None),
            ('Openness', 'Sources are named and credit is given.', None)]),
        dict(type='thirds', id='members', label='Who can join', status='progress', heading='Three ways <em>to belong.</em>', plain=True, items=[
            ('Full members', 'Environmental NGOs, nature stewards, universities and research institutes. They contribute and vote.', None, None),
            ('Associate members', 'Individual academics, early-stage and grassroots groups. They contribute and take part.', None, None),
            ('Partners', 'Sponsors, funders and users of the Index. They engage, without a vote or any influence on scores.', None, None)]),
        dict(type='steps', id='joining', label='How joining will work', status='planned', heading='Four steps <em>to join.</em>', step='Step', items=[
            ('Apply', 'A short profile and a first proposed contribution.'),
            ('Review', 'An editorial council of NGOs and academics decides.'),
            ('Sign', 'Accept the charter and join an onboarding call.'),
            ('Contribute', 'Share first evidence and promote a fellow member.')],
             oversight='The charter is a draft, pending confirmation by the founding members and legal review.',
             cta=(MAIL + 'Join%20the%20Forum', 'Register your interest'),
             note='Charter figures (seats, quotas, deadlines, fees) are left out because the brief calls them proposed defaults.'),
    ])

PAGES['contribute'] = dict(
    title='Share what you see', menu='From Home, Join us and every closing band', question='How can I contribute as an individual?',
    brief='Explain how individuals and civil society will contribute observations. No submissions are collected yet.',
    sections=[
        dict(type='lead', label='Share what you see', status='planned', art='residents',
             heading='You remember <em>how it used to be.</em>',
             body=['The stream you crossed as a child. The path to the beach. You don’t need to be a scientist to notice that a place has changed.']),
        dict(type='thirds', id='what', label='What you could share', heading='Three kinds <em>of noticing.</em>', night=True, items=[
            ('Something you remember', 'How a place was, and roughly when.', None, None),
            ('Something you see today', 'A dry stream, a new nest, a felled hedge.', None, None),
            ('Something you follow', 'The same spot, visited again and again.', None, None)]),
        dict(type='steps', id='path', label='A proposal, not yet final', status='planned', heading='How an observation <em>would travel.</em>', step='Step', items=[
            ('You describe it', 'The place, the date and what you noticed.'),
            ('Someone checks it', 'It is reviewed and compared with other observations nearby.'),
            ('It points the way', 'It shows NGOs and researchers where to look more closely.')],
             oversight='NGO validation remains the basis of the published scores.'),
        dict(type='statement', id='not-yet', label='Where this stands', tint=True,
             heading='Not open <em>just yet.</em>',
             body=['First we need to settle how observations are stored, who reviews them and how contributors are protected. Until then, please keep your observations with you.'],
             cta=(MAIL + 'Tell%20me%20when%20observations%20open', 'Tell me when it opens'),
             note='Default for V6: explain the idea without live submissions. The team still has to decide on this, and on storage and moderation.'),
        dict(type='cards', id='start', label='Start today', heading='Keep a note <em>of one place.</em>', paper=True, items=[
            ('Choose a place', 'One you pass often is best.', None),
            ('Write the date', 'A dated note is worth far more than a memory.', None),
            ('Say what you saw', 'And what you did not see, if you expected it.', None),
            ('Go back', 'The second visit is what shows change.', None)]),
        dict(type='center', id='groups', label='Part of a group?', heading='Local associations <em>have a place in the Forum.</em>',
             body=['Grassroots and early-stage groups can take part as associate members.'], cta=('forum.html#members', 'See who can join'), quiet=True),
    ])

PAGES['join'] = dict(
    title='Join us', menu='Join us', question='How can I engage?',
    brief='Turn interest into action, then present the organisation.',
    sections=[
        dict(type='lead', label='Join us', art='support',
             heading='There is a place <em>for what you know.</em>',
             body=['Bring your evidence, your observations, your expertise or your support.']),
        dict(type='doors', id='ways', label='Ways to take part', heading='Where would <em>you start?</em>', items=[
            ('NGOs and nature stewards', 'What comes back <em>to your organisation?</em>', 'A hearing, visibility and peers.', 'forum.html', 'Join the Forum', 'ngo'),
            ('Individuals and civil society', 'What have you <em>noticed?</em>', 'See how your observations will count.', 'contribute.html', 'Share what you see', 'residents'),
            ('Researchers', 'How should nature <em>be scored?</em>', 'Help shape and challenge the method.', MAIL + 'Research%20contribution', 'Contribute to the method', 'researchers'),
            ('Sponsors', 'What will your support <em>make possible?</em>', 'Fund the Proof of Concept.', '#sponsor', 'Become a sponsor', 'funders')]),
        dict(type='statement', id='sponsor', label='Become a sponsor', night=True,
             heading='Support a public good <em>for nature.</em>',
             body=['Public and private institutions fund the Proof of Concept. Sponsors join the donor committee, get early access to results and contribute use cases.',
                   INDEPENDENCE + ' Partners will be listed here once disclosure has been approved.'],
             cta=(MAIL + 'Sponsorship%20meeting', 'Request a meeting')),
        dict(type='statement', id='who', label='Who we are', heading='The association.',
             body=['A Swiss non-profit association, with a French affiliate planned as its first local chapter. Its co-directors are Alicia Montoya and Rodolphe Bocquet.']),
        dict(type='team', id='team', label='Our team', heading='The founding team.', items=[
            ('Rodolphe Bocquet', 'Co-director · Project direction and methodology', 'Responsible investment, environmental finance and public policy.'),
            ('Alicia Montoya', 'Co-director · NGOs and partner engagement', 'Impact economist, thirteen years at Swiss Re.'),
            ('Anna Georgieva', 'Methodology and data analysis', 'Sustainable finance, index design and biodiversity metrics.'),
            ('Gavin Montgomery', 'Communications and media', 'Four decades in communications, including the WEF Global Risks Report.'),
            ('Guillaume Thomassin', 'AI and forecasting', 'Two-time founder building forecasting systems, with a background in geopolitical risk analysis.'),
            ('Vikas Mohan', 'Technology and product architecture', 'AI-enabled research systems and decision-support tools.'),
            ('Anne-Laure Felix', 'Legal and compliance', 'Financial-markets lawyer for funds and non-profits.'),
            ('Marie Buy', 'Circular economy and industry', 'Founder of Circe. Life cycle assessment, materials and industrial value chains.')],
             note='Bios shortened from V5. Each person to confirm their own.'),
        dict(type='statement', id='member', label='Become a member of the association', status='planned', tint=True,
             heading='Membership.', body=['Categories and how to apply will be published here.']),
        dict(type='contact', id='contact', label='Contact', heading='Get in touch.',
             items=[('General enquiries', 'General enquiry'), ('Research contribution', 'Research contribution'), ('Media', 'Media enquiry'), ('Propose a region', 'Propose a region'), ('Sponsorship', 'Sponsorship meeting')],
             body=['contact@earthvoiceindex.org']),
    ])

PAGES['news'] = dict(
    title='News and events', menu='News', question='Footer', footer=True,
    brief='Milestones, Forum activities, report launch.',
    sections=[
        dict(type='lead', label='News and events', art='edition', heading='News <em>and events.</em>', body=['Milestones, Forum activities and the report launch.']),
        dict(type='news', label='Latest', heading='Milestones.', items=NEWS),
    ])

PAGES['faq'] = dict(
    title='FAQ', menu='FAQ', question='Footer', footer=True,
    brief='A short public FAQ.',
    sections=[
        dict(type='lead', label='Frequently asked questions', art='standard', heading='Questions, <em>answered.</em>', body=['The ones we hear most often.']),
        dict(type='faq', label='FAQ', heading='Frequently asked.', items=[
            ('What does “habitability” mean?', HABITABILITY),
            ('Isn’t this already covered by existing indices?', 'The IUCN Red List, the Living Planet Index and the Planetary Boundaries are scientifically authoritative. They are not built to give a comparable signal for each territory, every year. Earth Voice is designed to fill that gap.'),
            ('How do you prevent advocacy bias?', 'Through a large panel (250+ NGOs), selection for field presence and technical credibility, standard questions, anonymous aggregation and independent academic oversight.'),
            ('Can sponsors influence the scores?', 'No. ' + INDEPENDENCE + ' The academic consortium’s rulings are final.'),
            ('Can I contribute as an individual?', 'Not yet. <a href="contribute.html">Share what you see</a> explains how we plan to make it possible.'),
            ('Are the Index and the Forum separate?', 'They are two parts of Earth Voice. The Index publishes the scores. The Forum is the community whose evidence helps to validate them.'),
            ('Which places does Earth Voice cover?', 'The Proof of Concept covers 15–20 countries. Regions will roll up into national, continental and global scores.'),
            ('How is Earth Voice funded?', 'Sponsors fund the Proof of Concept as a public good. ' + INDEPENDENCE)]),
    ])

PAGES['legal'] = dict(
    title='Legal notice and privacy', menu='Legal', question='Footer', footer=True, status='planned',
    brief='Legal notice, privacy policy and cookie policy.',
    sections=[
        dict(type='lead', label='Legal', art='map', heading='Legal notice, <em>privacy and cookies.</em>',
             body=['This preview does not collect personal data and sets no cookies. Contact links open an email in your own mail program.'],
             note='Full texts to come from legal advice before Forum registration opens.'),
    ])

GLOSSARY = [
    ('Earth Voice', 'The umbrella brand. The Index and the Forum are its parts.'),
    ('Earth Voice Index (EVI)', 'The annual index of Earth habitability.'),
    ('Habitability', HABITABILITY),
    ('The Forum', 'The community of NGOs, nature stewards and academics behind the Index.'),
    ('The association', 'The Swiss non-profit association that runs Earth Voice. Avoid “NGO” for Earth Voice itself.'),
    ('Nature stewards', 'Organisations and people who observe and protect ecosystems on the ground.'),
    ('The annual survey', 'The yearly questionnaire through which NGOs validate and enrich the scores.'),
    ('The NGO panel', 'The vetted NGOs whose survey responses feed the Index (250+ in the Proof of Concept).'),
    ('Proof of Concept (PoC)', 'The first 12-month phase. Never “MVP”.'),
]

DECISIONS = [
    ('Individual contributions', 'Default, not confirmed: a page explains the idea; nothing can be submitted yet.'),
    ('One site or several', 'Default, not confirmed: one site for the Index and the Forum.'),
    ('Definition of habitability', 'Draft wording, to be confirmed by the methodology lead.'),
    ('Brand name', 'Kept from V5: Earth Voice is the umbrella. The Forum brief proposes “Earth Voice Index” or EVI only.'),
    ('Image rule', 'Aerial photographs show real places. Field-guide line drawings explain ideas. The two painted plates now appear only in the Aquitaine microsite.'),
    ('Social links', 'LinkedIn, Bluesky and Substack icons sit in the footer, marked “opening soon”. They become links once the accounts exist.'),
]

CHANGES = [
    'Home opens with the mission: “One planet. Millions of observers.”',
    '“What?” leads to the Index and to a new Forum page.',
    'Charts replace text: records of the stream, days below threshold, the Aquitaine profile and staff capacity.',
    'Researchers are presented first as contributors to the method.',
    'One definition of habitability, covering all living species.',
    'A new page explains how individuals will contribute.',
    'Join us is a button on every page, and nearly every page closes with ways to take part.',
    'Text is shorter throughout, and one image rule applies to the main site.',
    'The footer has social icons drawn in the site’s line style, and a low-impact note backed by measured page weights.',
]
