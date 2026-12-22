window.GATE_APP_DATA = window.GATE_APP_DATA || {};
window.GATE_APP_DATA.mocks = window.GATE_APP_DATA.mocks || [];

window.GATE_APP_DATA.mocks.push(
  // ==================== DRILL 1: GENERAL APTITUDE ====================
  {
    id: 'mock-drill-ga',
    title: 'Commute Sprint 1: General Aptitude (GA)',
    subtitle: '10 Qs • 15 Marks • 18 Min — Verbal, Quant, Logic & Spatial Speed Drill',
    category: 'Sectional Drill',
    durationMinutes: 18,
    totalMarks: 15,
    questions: [
      {
        id: 'd-ga-01',
        section: 'GA',
        topicId: 'ga-verbal',
        revisitLabel: 'GA.1 • Analogy Pairs',
        type: 'MCQ',
        marks: 1,
        question: 'Blueprint : Building :: Score : ______',
        options: ['Symphony', 'Stadium', 'Sculpture', 'Goal'],
        answer: 0,
        explanation: 'A blueprint is the coded graphic plan from which a building is executed; a musical score is the notation from which a symphony is performed.'
      },
      {
        id: 'd-ga-02',
        section: 'GA',
        topicId: 'ga-verbal',
        revisitLabel: 'GA.1 • Adverb Placement & Tense',
        type: 'MCQ',
        marks: 1,
        question: 'Which sentence is grammatically CORRECT?',
        options: [
          'Scarcely the architect had entered the site when the rain began.',
          'The architect scarcely could review the tender documents.',
          'The architect could scarcely believe how rapidly the vault collapsed.',
          'It is me who designed the pavilion.'
        ],
        answer: 2,
        explanation: 'Adverb "scarcely" sits between modal "could" and main verb "believe". "It is I who..." is proper nominative case, and inversion after leading "Scarcely" requires "Scarcely had the architect...".'
      },
      {
        id: 'd-ga-03',
        section: 'GA',
        topicId: 'ga-analytical-spatial',
        revisitLabel: 'GA.3 • Clock Angle Formula',
        type: 'MCQ',
        marks: 1,
        question: 'What is the smaller angle between the hour hand and the minute hand of a clock at 03:30?',
        options: ['60°', '75°', '90°', '82.5°'],
        answer: 1,
        explanation: 'Angle = |30H − 5.5M| = |30(3) − 5.5(30)| = |90 − 165| = 75°.'
      },
      {
        id: 'd-ga-04',
        section: 'GA',
        topicId: 'ga-quant',
        revisitLabel: 'GA.2 • Pipes & Rates',
        type: 'MCQ',
        marks: 1,
        question: 'Overhead tank inlet pipe A fills the tank in 12 minutes and pipe B fills it in 24 minutes. If both pipes open together, how many minutes will it take to fill the empty tank?',
        options: ['6', '8', '9', '10'],
        answer: 1,
        explanation: 'Combined rate = 1/12 + 1/24 = 3/24 = 1/8 tank per minute ⇒ 8 minutes.'
      },
      {
        id: 'd-ga-05',
        section: 'GA',
        topicId: 'ga-verbal',
        revisitLabel: 'GA.1 • Strict Passage Inference',
        type: 'MCQ',
        marks: 1,
        question: 'Passage: "No vernacular adobe house in this desert valley survived the 2020 flood intact, whereas several stone-plinth structures suffered only minor plaster damage."\nWhich statement MUST be true?',
        options: [
          'Every stone building is completely floodproof.',
          'All adobe structures in the valley suffered damage during the 2020 flood.',
          'No stone-plinth structure suffered any damage.',
          'Adobe cannot be used anywhere in the world.'
        ],
        answer: 1,
        explanation: '"No vernacular adobe house survived intact" strictly implies all adobe houses in the valley suffered damage.'
      },
      {
        id: 'd-ga-06',
        section: 'GA',
        topicId: 'ga-quant',
        revisitLabel: 'GA.2 • Infinite Geometric Series',
        type: 'NAT',
        marks: 2,
        unit: 'sum',
        answerRange: [4.5, 4.5],
        exactAnswer: 4.5,
        question: 'The sum of the infinite series 3 + 1 + 1/3 + 1/9 + 1/27 + ... is ______ (in decimal).',
        explanation: 'First term a = 3, common ratio r = 1/3. S∞ = a / (1 − r) = 3 / (2/3) = 4.5.'
      },
      {
        id: 'd-ga-07',
        section: 'GA',
        topicId: 'ga-quant',
        revisitLabel: 'GA.2 • Digit Factorization',
        type: 'MCQ',
        marks: 2,
        question: 'The product of the three digits of a three-digit positive integer is 105. What is the sum of its digits?',
        options: ['13', '15', '17', '19'],
        answer: 1,
        explanation: '105 = 3 × 5 × 7 (unique prime single-digit factors). Sum = 3 + 5 + 7 = 15.'
      },
      {
        id: 'd-ga-08',
        section: 'GA',
        topicId: 'ga-analytical-spatial',
        revisitLabel: 'GA.3 • Planar Graph Coloring',
        type: 'MCQ',
        marks: 2,
        question: 'A circular central plaza is surrounded symmetrically by a ring of 5 triangular pavilion zones, each sharing a wall with the central plaza and its two ring neighbors. What is the minimum number of colors needed so no two edge-adjacent zones share a color?',
        svgDiagram: '<svg viewBox="0 0 180 140" class="q-svg" role="img" aria-label="Central circle surrounded by 5 ring sectors"><circle cx="90" cy="70" r="56" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="90" cy="70" r="22" fill="rgba(29,78,216,0.15)" stroke="#1d4ed8" stroke-width="2"/><line x1="90" y1="48" x2="90" y2="14" stroke="currentColor" stroke-width="1.5"/><line x1="111" y1="63" x2="143" y2="53" stroke="currentColor" stroke-width="1.5"/><line x1="103" y1="88" x2="123" y2="115" stroke="currentColor" stroke-width="1.5"/><line x1="77" y1="88" x2="57" y2="115" stroke="currentColor" stroke-width="1.5"/><line x1="69" y1="63" x2="37" y2="53" stroke="currentColor" stroke-width="1.5"/><text x="80" y="74" fill="#1d4ed8" font-size="10" font-weight="700">Hub</text></svg>',
        options: ['2', '3', '4', '5'],
        answer: 2,
        explanation: 'This forms an odd-wheel graph (W₅). The central hub touches all 5 outer sectors (needs 1 exclusive color), and the 5-sector odd cycle requires 3 alternating colors ⇒ 1 + 3 = 4 colors.'
      },
      {
        id: 'd-ga-09',
        section: 'GA',
        topicId: 'ga-quant',
        revisitLabel: 'GA.2 • Combinations & Divisibility',
        type: 'MCQ',
        marks: 2,
        question: 'How many distinct 3-digit numbers can be formed using the digits {1, 2, 4, 5} without repetition such that the number is EVEN?',
        options: ['6', '12', '18', '24'],
        answer: 1,
        explanation: 'Units digit must be even ({2, 4} → 2 choices). Remaining 2 positions can be filled in 3 × 2 = 6 ways. Total = 2 × 6 = 12.'
      },
      {
        id: 'd-ga-10',
        section: 'GA',
        topicId: 'ga-analytical-spatial',
        revisitLabel: 'GA.3 • Spatial Cube Cuts',
        type: 'MCQ',
        marks: 2,
        question: 'A regular tetrahedron is sliced by a plane parallel to two opposite (skew) edges. What is the resulting cross-sectional shape?',
        options: ['Equilateral triangle', 'Rectangle (or square at mid-height)', 'Pentagon', 'Circle'],
        answer: 1,
        explanation: 'A cutting plane parallel to two perpendicular skew edges of a regular tetrahedron cuts the remaining four edges in parallel pairs at 90°, forming a rectangle (specifically a square halfway).'
      }
    ]
  },

  // ==================== DRILL 2: DESIGN, GRAPHICS, UNIVERSAL DESIGN & NBC ====================
  {
    id: 'mock-drill-design-nbc',
    title: 'Commute Sprint 2: Graphics, Universal Design & NBC',
    subtitle: '10 Qs • 15 Marks • 18 Min — Part A.1 & A.2 Core Rules',
    category: 'Sectional Drill',
    durationMinutes: 18,
    totalMarks: 15,
    questions: [
      {
        id: 'd-dn-01',
        section: 'Part A',
        topicId: 'a1-graphics-composition',
        revisitLabel: 'A.1a • Engineering Curves',
        type: 'MCQ',
        marks: 1,
        question: 'The curve traced by the free end of a taut inextensible string as it unwinds from a stationary circular cylinder is called:',
        options: ['Cycloid', 'Involute', 'Epicycloid', 'Parabola'],
        answer: 1,
        explanation: 'An Involute is traced by a point on a taut string unwinding from a base polygon or circle (widely used in gear tooth profiles).'
      },
      {
        id: 'd-dn-02',
        section: 'Part A',
        topicId: 'a1-graphics-composition',
        revisitLabel: 'A.1a • Color Theory',
        type: 'MCQ',
        marks: 1,
        question: 'In Munsell color notation, the attribute that denotes the purity or saturation measured radially outward from the neutral grey vertical axis is:',
        options: ['Hue', 'Value', 'Chroma', 'Luminance'],
        answer: 2,
        explanation: 'Chroma measures radial distance from neutral grey (color intensity/purity). Hue is angular; Value is vertical lightness.'
      },
      {
        id: 'd-dn-03',
        section: 'Part A',
        topicId: 'a1-anthropometrics-codes',
        revisitLabel: 'A.1b • Fire Safety Travel Distance',
        type: 'MCQ',
        marks: 1,
        question: 'Per NBC 2016 fire safety norms for Assembly and Institutional buildings, the maximum dead-end corridor travel distance to an exit is:',
        options: ['3 m', '6 m', '15 m', '22.5 m'],
        answer: 1,
        explanation: 'Dead-end corridor length in Assembly and Institutional buildings is strictly capped at 6 m in NBC 2016 Part 4.'
      },
      {
        id: 'd-dn-04',
        section: 'Part A',
        topicId: 'a2-practice-structures',
        revisitLabel: 'A.2b • CoA Legal Terms',
        type: 'MCQ',
        marks: 1,
        question: 'In contract administration, the legal terms "Invoke" and "Revoke" with reference to a bank guarantee mean respectively:',
        options: [
          'Cancel and Enforce',
          'Enforce/Call upon and Cancel/Withdraw',
          'Extend and Renew',
          'Arbitrate and Settle'
        ],
        answer: 1,
        explanation: '"Invoke" means exercising/enforcing a guarantee or clause; "Revoke" means formally cancelling or withdrawing it.'
      },
      {
        id: 'd-dn-05',
        section: 'Part A',
        topicId: 'a1-graphics-composition',
        revisitLabel: 'A.1a • BIM & Interoperability',
        type: 'MCQ',
        marks: 1,
        question: 'Which BIM dimension adds Life-Cycle Facility Operation & Maintenance management data to the 3D/4D/5D/6D building model?',
        options: ['4D BIM', '5D BIM', '7D BIM', '2D CAD'],
        answer: 2,
        explanation: '4D = Schedule/Time, 5D = Cost, 6D = Sustainability/Energy, 7D = Facility Management & Lifecycle Maintenance.'
      },
      {
        id: 'd-dn-06',
        section: 'Part A',
        topicId: 'a1-graphics-composition',
        revisitLabel: 'A.1a • Area Scale Calculation',
        type: 'NAT',
        marks: 2,
        unit: 'scale 1:X',
        answerRange: [500, 500],
        exactAnswer: 500,
        question: 'An exhibition hall floor area of 450 m² appears as 18 cm² on a presentation drawing. The linear scale of the drawing is 1 : ______.',
        explanation: '450 m² = 4,500,000 cm². Area scale = 18 / 4,500,000 = 1 / 250,000. Linear scale = 1 : √250,000 = 1 : 500.'
      },
      {
        id: 'd-dn-07',
        section: 'Part A',
        topicId: 'a1-graphics-composition',
        revisitLabel: 'A.1a • Perspective Geometry',
        type: 'NAT',
        marks: 2,
        unit: 'cm',
        answerRange: [24, 24],
        exactAnswer: 24,
        question: 'A 36 cm vertical rod stands on the ground plane behind a Picture Plane (PP). The Station Point (SP) is 24 cm in front of the rod, and PP lies between SP and the rod at 16 cm from SP. The perspective height of the rod on PP is ______ cm.',
        explanation: 'By similar triangles: h\' = 36 × (16 / 24) = 24.0 cm.'
      },
      {
        id: 'd-dn-08',
        section: 'Part A',
        topicId: 'a1-anthropometrics-codes',
        revisitLabel: 'A.1b • Ramp & Landing Geometry',
        type: 'NAT',
        marks: 2,
        unit: 'm',
        answerRange: [19.45, 19.55],
        exactAnswer: 19.5,
        question: 'A barrier-free ramp of slope 1:12 bridges a 1500 mm vertical level change. Intermediate 1.5 m level landings are inserted after every 9.0 m of sloped run. Total straight horizontal length including intermediate landing(s) is ______ m.',
        explanation: 'Sloped run = 1.5 m × 12 = 18.0 m. Since a landing is placed after the first 9.0 m (and the remaining 9.0 m reaches the upper level landing), 1 intermediate landing of 1.5 m is required. Total = 18.0 + 1.5 = 19.5 m.'
      },
      {
        id: 'd-dn-09',
        section: 'Part A',
        topicId: 'a2-project-mgmt',
        revisitLabel: 'A.2a • CPM Network Floats (MSQ)',
        type: 'MSQ',
        marks: 2,
        question: 'Which of the following statements regarding CPM project networks are ALWAYS true?',
        options: [
          'Every activity on a critical path has Total Float equal to zero (when project target equals earliest completion).',
          'Free Float of an activity can never exceed its Total Float.',
          'Interfering Float equals Total Float minus Free Float.',
          'Critical path represents the shortest possible path from start to finish.'
        ],
        answer: [0, 1, 2],
        explanation: 'Critical path is the LONGEST duration path with TF = 0; FF ≤ TF always; and Interfering Float = TF − FF = Head Slack.'
      },
      {
        id: 'd-dn-10',
        section: 'Part A',
        topicId: 'a2-practice-structures',
        revisitLabel: 'A.2b • Seismic Irregularities (Match)',
        type: 'MCQ',
        marks: 2,
        question: 'Match seismic defects in Group-I with structural consequences in Group-II:\n\nGroup-I: (P) Soft storey | (Q) Floating column | (R) Short column | (S) Inadequate seismic gap\nGroup-II: (1) Pounding | (2) High shear stress concentration | (3) Load path discontinuity | (4) Excessive lateral drift at ground level',
        options: [
          'P-4, Q-3, R-2, S-1',
          'P-3, Q-4, R-2, S-1',
          'P-4, Q-2, R-3, S-1',
          'P-2, Q-3, R-4, S-1'
        ],
        answer: 0,
        explanation: 'Soft storey → ground drift concentration (P-4); Floating column → load path discontinuity (Q-3); Short column → high shear stress concentration (R-2); Narrow gap → pounding (S-1).'
      }
    ]
  },

  // ==================== DRILL 3: URBAN DESIGN, PLANNING, HOUSING & VALUATION ====================
  {
    id: 'mock-drill-urban-plan',
    title: 'Commute Sprint 3: Urban Design, Planning & Valuation',
    subtitle: '10 Qs • 15 Marks • 18 Min — Part A.4, A.5 & A.6 Drill',
    category: 'Sectional Drill',
    durationMinutes: 18,
    totalMarks: 15,
    questions: [
      {
        id: 'd-up-01',
        section: 'Part A',
        topicId: 'a4-urban-design-conservation',
        revisitLabel: 'A.4a • Urban Form Concepts',
        type: 'MCQ',
        marks: 1,
        question: 'Which term describes the socio-economic process wherein higher-income households displace lower-income residents in a historic neighborhood, raising property values and rents?',
        options: ['Suburbanization', 'Gentrification', 'Conurbation', 'Filtering down'],
        answer: 1,
        explanation: 'Gentrification involves reinvestment and influx of wealthier residents/businesses that drive up real estate prices and displace lower-income originals.'
      },
      {
        id: 'd-up-02',
        section: 'Part A',
        topicId: 'a5-planning-process',
        revisitLabel: 'A.5 • Regional Growth Theory',
        type: 'MCQ',
        marks: 1,
        question: 'The regional economic planning concept of "Growth Pole" was originally formulated in 1955 by:',
        options: ['Walter Christaller', 'François Perroux', 'Johann von Thünen', 'August Lösch'],
        answer: 1,
        explanation: 'French economist François Perroux introduced Growth Pole theory, describing how propulsive industries trigger polarized regional economic growth.'
      },
      {
        id: 'd-up-03',
        section: 'Part A',
        topicId: 'a5-planning-process',
        revisitLabel: 'A.5 • Census Urban Definitions',
        type: 'MCQ',
        marks: 1,
        question: 'According to the Census of India, a settlement having a Municipality, Municipal Corporation, Cantonment Board, or Notified Town Area Committee is classified as a:',
        options: ['Census Town', 'Statutory Town', 'Out Growth', 'Metropolitan Fringe'],
        answer: 1,
        explanation: 'A Statutory Town is defined purely by municipal legal status (Corporation, Municipality, Cantonment Board), whereas a Census Town is declared based on ≥5,000 pop, ≥400/km² density, and ≥75% male non-agricultural workers.'
      },
      {
        id: 'd-up-04',
        section: 'Part A',
        topicId: 'a4-urban-design-conservation',
        revisitLabel: 'A.4a • Plaza Enclosure Ratios',
        type: 'MCQ',
        marks: 1,
        question: 'If an enclosed square courtyard has perimeter building height H = 15 m and open courtyard width D = 15 m, the vertical threshold enclosure angle is:',
        options: ['26.6°', '30.0°', '45.0°', '60.0°'],
        answer: 2,
        explanation: 'θ = arctan(H / D) = arctan(15 / 15) = arctan(1) = 45.0° (tight/full enclosure).'
      },
      {
        id: 'd-up-05',
        section: 'Part A',
        topicId: 'a6-housing-valuation',
        revisitLabel: 'A.6 • Urban Fiscal Tools',
        type: 'MCQ',
        marks: 1,
        question: 'Permitting developers additional Floor Area Ratio (FAR) above the base FAR in exchange for a monetary fee or public plaza/affordable housing is termed:',
        options: ['Distress levy', 'Incentive zoning / Purchasable FAR', 'Octroi duty', 'Scrap surcharge'],
        answer: 1,
        explanation: 'Incentive zoning (or Purchasable FAR / Floor Area Incentive Tax) grants bonus floor area in return for fiscal revenue or public amenities.'
      },
      {
        id: 'd-up-06',
        section: 'Part A',
        topicId: 'a6-housing-valuation',
        revisitLabel: 'A.6 • FAR & Ground Coverage Math',
        type: 'NAT',
        marks: 2,
        unit: 'floors',
        answerRange: [5, 5],
        exactAnswer: 5,
        question: 'A residential plot measures 30 m × 20 m. Maximum permissible FAR is 2.5 and maximum ground coverage is 50%. Assuming identical floor plates, how many storeys can be constructed?',
        explanation: 'Number of identical floors = FAR / Ground Coverage = 2.5 / 0.50 = 5 floors (1500 m² built / 300 m² footprint).'
      },
      {
        id: 'd-up-07',
        section: 'Part A',
        topicId: 'a6-housing-valuation',
        revisitLabel: 'A.6 • Plotted Land Pricing',
        type: 'NAT',
        marks: 2,
        unit: 'Million INR/ha',
        answerRange: [500, 500],
        exactAnswer: 500,
        question: 'A 10-hectare plotted residential layout yields 50% net saleable plotted area after roads and parks. If land & infrastructure cost is INR 200 million per gross hectare and the developer requires a 25% profit margin on cost, the selling price per net saleable hectare is ______ million INR.',
        explanation: 'Total cost = 10 × 200 = 2000 M. Target revenue = 2000 × 1.25 = 2500 M. Saleable area = 0.50 × 10 = 5 ha. Selling price = 2500 / 5 = 500 Million INR/ha.'
      },
      {
        id: 'd-up-08',
        section: 'Part A',
        topicId: 'a4-urban-design-conservation',
        revisitLabel: 'A.4a • Heritage Charters (MSQ)',
        type: 'MSQ',
        marks: 2,
        question: 'Which of the following conservation charter pairings are CORRECT?',
        options: [
          'Venice Charter (1964) → Monuments and Sites (led to ICOMOS)',
          'Florence Charter (1981) → Historic Gardens',
          'Washington Charter (1987) → Historic Towns and Urban Areas',
          'Burra Charter → Purely underwater shipwrecks'
        ],
        answer: [0, 1, 2],
        explanation: 'Venice (monuments/sites), Florence (historic gardens), and Washington (historic towns) are accurate. Burra Charter covers places of cultural significance (Australia ICOMOS).'
      },
      {
        id: 'd-up-09',
        section: 'Part A',
        topicId: 'a5-planning-process',
        revisitLabel: 'A.5 • Urban Models & Authors (Match)',
        type: 'MCQ',
        marks: 2,
        question: 'Match planning concepts in Group-I with proponents in Group-II:\n\nGroup-I: (P) Multiple Nuclei Model | (Q) Law of Primate City | (R) Lowry Metropolis Model | (S) Rank-Size Rule\nGroup-II: (1) George Zipf | (2) Ira S. Lowry | (3) Mark Jefferson | (4) Harris & Ullman | (5) Ernest Burgess',
        options: [
          'P-4, Q-3, R-2, S-1',
          'P-5, Q-3, R-2, S-1',
          'P-4, Q-2, R-3, S-1',
          'P-4, Q-3, R-1, S-2'
        ],
        answer: 0,
        explanation: 'Multiple Nuclei = Harris & Ullman (P-4); Primate City = Mark Jefferson (Q-3); Metropolis Spatial Interaction = Lowry (R-2); Rank-Size Rule = George Zipf (S-1).'
      },
      {
        id: 'd-up-10',
        section: 'Part A',
        topicId: 'a4-landscape-site',
        revisitLabel: 'A.4b • Landscape Elements (MSQ)',
        type: 'MSQ',
        marks: 2,
        question: 'Which of the following practices support Water-Sensitive Urban Design (WSUD) on a site?',
        options: [
          'Vegetated bioswales conveying and infiltrating stormwater',
          'Turf block permeable pavers in overflow parking bays',
          'Xeriscaping with native drought-tolerant flora',
          'Replacing all topsoil with impermeable concrete aprons'
        ],
        answer: [0, 1, 2],
        explanation: 'Bioswales, permeable turf pavers, and xeriscaping minimize irrigation and promote infiltration; sealing topsoil increases peak runoff.'
      }
    ]
  },

  // ==================== DRILL 4: HISTORY, MATERIALS & STRUCTURES ====================
  {
    id: 'mock-drill-hist-struct',
    title: 'Commute Sprint 4: History, Materials & Structures',
    subtitle: '10 Qs • 15 Marks • 18 Min — Part B1.1 & B1.2 Drill',
    category: 'Sectional Drill',
    durationMinutes: 18,
    totalMarks: 15,
    questions: [
      {
        id: 'd-hs-01',
        section: 'Part B1',
        topicId: 'b1-history-indian-modern',
        revisitLabel: 'B1.1b • Odisha & Bengal Temples',
        type: 'MCQ',
        marks: 1,
        question: 'The Shyama-Rai Temple at Bishnupur, West Bengal (1643 CE), celebrated for rich narrative terracotta plaques, is a classic example of a:',
        options: ['Kalinga Rekha Deul', 'Pancha-ratna terracotta temple', 'Dravida Vimana', 'Chola rock-cut cave'],
        answer: 1,
        explanation: 'Shyama-Rai Temple features five curved Bengali chala towers (central octagonal + 4 corner pavilions) = Pancha-ratna terracotta architecture.'
      },
      {
        id: 'd-hs-02',
        section: 'Part B1',
        topicId: 'b1-history-world',
        revisitLabel: 'B1.1a • Gothic Vaulting Mechanics',
        type: 'MCQ',
        marks: 1,
        question: 'In High Gothic cathedrals, the external masonry arched strut carrying lateral roof-vault thrust across the lower side aisles to an outer buttress pier is the:',
        options: ['Pendentive', 'Squinch', 'Flying buttress', 'Tympanum'],
        answer: 2,
        explanation: 'Flying buttresses carry outward vault thrust overhead outside the nave wall, allowing tall clerestory stained glass.'
      },
      {
        id: 'd-hs-03',
        section: 'Part B1',
        topicId: 'b1-materials-construction',
        revisitLabel: 'B1.2a • Building Stones',
        type: 'MCQ',
        marks: 1,
        question: 'Which of the following building stones is a FOLIATED metamorphic rock formed from shale/mudstone?',
        options: ['Granite', 'Sandstone', 'Slate', 'Basalt'],
        answer: 2,
        explanation: 'Slate is a fine-grained foliated metamorphic rock that splits cleanly along flat cleavage planes (ideal for roofing slates and damp proofing).'
      },
      {
        id: 'd-hs-04',
        section: 'Part B1',
        topicId: 'b1-materials-construction',
        revisitLabel: 'B1.2a • Timber Seasoning & Fungi',
        type: 'MCQ',
        marks: 1,
        question: 'Which timber defect is caused specifically by fungal attack in damp, poorly ventilated conditions rather than seasoning shrinkage?',
        options: ['Cup shake', 'Star shake', 'Dry rot', 'Heart shake'],
        answer: 2,
        explanation: 'Dry rot and wet rot are fungal decay defects; shakes (cup, star, heart, radial) are mechanical splits along growth rings/rays.'
      },
      {
        id: 'd-hs-05',
        section: 'Part B1',
        topicId: 'b1-structural-systems',
        revisitLabel: 'B1.2b • Tensegrity & Shells',
        type: 'MCQ',
        marks: 1,
        question: 'Which structural concept coined by Buckminster Fuller and Kenneth Snelson relies on discontinuous compression struts suspended inside a continuous net of tension cables?',
        options: ['Tensegrity', 'Post-tensioned waffle', 'Moment frame', 'Space grid'],
        answer: 0,
        explanation: 'Tensegrity ("tensional integrity") maintains 3D stability through isolated compression bars floating within a continuous self-stressed tension network.'
      },
      {
        id: 'd-hs-06',
        section: 'Part B1',
        topicId: 'b1-structural-systems',
        revisitLabel: 'B1.2b • Simply Supported Beam Moment',
        type: 'NAT',
        marks: 2,
        unit: 'kN·m',
        answerRange: [32, 32],
        exactAnswer: 32,
        question: 'A simply supported beam of span 6 m carries a single concentrated point load of 24 kN at 2 m from the left support. What is the maximum bending moment in the beam (in kN·m)?',
        explanation: 'a = 2 m, b = 4 m, L = 6 m. M_max = (P · a · b) / L = (24 × 2 × 4) / 6 = 192 / 6 = 32 kN·m.'
      },
      {
        id: 'd-hs-07',
        section: 'Part B1',
        topicId: 'b1-structural-systems',
        revisitLabel: 'B1.2b • Masonry Eccentricity Limit',
        type: 'NAT',
        marks: 2,
        unit: 'mm',
        answerRange: [150, 150],
        exactAnswer: 150,
        question: 'A solid rectangular brick pier has a width of 900 mm. Under combined axial and lateral load, assuming zero tensile capacity, the maximum eccentricity (in mm) before tension cracking begins is ______.',
        explanation: 'By middle-third rule, e_max = B / 6 = 900 / 6 = 150 mm.'
      },
      {
        id: 'd-hs-08',
        section: 'Part B1',
        topicId: 'b1-structural-systems',
        revisitLabel: 'B1.2b • Column Footing Sizing',
        type: 'NAT',
        marks: 2,
        unit: 'm',
        answerRange: [2, 2],
        exactAnswer: 2,
        question: 'An isolated square RCC footing carries a column load of 240 kN. Using a factor of safety of 1.5 and safe soil bearing capacity of 90 kN/m², the required side length of the square footing is ______ m.',
        explanation: 'Factored design load = 240 × 1.5 = 360 kN. Required area = 360 / 90 = 4.0 m². Square side = √4.0 = 2.0 m.'
      },
      {
        id: 'd-hs-09',
        section: 'Part B1',
        topicId: 'b1-history-indian-modern',
        revisitLabel: 'B1.1b • Modern Quotes & Architects (Match)',
        type: 'MCQ',
        marks: 2,
        question: 'Match the famous architectural statements in Group-I with the architects in Group-II:\n\nGroup-I: (P) "Less is more" | (Q) "Ornament and Crime" | (R) "Form ever follows function" | (S) "A house is a machine for living in"\nGroup-II: (1) Le Corbusier | (2) Louis Sullivan | (3) Adolf Loos | (4) Ludwig Mies van der Rohe | (5) Antoni Gaudí',
        options: [
          'P-4, Q-3, R-2, S-1',
          'P-3, Q-4, R-2, S-1',
          'P-4, Q-2, R-3, S-1',
          'P-1, Q-3, R-2, S-4'
        ],
        answer: 0,
        explanation: 'Mies ("Less is more", P-4); Adolf Loos ("Ornament and Crime", Q-3); Louis Sullivan ("Form ever follows function", R-2); Le Corbusier ("A house is a machine for living in", S-1).'
      },
      {
        id: 'd-hs-10',
        section: 'Part B1',
        topicId: 'b1-materials-construction',
        revisitLabel: 'B1.2a • Concrete & Mortar Testing (MSQ)',
        type: 'MSQ',
        marks: 2,
        question: 'Which of the following statements regarding concrete and masonry materials are TRUE?',
        options: [
          'Aluminium powder reacts with cement alkali to produce lightweight Aerated Cement Concrete (AAC).',
          'Schmidt Rebound Hammer provides a non-destructive estimate of hardened concrete compressive strength.',
          'Oxalic acid is specified by CPWD for cleaning polished marble flooring.',
          'Vicat apparatus measures the abrasion resistance of coarse aggregate.'
        ],
        answer: [0, 1, 2],
        explanation: 'Aluminium gas generation makes AAC, Rebound Hammer estimates compressive strength, and Oxalic acid cleans marble. Vicat tests cement consistency and setting time (Los Angeles machine tests aggregate abrasion).'
      }
    ]
  },

  // ==================== DRILL 5: CLIMATOLOGY, SERVICES, ACOUSTICS & SUSTAINABILITY ====================
  {
    id: 'mock-drill-services-env',
    title: 'Commute Sprint 5: Climatology, Services & Green Ratings',
    subtitle: '10 Qs • 15 Marks • 18 Min — Part A.3, A.7 & B1.3 Drill',
    category: 'Sectional Drill',
    durationMinutes: 18,
    totalMarks: 15,
    questions: [
      {
        id: 'd-se-01',
        section: 'Part B1',
        topicId: 'b1-services-sustainability',
        revisitLabel: 'B1.3 • Thermal Units',
        type: 'MCQ',
        marks: 1,
        question: 'The SI unit of thermal transmittance (U-value) of a wall assembly is:',
        options: ['W / (m · K)', 'W / (m² · K)', 'm² · K / W', 'J / (kg · K)'],
        answer: 1,
        explanation: 'Thermal conductivity k has unit W/(m·K); Thermal transmittance U-value has unit W/(m²·K); Thermal resistance R-value is m²·K/W.'
      },
      {
        id: 'd-se-02',
        section: 'Part B1',
        topicId: 'b1-services-sustainability',
        revisitLabel: 'B1.3 • Bioclimatic Chart',
        type: 'MCQ',
        marks: 1,
        question: 'Victor Olgyay\'s Bioclimatic Chart plots the human comfort zone primarily against Dry-Bulb Temperature (vertical axis) and ______ (horizontal axis):',
        options: ['Wind speed', 'Relative Humidity', 'Solar altitude', 'Mean Radiant Temperature'],
        answer: 1,
        explanation: 'Olgyay\'s Bioclimatic Chart plots Dry-Bulb Temperature (°C) on the Y-axis versus Relative Humidity (%) on the X-axis, showing comfort extensions via wind and shading.'
      },
      {
        id: 'd-se-03',
        section: 'Part B1',
        topicId: 'b1-services-sustainability',
        revisitLabel: 'B1.3 • Room Acoustic Metrics',
        type: 'MCQ',
        marks: 1,
        question: 'The Noise Reduction Coefficient (NRC) of an acoustic ceiling tile is computed as the arithmetic mean of its sound absorption coefficients at:',
        options: [
          '125, 250, 500, 1000 Hz',
          '250, 500, 1000, 2000 Hz',
          '500, 1000, 2000, 4000 Hz',
          '63, 125, 250, 500 Hz'
        ],
        answer: 1,
        explanation: 'NRC averages sound absorption coefficients across the four primary speech-range octave bands: 250 Hz, 500 Hz, 1000 Hz, and 2000 Hz (rounded to nearest 0.05).'
      },
      {
        id: 'd-se-04',
        section: 'Part B1',
        topicId: 'b1-services-sustainability',
        revisitLabel: 'B1.3 • Daylight Factor',
        type: 'MCQ',
        marks: 1,
        question: 'In daylighting design, the three additive components of the Daylight Factor (DF) at an indoor reference point are:',
        options: [
          'Direct Sun Component + Glare Factor + Albedo',
          'Sky Component (SC) + Externally Reflected Component (ERC) + Internally Reflected Component (IRC)',
          'Solar Heat Gain + Visible Transmittance + U-Value',
          'Ambient Component + Task Component + Accent Component'
        ],
        answer: 1,
        explanation: 'DF = SC + ERC + IRC (measured under an overcast CIE standard sky, excluding direct sunlight).'
      },
      {
        id: 'd-se-05',
        section: 'Part A',
        topicId: 'a7-services-transport',
        revisitLabel: 'A.7 • Sanitary Landfill & SWM',
        type: 'MCQ',
        marks: 1,
        question: 'Which engineering layer is installed at the base of a modern municipal sanitary landfill specifically to intercept leachate and protect groundwater?',
        options: ['Perforated brick filter', 'Impermeable HDPE geomembrane liner', 'Porous gravel mulch', 'Bituminous carpet'],
        answer: 1,
        explanation: 'HDPE (High-Density Polyethylene) geomembrane liners paired with compacted clay block contaminated leachate from migrating into underlying aquifers.'
      },
      {
        id: 'd-se-06',
        section: 'Part B1',
        topicId: 'b1-services-sustainability',
        revisitLabel: 'B1.3 • Lighting Power Density',
        type: 'NAT',
        marks: 2,
        unit: 'W/m²',
        answerRange: [6, 6],
        exactAnswer: 6,
        question: 'An architecture design studio requires an average illuminance of 450 lux using LED luminaires with system luminous efficacy of 75 lm/W. Neglecting maintenance/utilization losses, the Lighting Power Density (LPD) is ______ W/m².',
        explanation: 'LPD = Illuminance / Efficacy = 450 / 75 = 6.0 W/m².'
      },
      {
        id: 'd-se-07',
        section: 'Part B1',
        topicId: 'b1-services-sustainability',
        revisitLabel: 'B1.3 • Supplementary Lighting',
        type: 'NAT',
        marks: 2,
        unit: 'Lux',
        answerRange: [160, 160],
        exactAnswer: 160,
        question: 'An office desk requires 400 Lux total illumination. With a Daylight Factor of 3.0% under a design outdoor sky illuminance of 8000 Lux, the required supplementary artificial lighting is ______ Lux.',
        explanation: 'Natural daylight inside = 8000 × 3.0% = 240 Lux. Supplementary artificial lighting = 400 − 240 = 160 Lux.'
      },
      {
        id: 'd-se-08',
        section: 'Part A',
        topicId: 'a3-ecology-climate',
        revisitLabel: 'A.3 • Solar Overhang Shading',
        type: 'NAT',
        marks: 2,
        unit: 'm',
        answerRange: [1.6, 1.6],
        exactAnswer: 1.6,
        question: 'A 1.6 m tall south-facing window needs complete shading at noon when the solar altitude angle is 45° and wall-solar azimuth is 0°. The minimum horizontal projection depth of the lintel chajja is ______ m.',
        explanation: 'D = H / tan(45°) = 1.6 / 1 = 1.60 m.'
      },
      {
        id: 'd-se-09',
        section: 'Part A',
        topicId: 'a7-services-transport',
        revisitLabel: 'A.7 • Sewer Slope Invert Level',
        type: 'NAT',
        marks: 2,
        unit: 'mm',
        answerRange: [-600, -600],
        exactAnswer: -600,
        question: 'A drainage pipe runs 35 m at a uniform slope of 1 : 100 from Manhole 1 (Invert Level = −250 mm) to Manhole 2. The Invert Level at Manhole 2 (in mm) is ______.',
        explanation: 'Vertical drop = 35 / 100 = 0.35 m = 350 mm downward. IL₂ = −250 − 350 = −600 mm.'
      },
      {
        id: 'd-se-10',
        section: 'Part B1',
        topicId: 'b1-services-sustainability',
        revisitLabel: 'B1.3 • Building Automation Devices (Match)',
        type: 'MCQ',
        marks: 2,
        question: 'Match the building technology acronyms in Group-I with their primary functions in Group-II:\n\nGroup-I: (P) BIPV | (Q) PIR | (R) FCU | (S) ARD\nGroup-II: (1) Emergency elevator landing rescue | (2) Room air-conditioning terminal unit | (3) Occupancy motion sensor | (4) Solar facade power generation | (5) Smoke damper',
        options: [
          'P-4, Q-3, R-2, S-1',
          'P-3, Q-4, R-2, S-1',
          'P-4, Q-2, R-3, S-1',
          'P-4, Q-3, R-1, S-2'
        ],
        answer: 0,
        explanation: 'BIPV = Building-Integrated PV power (P-4); PIR = Passive Infrared occupancy sensor (Q-3); FCU = Fan Coil Unit HVAC (R-2); ARD = Automatic Rescue Device for lifts (S-1).'
      }
    ]
  }
);
