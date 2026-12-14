window.eviPilot = {
  "reports": [
    {
      "id": "climate",
      "name": "Climate",
      "concern": "High",
      "outlook": "High",
      "confidence": "Moderate",
      "summary": "Repeated heat exposure, extensive climate-sensitive crop production, and flood-related service disruptions make substantial harm credible. Recovery and response capacity vary by place.",
      "detail_url": "brief.html#climate"
    },
    {
      "id": "fresh-water",
      "name": "Fresh Water",
      "concern": "Moderate",
      "outlook": "Moderate",
      "confidence": "Moderate",
      "summary": "Some small waterways crossed crisis-flow thresholds and groundwater recovery was uneven. Water-supply buffers protected some users, while ecological outcomes remain less well measured.",
      "detail_url": "brief.html#fresh-water"
    },
    {
      "id": "soil-and-land",
      "name": "Soil and Land",
      "concern": "Moderate",
      "outlook": "Moderate",
      "confidence": "Low",
      "summary": "Large fires damaged productive forest and dry heat impaired crops. The persistence of soil disturbance and failure of vegetation to recover remain uncertain.",
      "detail_url": "brief.html#soil-and-land"
    },
    {
      "id": "living-systems",
      "name": "Living Systems",
      "concern": "High",
      "outlook": "High",
      "confidence": "Low",
      "summary": "Weak returns of older migratory fish across several Adour rivers raise concern about reproduction. Passage and recruitment vary by species, river, and life stage.",
      "detail_url": "brief.html#living-systems"
    },
    {
      "id": "chemical",
      "name": "Chemical Pollution",
      "concern": "Moderate",
      "outlook": "Moderate",
      "confidence": "Low",
      "summary": "Local contamination and targeted precautions warrant follow-up. Current exposure across the region and the effectiveness of recent corrective controls remain uncertain.",
      "detail_url": "brief.html#chemical"
    },
    {
      "id": "marine",
      "name": "Marine",
      "concern": "Moderate",
      "outlook": "Moderate",
      "confidence": "Low",
      "summary": "High young-oyster mortality at monitored Arcachon parks warrants follow-up. Impacts on commercial stocks and comparable current conditions in several southern units remain uncertain.",
      "detail_url": "brief.html#marine"
    },
    {
      "id": "air",
      "name": "Air",
      "concern": "Moderate",
      "outlook": "Moderate",
      "confidence": "Moderate",
      "summary": "Wildfire smoke caused very high short-lived particle levels at monitored locations. The reach of exposure near the fires and chronic local industrial exposure are less certain.",
      "detail_url": "brief.html#air"
    },
    {
      "id": "governance",
      "name": "Governance",
      "concern": "Moderate",
      "outlook": "Moderate",
      "confidence": "Low",
      "summary": "Authorities mobilized emergency response and took regulatory action. Evidence on the reach and verified completion of corrective measures remains uneven.",
      "detail_url": "brief.html#governance"
    }
  ],
  "dependencies": [
    {
      "dependency_id": "AQ-X01",
      "originating_pillar": "climate",
      "connected_pillars": [
        "fresh-water",
        "soil-and-land"
      ],
      "pathway": "Warm and dry weather can prolong moisture deficit and reduce low-flow recovery.",
      "evidence_status": "Climate and water stress observed; attribution at individual gauges remains plausible.",
      "geography": "South of the Garonne and selected Lot-et-Garonne gauges. Dordogne rainfall response differed.",
      "evidence_ids": [
        "CL-Q04",
        "FW-Q02"
      ],
      "next_test": "Compare winter–spring soil moisture and validated flows at paired northern and southern sites."
    },
    {
      "dependency_id": "AQ-X02",
      "originating_pillar": "climate",
      "connected_pillars": [
        "living-systems",
        "air",
        "soil-and-land"
      ],
      "pathway": "Extreme heat and dry vegetation increase fire-conducive conditions. The 2026 fire disturbances produced both ground damage and short-lived air episodes.",
      "evidence_status": "Fire footprints and air episodes documented. Climate attribution and biological recovery remain open.",
      "geography": "Gironde and Landes, with downwind and site footprints recorded separately.",
      "evidence_ids": [
        "CL-Q03",
        "SL-Q01",
        "AI-L01"
      ],
      "next_test": "Align fire chronology and burned polygons with pollutant estimates and field vegetation or soil response."
    },
    {
      "dependency_id": "AQ-X03",
      "originating_pillar": "soil-and-land",
      "connected_pillars": [
        "fresh-water",
        "marine"
      ],
      "pathway": "Changes in land cover, abstractions and rainfall likely influence Leyre flow into Arcachon Bay.",
      "evidence_status": "Contrasting branches observed; relative contribution of canopy loss and other drivers, and downstream marine effect, are unverified.",
      "geography": "Leyre catchment, Gironde/Landes, receiving Arcachon Bay.",
      "evidence_ids": [
        "SL-L03"
      ],
      "next_test": "Compare matched tributaries and rainfall, then test whether inflow changes coincide with bay measures."
    },
    {
      "dependency_id": "AQ-X04",
      "originating_pillar": "fresh-water",
      "connected_pillars": [
        "living-systems"
      ],
      "pathway": "Persistent summer low flows and heat can reduce migration windows and habitat availability, with taxon-specific passage responses.",
      "evidence_status": "Observed low flows and differing passage at fish stations. The Isle–Dronne restriction order provides separate catchment context. Coincident low flow and passage leave causal attribution and stock size unresolved.",
      "geography": "Tuilières and Mauzac on the Dordogne. Golfech outside former Aquitaine is a comparator on the separate connected Garonne corridor.",
      "evidence_ids": [
        "LS-Q01",
        "FW-Q05"
      ],
      "next_test": "Use matched operating periods, temperature, flows and passage at the same stations."
    },
    {
      "dependency_id": "AQ-X05",
      "originating_pillar": "climate",
      "connected_pillars": [
        "fresh-water",
        "governance"
      ],
      "pathway": "Flooding can disrupt access and freshwater services over a different footprint than seasonal drought.",
      "evidence_status": "Flood and service disruption observed in February 2026; future recurrence is an inference.",
      "geography": "Garonne/Marmande in Lot-et-Garonne and observed departmental response.",
      "evidence_ids": [
        "CL-Q06",
        "FW-Q07",
        "CL-L03"
      ],
      "next_test": "Track documented interruption and restoration during comparable flood events."
    },
    {
      "dependency_id": "AQ-X06",
      "originating_pillar": "fresh-water",
      "connected_pillars": [
        "governance"
      ],
      "pathway": "Flow restrictions and alternative supply protect some uses while residual ecological stress can persist.",
      "evidence_status": "Local threshold breaches and orders observed; monitoring or order presence alone does not establish compliance or ecological protection.",
      "geography": "Lot-et-Garonne and Gironde supply comparator.",
      "evidence_ids": [
        "FW-Q02",
        "FW-Q04"
      ],
      "next_test": "Match dated orders and follow-up records to later gauge, ecological and water-supply outcomes."
    },
    {
      "dependency_id": "AQ-X07",
      "originating_pillar": "chemical",
      "connected_pillars": [
        "fresh-water",
        "marine"
      ],
      "pathway": "Historic cadmium from the upstream Lot can be transported through freshwater to lower Gironde biota.",
      "evidence_status": "Historic pathway attributed by Ifremer. The oyster sentinel signal persists through 2024. Current upstream release and sediment remobilization remain unresolved.",
      "geography": "Riou-Mort/Lot outside former Aquitaine to La Fosse lower Gironde oyster sentinel.",
      "evidence_ids": [
        "MA-Q04"
      ],
      "next_test": "Compare matched upstream dissolved and particulate cadmium, sediment trends and down-estuary biota."
    },
    {
      "dependency_id": "AQ-X08",
      "originating_pillar": "governance",
      "connected_pillars": [
        "chemical",
        "air"
      ],
      "pathway": "Operation and corrective closure at an industrial source affect exposure controls.",
      "evidence_status": "Dated inspections, operator-reported treatment bypass, and formal notice documented. The order signed 17 November and published 10 December requires transmission of design/sizing documentation and the N12 certificate before 31 December 2026. Closure and chronic exposure need separate evidence. The Chemical dossier includes later November SO₂ and nuisance observations than the Air report’s nuisance example. The operator bulletin relays a site-specific SO₂ reading and records nuisance reports with limited geographic and temporal coverage. Exposure needs separate evidence.",
      "geography": "Arkema Lacq establishment and surrounding Lacq basin, Pyrénées-Atlantiques.",
      "evidence_ids": [
        "GO-L06",
        "GO-L07",
        "GO-Q07",
        "AI-Q05",
        "AI-L05",
        "GO-L08",
        "CH-Q07"
      ],
      "next_test": "Check closure and bypass records against measured concentrations and location of ambient peaks."
    },
    {
      "dependency_id": "AQ-X09",
      "originating_pillar": "fresh-water",
      "connected_pillars": [
        "marine",
        "climate"
      ],
      "pathway": "Low river flow, summer heat and estuarine mixing can coincide with reduced dissolved oxygen in tidal habitats.",
      "evidence_status": "Low oxygen measured at two tidal stations in 2025. A comparable 2026 series linked to flow and heat is missing.",
      "geography": "Tidal Garonne at Bordeaux and tidal Dordogne at Libourne.",
      "evidence_ids": [
        "MA-Q05",
        "FW-Q02",
        "CL-Q04"
      ],
      "next_test": "Compare concurrent MAGEST oxygen, tides, temperature and discharge across stations in summer 2027."
    }
  ],
  "monitoring": [
    {
      "node_id": "AQ-N01",
      "name": "Gironde heat and care continuity",
      "parent_pillar": "climate",
      "connected_pillars": [
        "governance",
        "air"
      ],
      "location": "Gironde, including evacuation and clinic-service areas",
      "recurring_question": "During sustained heat, can exposed residents still access urgent care?",
      "check_frequency": "Each orange or red heat alert",
      "potential_evidence": [
        "Santé publique France regional heat and health bulletin",
        "Gironde prefecture evacuation notices",
        "Local service notices"
      ],
      "escalation_trigger": "Evacuation or clinic closure overlaps an orange/red heat alert. Check substitute care access.",
      "pilot_evidence_ids": [
        "CL-L02"
      ],
      "status": "Proposed - EVI validation required"
    },
    {
      "node_id": "AQ-N02",
      "name": "Milieu stream flow and refuges",
      "parent_pillar": "fresh-water",
      "connected_pillars": [
        "living-systems",
        "climate"
      ],
      "location": "Milieu stream at Audenge, Gironde; Salles on the Leyre as a separate-catchment comparator",
      "recurring_question": "When does surface flow first stop at the Milieu, and does a repeat visit confirm absent visible flow or a dry bed?",
      "check_frequency": "Monthly April–June, with a repeat visit after any reported loss of visible flow",
      "potential_evidence": [
        "OFB ONDE",
        "Parc naturel régional des Landes de Gascogne",
        "SAGE Leyre and Salles gauge"
      ],
      "escalation_trigger": "A repeat visit confirms the April–June loss of visible flow or a dry bed.",
      "pilot_evidence_ids": [
        "FW-L02"
      ],
      "status": "Proposed - EVI validation required"
    },
    {
      "node_id": "AQ-N03",
      "name": "Sainte-Hélène forest soil recovery",
      "parent_pillar": "soil-and-land",
      "connected_pillars": [
        "climate",
        "fresh-water",
        "living-systems"
      ],
      "location": "Sainte-Hélène communal forest, Gironde",
      "recurring_question": "Does surface cover re-establish on repeat-disturbed forest ground or do erosion features persist?",
      "check_frequency": "After material winter and spring rainfall, at repeat plots",
      "potential_evidence": [
        "ONF",
        "Communes Forestières field visits"
      ],
      "escalation_trigger": "Two comparable post-rain visits show recurring rills or failed ground cover establishment.",
      "pilot_evidence_ids": [
        "SL-Q03"
      ],
      "status": "Proposed - EVI validation required"
    },
    {
      "node_id": "AQ-N04",
      "name": "Adour network spawning returns and recruitment",
      "parent_pillar": "living-systems",
      "connected_pillars": [
        "fresh-water",
        "climate"
      ],
      "location": "Masseys, Charritte and Artix in the Adour network, with matched Dordogne comparator",
      "recurring_question": "Are returns of older migratory fish and juvenile recruitment recovering on matched springs?",
      "check_frequency": "Each spring Migradour release with matched MIGADO checks where available",
      "potential_evidence": [
        "Migradour passage and juvenile monitoring",
        "MIGADO matched passage records",
        "Confirmed spawning access or habitat assessments"
      ],
      "escalation_trigger": "Material loss of spawning bottleneck access or continuing older-fish and juvenile deficits on comparable records.",
      "pilot_evidence_ids": [
        "LS-Q02",
        "LS-Q01"
      ],
      "status": "Proposed - EVI validation required"
    },
    {
      "node_id": "AQ-N05",
      "name": "Izon groundwater and receiving waters",
      "parent_pillar": "chemical",
      "connected_pillars": [
        "fresh-water",
        "governance"
      ],
      "location": "Former IPAQ site, Izon, Gironde, and downstream/down-gradient receptors",
      "recurring_question": "Do contaminants decline after the remediation phase at paired receptor stations?",
      "check_frequency": "Monthly review through June, subject to source sampling cadence",
      "potential_evidence": [
        "Gironde prefecture remediation updates",
        "Rainfall and paired shallow-well/downstream results",
        "ARS municipal data interpreted separately"
      ],
      "escalation_trigger": "Two comparable rises or an expansion of the formal precaution area.",
      "pilot_evidence_ids": [
        "CH-L01"
      ],
      "status": "Proposed - EVI validation required"
    },
    {
      "node_id": "AQ-N06",
      "name": "Arcachon post-rain shellfish microbiology",
      "parent_pillar": "marine",
      "connected_pillars": [
        "fresh-water",
        "governance"
      ],
      "location": "La Touze and Herbe, Arcachon Bay, Gironde",
      "recurring_question": "Are post-rain microbiological alerts becoming more frequent or geographically widespread?",
      "check_frequency": "Weekly review through the June checkpoint, matching microbiology with rain and incident dates.",
      "potential_evidence": [
        "Ifremer REMI alerts and indicator results",
        "Signed closure/reopening orders",
        "Rainfall, wastewater incidents, direct pathogen tests where available"
      ],
      "escalation_trigger": "Two successive weekly alerts at one station or alerts at both after one rainfall event.",
      "pilot_evidence_ids": [
        "MA-Q03"
      ],
      "status": "Proposed - EVI validation required"
    },
    {
      "node_id": "AQ-N07",
      "name": "Lacq ambient peaks and nuisance reports",
      "parent_pillar": "air",
      "connected_pillars": [
        "chemical",
        "governance"
      ],
      "location": "Lacq and Maslacq, Pyrénées-Atlantiques",
      "recurring_question": "Do repeat downwind complaints align with independently measured peaks?",
      "check_frequency": "Monthly, with event follow-up after a suspected cluster",
      "potential_evidence": [
        "Atmo Nouvelle-Aquitaine station measurements",
        "UniversLacq odor bulletins",
        "Local wind and exposure data"
      ],
      "escalation_trigger": "Repeated downwind complaint clusters coincide with independent peaks or relevant compounds are repeatedly unsampled.",
      "pilot_evidence_ids": [
        "AI-Q05",
        "AI-L04",
        "AI-L07"
      ],
      "status": "Proposed - EVI validation required"
    },
    {
      "node_id": "AQ-N08",
      "name": "Le Porge protection and return",
      "parent_pillar": "governance",
      "connected_pillars": [
        "climate",
        "soil-and-land"
      ],
      "location": "Le Porge, Gironde",
      "recurring_question": "Do forest-edge protection and return arrangements reach practical implementation before the next high-risk season?",
      "check_frequency": "Monthly until the June reassessment, then each cycle if unresolved",
      "potential_evidence": [
        "Le Porge council and works records",
        "Intercommunal and prefectural records",
        "Available DFCI and SDIS documentation"
      ],
      "escalation_trigger": "No funded timetable at the June checkpoint or corroborated persistent permit delay. Verify protection in service to revise or close the follow-up.",
      "pilot_evidence_ids": [
        "GO-L03"
      ],
      "status": "Proposed - EVI validation required"
    }
  ],
  "evidence": {
    "AI-L01": {
      "source_title": "Incendies en Gironde et dans les Landes : suivi de la qualité de l’air",
      "source_url": "https://www.atmo-nouvelleaquitaine.org/actualite/incendies-en-gironde-et-dans-les-landes-suivi-de-la-qualite-de-lair"
    },
    "AI-L04": {
      "source_title": "Bulletin d’information Nuisances et odeurs N°311",
      "source_url": "https://www.universlacq.fr/bulletin-hebdomadaire/?b=311"
    },
    "AI-L05": {
      "source_title": "Étude écologique de morbidité autour du bassin industriel de Lacq (Pyrénées-Atlantiques). Période 2010-2023",
      "source_url": "https://inpes.santepubliquefrance.fr/regions-et-territoires/nouvelle-aquitaine/enquetesetudes/etude-ecologique-de-morbidite-autour-du-bassin-industriel-de-lacq-pyrenees-atlantiques-periode-2010"
    },
    "AI-L07": {
      "source_title": "Bulletin d’information Nuisances N°313",
      "source_url": "https://www.universlacq.fr/bulletin-hebdomadaire/?b=313"
    },
    "AI-Q05": {
      "source_title": "Mesures de composés soufrés par analyseur de sulfure d’hydrogène (H2S) dans le bassin de Lacq (64) - Bilan 2025",
      "source_url": "https://www.atmo-nouvelleaquitaine.org/sites/nouvelleaquitaine/files/medias/documents/2026-06/RapportAtmoNA_IND_INT_24_108_H2S_bassin_Lacq_2025_VersionFinale_20260609.pdf"
    },
    "CH-L01": {
      "source_title": "Réhabilitation de l’ancien site industriel IPAQ à Izon : une quatrième réunion publique pour faire le point sur l’avancement des travaux et des mesures de précaution",
      "source_url": "https://www.gironde.gouv.fr/Actualites/Communiques-de-presse/Communiques-de-presse-2026/Juillet-2026/Rehabilitation-de-l-ancien-site-industriel-IPAQ-a-Izon-une-quatrieme-reunion-publique-pour-faire-l/%28theme%29/8"
    },
    "CH-Q07": {
      "source_title": "Bulletin d’information Nuisances n°315",
      "source_url": "https://www.universlacq.fr/bulletin-hebdomadaire/?b=315"
    },
    "CL-L02": {
      "source_title": "Canicule et santé en Nouvelle-Aquitaine. Bulletin du 5 août 2026.",
      "source_url": "https://www.santepubliquefrance.fr/regions-et-territoires/nouvelle-aquitaine/bulletin-regional/canicule-et-sante-en-nouvelle-aquitaine-bulletin-du-5-aout-2026"
    },
    "CL-L03": {
      "source_title": "Crues et tempêtes de février 2026 — Dossier de presse, session extraordinaire du 6 mars 2026",
      "source_url": "https://www.lotetgaronne.fr/fileadmin/cru-1769607006/mediatheque/Lot-et-Garonne/01-Documents/Espace-presse/Dossier_de_presse/Mars_2026/DP-SESSION-URGENCE-6MARS2026.pdf"
    },
    "CL-Q03": {
      "source_title": "Bilan climatique de l’été 2026 (juin-juillet-août)",
      "source_url": "https://meteofrance.com/presse/bilan-climatique-de-lete-2026-juin-juillet-aout"
    },
    "CL-Q04": {
      "source_title": "Bulletin de situation hydrologique — Novembre 2026",
      "source_url": "https://meteofrance.fr/sites/default/files/files/editorial/bsh_eau_sol_202612.pdf"
    },
    "CL-Q06": {
      "source_title": "Bilan climatique de l’année 2026, année la plus chaude jamais enregistrée en France",
      "source_url": "https://meteofrance.com/actualites/bilan-climatique-de-lannee-2026-annee-la-plus-chaude-jamais-enregistree-en-france"
    },
    "FW-L02": {
      "source_title": "Situation hydrologique dans le PNR des Landes de Gascogne – 12 octobre 2026",
      "source_url": "https://www.parc-landes-de-gascogne.fr/comprendre/nos-actualites/situation-hydrologique-dans-le-pnr-des-landes-de-gascogne-12-octobre-2026"
    },
    "FW-Q02": {
      "source_title": "Situation hydrologique en Nouvelle-Aquitaine n°44 – Novembre 2026",
      "source_url": "https://biodiversite-nouvelle-aquitaine.fr/wp-content/uploads/2026/12/2026-11_BSHNA-44_Nov-2026.pdf"
    },
    "FW-Q04": {
      "source_title": "2026, retour sur un été hors du commun",
      "source_url": "https://www.smegreg.org/2026-ete-hors-norme/"
    },
    "FW-Q05": {
      "source_title": "ÉTIAGE – Relèvement partiel des mesures de restrictions pour les prélèvements dans le milieu naturel",
      "source_url": "https://www.dordogne.gouv.fr/publications/espace-presse/communiques-de-presse-2026/etiage-relevement-partiel-des-mesures-de-restrictions-pour-les-prelevements-dans-le-milieu-naturel"
    },
    "FW-Q07": {
      "source_title": "Informations relatives aux crues et vents violents en Lot-et-Garonne – MAJ 13/02 à 10h00",
      "source_url": "https://www.lot-et-garonne.gouv.fr/Publications/Salle-de-presse/Communiques-de-presse/2026/Informations-relatives-aux-crues-et-vents-violents-en-Lot-et-Garonne-MAJ-13-02-a-10h00"
    },
    "GO-L03": {
      "source_title": "Le Porge, commune pilote d’un nouveau dispositif engagé pour un territoire résilient face au risque incendie",
      "source_url": "https://www.mairie-le-porge.com/post/le-porge-commune-pilote-d-un-nouveau-dispositif-engag%C3%A9-pour-un-territoire-r%C3%A9silient-face-au-risque"
    },
    "GO-L06": {
      "source_title": "Rapport de l’Inspection des installations classées, ARKEMA Lacq, visite du 05/03/2026",
      "source_url": "https://www.georisques.gouv.fr/webappReport/ws/installations/inspection/ngSKQs1b1OH2a5PO6pJJlIaqpiMEWpFC"
    },
    "GO-L07": {
      "source_title": "Rapport de l’Inspection des installations classées, ARKEMA Lacq, visite du 18/09/2026",
      "source_url": "https://www.georisques.gouv.fr/webappReport/ws/installations/inspection/bUzQZ0aqJaCEON2SUZ7WogujwNB15PvS"
    },
    "GO-L08": {
      "source_title": "Arrêté préfectoral 5103/2026/111 — Arkema Lacq",
      "source_url": "https://www.georisques.gouv.fr/webappReport/ws/installations/document/qreLjNeIDaIWJ5hXH0TEBGcux0G78GAr"
    },
    "GO-Q07": {
      "source_title": "Rapport de l’Inspection des installations classées — Visite d’inspection du 18/09/2026 — Arkema Lacq",
      "source_url": "https://www.georisques.gouv.fr/webappReport/ws/installations/inspection/bUzQZ0aqJaCEON2SUZ7WogujwNB15PvS"
    },
    "LS-Q01": {
      "source_title": "Bulletin d’info 2026 n°14 stations de contrôle Garonne-Dordogne",
      "source_url": "https://www.migado.fr/wp-content/uploads/2026/11/Bulletin_info_14_2026_migrations.pdf"
    },
    "LS-Q02": {
      "source_title": "Stations de contrôle : bilan de l’année 2025",
      "source_url": "https://www.migradour.com/stations-de-controle-bilan-de-lannee-2025/"
    },
    "MA-Q03": {
      "source_title": "Évaluation de la qualité des zones de production conchylicole – Département de la Gironde – Période 2023–2025",
      "source_url": "https://www.siba-bassin-arcachon.fr/sites/default/files/2026-05/2026_ifremer_qualite_zones_conchylicoles_gironde.pdf"
    },
    "MA-Q04": {
      "source_title": "Qualité du Milieu Marin Littoral. Bulletin de la surveillance 2024. Départements de la Gironde, des Landes et des Pyrénées atlantiques",
      "source_url": "https://www.siba-bassin-arcachon.fr/sites/default/files/2025-10/2025_ifremer_qualite_milieu_marin2024.pdf#page=81"
    },
    "MA-Q05": {
      "source_title": "MAGEST: Rapport scientifique sur les données 2025",
      "source_url": "https://epoc-umr.fr/en/publications-en/?cdm-publications-page=11"
    },
    "SL-L03": {
      "source_title": "Situation hydrologique dans le PNR des Landes de Gascogne – 12 octobre 2026",
      "source_url": "https://www.parc-landes-de-gascogne.fr/comprendre/nos-actualites/situation-hydrologique-dans-le-pnr-des-landes-de-gascogne-12-octobre-2026"
    },
    "SL-Q01": {
      "source_title": "Incendies de forêt : l’ONF dresse le bilan pour l'année 2026",
      "source_url": "https://www.onf.fr/onf/%2B/2e14::incendies-de-lete-2026-lonf-dresse-le-bilan.html"
    },
    "SL-Q03": {
      "source_title": "Incendies de 2026 : quels enjeux pour les forêts et les communes ?",
      "source_url": "https://communesforestieres-nouvelleaquitaine.org/incendies-de-2026-quels-enjeux-pour-les-forets-et-les-communes/"
    }
  },
  "cutoff": "2026-12-14",
  "reassessment": "2027-06-14",
  "perspectives": {
    "NGO leaders": {
      "introduction": "Use the summaries to identify observations that could change a judgment. The prompts point to places and outcomes where local knowledge can help.",
      "prompts": {
        "climate": "Where did prolonged heat prevent access to cooling or care?",
        "fresh-water": "Which refuges stayed wet or connected as nearby streams lost flow?",
        "soil-and-land": "Where did forest or ground cover fail to re-establish after fire or flooding?",
        "living-systems": "Where have juvenile fish or access to spawning habitat changed?",
        "chemical": "Which dated observations could clarify how contamination moves away from a known local source?",
        "marine": "Which named oyster-growing sites experienced losses, and which cohorts were affected?",
        "air": "Where did respiratory symptoms or smoke exposure persist after the main plume cleared?",
        "governance": "Who remained outside warning, return, or rehousing arrangements and for how long?"
      }
    },
    "EVI staff": {
      "introduction": "Use the June outlook and confidence to decide which risks call for closer monitoring or a focused inquiry.",
      "prompts": {
        "climate": "Check spring soil moisture, crop establishment, and tested care-access backups.",
        "fresh-water": "Compare recharge and local visible flow with seasonal benchmarks before irrigation demand rises.",
        "soil-and-land": "Track whether recurring erosion or failed establishment limits recovery after winter rain.",
        "living-systems": "Prioritize comparable older-fish returns and juvenile evidence in the Adour corridor.",
        "chemical": "Seek follow-up exposure measurements where precautions or remediation are already in place.",
        "marine": "Track new-cohort survival and repeated post-rain shellfish alerts.",
        "air": "Compare future smoke episodes with monitoring coverage and reported respiratory demand.",
        "governance": "Check whether documented plans and regulatory notices lead to verified corrective action."
      }
    },
    "Regional authorities": {
      "introduction": "Start with the affected functions and the checks that would clarify the reach of protective measures.",
      "prompts": {
        "climate": "Test continuity of cooling access, care services, and road crossings under comparable stress.",
        "fresh-water": "Review where supply contingencies and flow support are available, along with ecological outcomes downstream.",
        "soil-and-land": "Check whether forest recovery and runoff controls are working at repeat-disturbed sites.",
        "living-systems": "Verify access to critical migration and spawning reaches and the timing of flow support.",
        "chemical": "Follow up on exposure precautions and verify corrective controls using independent measurements.",
        "marine": "Compare water-quality responses and continuity of shellfish harvest under comparable rainfall.",
        "air": "Review near-source monitoring and warning coverage for people most exposed during smoke episodes.",
        "governance": "Check documented corrective closure, funded prevention works, and continuity during a comparable event."
      }
    },
    "Researchers": {
      "introduction": "Start with the largest measurement gaps. Comparable sampling, periods, and geography are especially important where confidence is Low.",
      "prompts": {
        "climate": "Link heat and soil-moisture measures to observed service or crop outcomes at the same scale.",
        "fresh-water": "Match gauge levels and observations of visible flow with biological measures and utility records.",
        "soil-and-land": "Use repeat plots and comparable runoff observations to test soil and vegetation recovery.",
        "living-systems": "Match passage windows, operating status, and life stages before comparing years or rivers.",
        "chemical": "Compare equivalent sample matrices and sampling periods, and report applicable thresholds separately.",
        "marine": "Compare like-for-like cohorts, station coverage, and the objectives of each monitoring network.",
        "air": "Compare hourly and daily concentrations separately and check how coverage affects exposure inference.",
        "governance": "Distinguish documented actions from independently verified implementation and outcomes."
      }
    }
  }
};
