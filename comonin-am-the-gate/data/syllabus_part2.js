window.GATE_APP_DATA = window.GATE_APP_DATA || {};
window.GATE_APP_DATA.syllabus = window.GATE_APP_DATA.syllabus || [];

window.GATE_APP_DATA.syllabus.push(
  {
    id: 'a5-planning-process',
    group: 'Part A',
    code: 'A.5',
    title: 'Planning Theories, URDPFI Guidelines, GIS & Urban Missions',
    weightageHint: 'Very High Yield • 8–10 Marks',
    summary: 'Covers classical city/regional models, settlement systems, URDPFI plan hierarchy & social infrastructure norms, GIS/remote sensing, and Indian urban missions.',
    sections: [
      {
        heading: 'Classical Urban Models & Settlement Thinkers',
        bullets: [
          '<strong>Urban Land-Use Models:</strong><br/>• <strong>Concentric Zone Model (1925):</strong> <em>Ernest Burgess</em> (CBD → Zone in Transition → Workers\' homes → Better residences → Commuters)<br/>• <strong>Sector Model (1939):</strong> <em>Homer Hoyt</em> (wedges radiating along transport corridors)<br/>• <strong>Multiple Nuclei Model (1945):</strong> <em>Chauncy Harris & Edward Ullman</em> (polycentric city)<br/>• <strong>Factorial Ecology:</strong> <em>Berry & Horton</em> (Social Area Analysis by <em>Shevky & Bell</em>)',
          '<strong>Spatial & Regional Theories:</strong><br/>• <strong>Central Place Theory (1933):</strong> <em>Walter Christaller</em> (hexagonal market areas; $K=3$ market, $K=4$ transport, $K=7$ administrative)<br/>• <strong>Growth Pole Theory (1955):</strong> <em>François Perroux</em><br/>• <strong>Law of Primate City (1939):</strong> <em>Mark Jefferson</em> ($P_1 \\gg P_2$); <strong>Rank-Size Rule:</strong> <em>George Zipf</em> ($P_r = P_1 / r$)<br/>• <strong>Lowry Metropolis Model (1964):</strong> Spatial interaction linking <em>Retail Location</em> & <em>Residential Allocation</em><br/>• <strong>Monocentric Land Rent (Alonso Bid-Rent):</strong> Land rent diminishes as distance from CBD increases.',
          '<strong>Ideal Cities & Planning Pioneers:</strong> <em>Ebenezer Howard</em> (Garden City — 32,000 pop, 1000 acres town + 5000 acres greenbelt); <em>Le Corbusier</em> (Ville Radieuse / Chandigarh Sector + <strong>V7 Road Hierarchy</strong>); <em>F.L. Wright</em> (Broadacre City); <em>Arturo Soria y Mata</em> (Linear City); <em>Patrick Geddes</em> (Survey-Analysis-Plan, Conurbation); <em>C.A. Doxiadis</em> (Ekistics); <em>H.K. Mewada</em> (Gandhinagar).',
          '<strong>Settlement Typologies:</strong> <em>Necropolis</em> = dead city/settlement; <em>Satellite Town</em> = Navi Mumbai; <em>Counter Magnet</em> = Hissar; <em>Urban Agglomeration</em> = Greater Mumbai; <em>Investment Region</em> = DMIC; <em>Mānasāra Śilpaśāstra</em> = <strong>Kārmuka</strong> (bow-shaped town along river/sea), <em>Dandaka</em>, <em>Sarvatobhadra</em>, <em>Prastara</em>, <em>Nandyāvarta</em>.'
        ]
      },
      {
        heading: 'URDPFI Guidelines (2015) & Indian Urban Missions',
        bullets: [
          '<strong>Hierarchy of Plans (Higher to Lower):</strong> <strong>Perspective Plan</strong> (20–30 yrs macro vision) $\\rightarrow$ <strong>Regional Plan</strong> (10–20 yrs) $\\rightarrow$ <strong>Development Plan / Master Plan</strong> (20–30 yrs) $\\rightarrow$ <strong>Zonal / Local Area Plan</strong> (5–20 yrs).',
          '<strong>URDPFI Healthcare Norms (Population Served per Unit):</strong> Dispensary = <strong>15,000</strong>; Nursing Home / Polyclinic = <strong>50,000</strong>; General Hospital = <strong>2,50,000</strong>; Multi-Speciality Hospital = <strong>1,00,000</strong>; Veterinary Hospital = <strong>5,00,000</strong>.',
          '<strong>URDPFI Hill Small Town Density:</strong> Suggested overall density range $\\approx$ <strong>45–75 pph</strong> (wait: verify specific GATE 2023 question parameters — small town plain vs hill densities).',
          '<strong>Statutory Town (Census of India):</strong> All places with a municipality, corporation, cantonment board, or notified town area committee.',
          '<strong>National Urban Missions & Analytical Tools:</strong><br/>• <strong>AMRUT:</strong> <em>Atal Mission for Rejuvenation and Urban Transformation</em><br/>• <strong>HRIDAY:</strong> <em>Heritage City Development and Augmentation Yojana</em><br/>• <strong>Smart Cities Mission:</strong> <em>Area-Based Development (ABD) + Pan-City Solutions</em><br/>• <strong>AHP (Saaty):</strong> Pairwise comparison matrix for multi-criteria weighting; <strong>HDI:</strong> Life expectancy, Education, Per Capita Income (GNI).'
        ]
      },
      {
        heading: 'GIS & Remote Sensing',
        bullets: [
          '<strong>Vector vs Raster:</strong> Vector represents features as <strong>Points, Lines (Arcs), Polygons</strong> (discrete boundaries); Raster uses regular <strong>grid cells/pixels</strong> (continuous surfaces like DEM, NDVI).',
          '<strong>Indian Satellites:</strong> <strong>CARTOSAT</strong> = very high spatial resolution panchromatic/stereo for <strong>urban mapping</strong>; <em>RESOURCESAT</em> = multispectral agriculture/forestry; <em>LANDSAT / MODIS</em> = US/NASA medium-coarse sensors.'
        ]
      }
    ],
    formulas: [
      'Rank-Size Rule: P_r = P_1 / r',
      'URDPFI Hierarchy: Perspective (20–30y) → Regional → Development/Master → Zonal/LAP',
      'HDI = Geometric mean of indices of (Health/Life Expectancy, Education, Income)'
    ],
    examTraps: [
      'URDPFI Plan Hierarchy puts Perspective Plan BEFORE Regional Plan (Perspective → Regional → Development → Zonal).',
      'In GATE 2022 URDPFI Health question: Multi-Speciality Hospital = 1,00,000 while General Hospital = 2,50,000 and Veterinary = 5,00,000.',
      'Heritage Zone is a special overlay/precinct, NOT a primary functional land-use zone (Residential, Commercial, Industrial, Agriculture).'
    ],
    mindMap: {
      root: 'Planning, URDPFI & GIS',
      color: '#4f46e5',
      branches: [
        {
          id: 'a5p1',
          title: 'Urban Land-Use & Regional Models',
          hook: 'Burgess(Concentric) • Hoyt(Sector) • Harris-Ullman(Polycentric)',
          nodes: [
            { label: '3 Classic City Models', detail: 'Burgess (1925 Concentric), Hoyt (1939 Sector), Harris-Ullman (1945 Nuclei).' },
            { label: 'Christaller & Perroux', detail: 'Central Place (K=3,4,7 hexagons); Growth Pole (Perroux).' },
            { label: 'Lowry & Alonso', detail: 'Lowry (Retail + Residential); Alonso (Rent drops from CBD).' }
          ]
        },
        {
          id: 'a5p2',
          title: 'URDPFI & Urban Missions',
          hook: 'Perspective → Regional → Development → Zonal',
          nodes: [
            { label: 'Plan Hierarchy', detail: 'Perspective (20–30y) > Regional > Development > Zonal.' },
            { label: 'Health Norms (2015)', detail: 'Dispensary 15k • Multi-Spec 1L • Gen Hosp 2.5L • Vet 5L.' },
            { label: 'Missions (Acronyms)', detail: 'AMRUT (Rejuvenation), HRIDAY (Heritage), Smart City (ABD + Pan-city).' }
          ]
        },
        {
          id: 'a5p3',
          title: 'GIS & Pioneers',
          hook: 'Vector=Pt/Line/Poly; CARTOSAT=Urban; V7=Roads',
          nodes: [
            { label: 'Remote Sensing', detail: 'CARTOSAT for high-res urban mapping; Vector vs Raster.' },
            { label: 'Corbusier & Geddes', detail: 'V7 Road Hierarchy (Chandigarh); Geddes (Survey-Analysis-Plan).' },
            { label: 'Manasara Plans', detail: 'Karmuka = Bow-shaped; Dandaka, Sarvatobhadra.' }
          ]
        }
      ]
    }
  },
  {
    id: 'a6-housing-valuation',
    group: 'Part A',
    code: 'A.6',
    title: 'Housing, FAR/Density Math & Real Estate Valuation',
    weightageHint: 'Very High Yield • 6–8 Marks',
    summary: 'Covers neighborhood unit principles, housing shortage metrics, FAR & ground coverage numericals, sinking fund, hedonic pricing, and property valuation.',
    sections: [
      {
        heading: 'Housing Concepts, Neighborhoods & Shortage',
        bullets: [
          '<strong>Clarence Perry\'s Neighborhood Unit (1929):</strong> Size ~160 acres (~5,000–6,000 pop); elementary school at center within <strong>1/4 to 1/2 mile (400–800 m) walking radius</strong>; arterial roads on perimeter; 10% open spaces; shops at corners.',
          '<strong>Notable Housing Projects:</strong> <em>Habitat 67, Montreal</em> (<strong>Moshe Safdie</strong>), <em>Tara Apartments, New Delhi</em> (<strong>Charles Correa</strong>), <em>Nakagin Capsule Tower, Tokyo</em> (<strong>Kisho Kurokawa</strong>), <em>Byker Wall, Newcastle</em> (<strong>Ralph Erskine</strong>), <em>Aranya Housing, Indore</em> (<strong>B.V. Doshi</strong>).',
          '<strong>Housing Shortage Metric (MoHUPA / TG-12):</strong> Counts congestion factor using data on <strong>"households with one or more married couples sharing a room with a person aged 12 years or more"</strong>.',
          '<strong>Floor Area Incentive Tax / Incentive Zoning:</strong> Fiscal tool permitting additional FAR above base FAR in exchange for a fee/charge or public amenity.'
        ]
      },
      {
        heading: 'Development Controls: FAR, Ground Coverage & Plot Pricing',
        bullets: [
          '<strong>Core FAR Equations:</strong><br/>• $\\text{Permissible Floor Area} = \\text{FAR} \\times \\text{Plot Area}$<br/>• $\\text{Ground Coverage Area} = \\text{GC}\\% \\times \\text{Plot Area}$<br/>• $\\text{Max Number of Identical Floors} = \\frac{\\text{Permissible Floor Area}}{\\text{Ground Footprint}} = \\frac{\\text{FAR}}{\\text{GC}}$',
          '<strong>Saleable Land Pricing:</strong> If only fraction $s$ (e.g. $60\\%$) of total site area $A$ is saleable after roads/parks, total revenue required $= \\text{Total Cost} \\times (1 + \\text{Profit}\\%)$, and $\\text{Selling Price / ha} = \\frac{\\text{Total Revenue}}{s \\cdot A}$.'
        ]
      },
      {
        heading: 'Real Estate Valuation, Sinking Fund & Hedonic Pricing',
        bullets: [
          '<strong>Value Types:</strong> <strong>Distress Value</strong> = price when forced/urgent sale occurs below open market value; <strong>Salvage Value</strong> = value at end of utility without dismantling; <strong>Scrap Value</strong> = dismantled material value (~10% of cost); <strong>Book Value</strong> = Original Cost minus cumulative depreciation.',
          '<strong>Sinking Fund Formula:</strong> Annual deposit $I = S \\cdot \\frac{r}{(1 + r)^n - 1}$, where $S = \\text{Initial Cost} - \\text{Scrap Value}$ (usually 90% of cost), $r$ = interest rate, $n$ = useful life.',
          '<strong>Deferred Payment Plan (DPP) vs Full Down Payment (FDP):</strong> Discount each future installment $P_t$ to Present Value $PV = \\sum \\frac{P_t}{(1+r)^t}$ before comparing against discounted FDP!',
          '<strong>Hedonic Price Function:</strong> Models property price using <strong>structural attributes</strong> (bedrooms, floor area) + <strong>neighborhood/environmental attributes</strong> (low crime rate, view quality, transit proximity) — NOT buyer\'s household size.'
        ]
      }
    ],
    formulas: [
      'Max Uniform Floors = FAR / Ground Coverage Ratio (e.g. 3.0 / 0.50 = 6 floors)',
      'Sinking Fund Installment: I = S × r / ((1 + r)^n - 1), where S = Cost - Scrap',
      'Present Value (DPP): PV = Σ [ Payment_t / (1 + r)^t ]',
      'Plotted Land Selling Price/ha = [Dev Cost/ha × (1 + Profit)] / Saleable Fraction'
    ],
    examTraps: [
      'In Sinking Fund problems, ALWAYS subtract Scrap Value (e.g. 10%) from Initial Cost before multiplying by the sinking fund factor!',
      'Hedonic pricing depends on house & neighborhood traits (bedrooms, view, safety), NEVER on who lives inside (household size).'
    ],
    mindMap: {
      root: 'Housing & Valuation',
      color: '#be185d',
      branches: [
        {
          id: 'a6h1',
          title: 'Housing & Typologies',
          hook: 'Perry 1/4 mile school • Tara=Correa • Safdie=Habitat67',
          nodes: [
            { label: 'Housing Shortage', detail: 'Married couple sharing room with person aged ≥12 yrs.' },
            { label: 'Iconic Housing', detail: 'Habitat 67 (Safdie), Tara (Correa), Nakagin (Kurokawa), Byker (Erskine).' },
            { label: 'Incentive Zoning', detail: 'Extra FAR sold for municipal fee / Floor Area Incentive Tax.' }
          ]
        },
        {
          id: 'a6h2',
          title: 'FAR & Coverage Math',
          hook: 'Floors = FAR ÷ GC; Saleable price divides by saleable %',
          nodes: [
            { label: 'Floor Count', detail: 'Uniform Floors = FAR / GC.', formula: 'N = FAR / GC' },
            { label: 'Land Costing', detail: 'Spread 100% dev cost + profit over saleable fraction (e.g. 60%).' },
            { label: 'Added Floor Area', detail: 'New FAR × Plot - Existing Built Area.' }
          ]
        },
        {
          id: 'a6h3',
          title: 'Valuation & Economics',
          hook: 'Distress = Forced low price • PV discounts future payments',
          nodes: [
            { label: 'Sinking Fund', detail: 'I = (Cost - Scrap) × r / ((1+r)^n - 1).', formula: 'I = Sr/((1+r)^n-1)' },
            { label: 'DPP vs FDP', detail: 'Sum Payment_t / (1+r)^t to compare with Cash Rebate price.' },
            { label: 'Hedonic Pricing', detail: 'Bedrooms + View + Low Crime (excludes Household Size).' }
          ]
        }
      ]
    }
  },
  {
    id: 'a7-services-transport',
    group: 'Part A',
    code: 'A.7',
    title: 'Infrastructure Services, Waste, Water & Urban Transportation',
    weightageHint: 'Very High Yield • 7–9 Marks',
    summary: 'Covers water treatment sequence, population water demand, pipe invert slopes, oxidation ponds, sanitary landfills, TOD, 4-step travel demand, and parking ECS.',
    sections: [
      {
        heading: 'Water Supply, Treatment & Drainage',
        bullets: [
          '<strong>Conventional Water Treatment Train:</strong> <strong>Screening $\\rightarrow$ Aeration $\\rightarrow$ Coagulation $\\rightarrow$ Flocculation $\\rightarrow$ Sedimentation $\\rightarrow$ Filtration $\\rightarrow$ Disinfection</strong>.',
          '<strong>Total Solids Equation:</strong> $\\text{Total Solids} = \\text{Suspended Solids} + \\text{Dissolved Solids} + \\text{Colloidal Solids}$.',
          '<strong>Population & Water Demand:</strong> Arithmetic ($P_n = P_0 + n\\bar{x}$) vs Geometric ($P_n = P_0 (1 + r)^n$). Daily demand (MLD) $= \\frac{P_n \\times \\text{lpcd}}{10^6}$.',
          '<strong>Rainwater Harvesting Yield:</strong> $V = \\text{Area} \\times \\text{Rainfall Depth} \\times (1 - \\text{Loss}\\%)$ (watch unit conversions: $1\\text{ mm}$ over $1\\text{ m}^2 = 1\\text{ litre}$!).',
          '<strong>Drain / Sewer Invert Level:</strong> <strong>Invert</strong> = lowest point of the internal surface of a pipe/drain. For slope $1:S$ over horizontal distance $L$, drop $= L / S \\Rightarrow \\text{IL}_2 = \\text{IL}_1 - (L / S)$.',
          '<strong>Pump Total Head:</strong> $\\text{Total Head} = \\text{Suction Lift} + \\text{Discharge Lift} + \\text{Frictional Head Loss}$.'
        ]
      },
      {
        heading: 'Wastewater & Solid Waste Management',
        bullets: [
          '<strong>Oxidation / Stabilization Pond:</strong> Primarily an <strong>aerobic pond</strong> (shallow, 1–1.5 m) utilizing <strong>algal-bacterial symbiosis</strong> in sunlight to remove BOD.',
          '<strong>Composting:</strong> Aerobic thermophilic decomposition yielding natural soil conditioner (thrives in warm climates).',
          '<strong>Solid Waste Rules:</strong> <strong>Segregation at source</strong> (wet biodegradable vs dry recyclable vs domestic hazardous) is foundational. <strong>Sanitary Landfills</strong> use an impermeable <strong>HDPE geomembrane liner</strong> to prevent groundwater contamination by <strong>Leaching (leachate)</strong>.'
        ]
      },
      {
        heading: 'Urban Transportation, Traffic & Parking',
        bullets: [
          '<strong>4-Step Travel Demand Model:</strong> 1. <strong>Trip Generation</strong> $\\rightarrow$ 2. <strong>Trip Distribution</strong> $\\rightarrow$ 3. <strong>Mode Choice (Modal Split)</strong> $\\rightarrow$ 4. <strong>Trip Assignment</strong>.',
          '<strong>Transit Oriented Development (TOD):</strong> High-density, mixed-use, walkable development concentrated along a mass transit corridor.',
          '<strong>Traffic Survey Tools:</strong> <strong>Enoscope</strong> (L-shaped mirror box) measures <strong>Spot Speed</strong>.',
          '<strong>Highway Super-Elevation:</strong> $e + f = \\frac{V^2}{127 R}$ — for a fixed radius $R$, super-elevation depends primarily on <strong>Design Traffic Speed ($V$)</strong>.',
          '<strong>Parking ECS Calculation:</strong> Divide each land-use floor area by 100 m² and multiply by its respective ECS norm (e.g., Residential 1.0 ECS/100 m², Commercial 1.25 ECS/100 m²).'
        ]
      }
    ],
    formulas: [
      'Water Train: Coagulation → Flocculation → Sedimentation → Filtration → Disinfection',
      'Rainwater Volume (litres) = Roof Area (m²) × Rainfall (mm) × Runoff/Efficiency',
      'Pipe Invert Drop = Distance / Slope Denominator (IL₂ = IL₁ - Δh)',
      'Super-Elevation: e + f = V² / (127 R) [V in km/h, R in m]'
    ],
    examTraps: [
      'In slope 1:200 over 40 m, drop = 40/200 = 0.20 m = 200 mm. If starting IL is -450 mm, downstream IL goes DEEPER to -650 mm (NOT -250 mm!).',
      'Oxidation pond IS an aerobic process needing sunlight — do not confuse with anaerobic digesters/septic tanks.'
    ],
    mindMap: {
      root: 'Services & Transport',
      color: '#0d9488',
      branches: [
        {
          id: 'a7s1',
          title: 'Water & Plumbing',
          hook: '1 mm on 1 m² = 1 L • Invert = internal bottom',
          nodes: [
            { label: 'Treatment Train', detail: 'Coagulation → Flocculation → Sedimentation → Filtration → Disinfection.' },
            { label: 'Invert Level Math', detail: 'IL₂ = IL₁ - (Dist / Slope) (goes more negative downstream).', formula: 'Δh = L / S' },
            { label: 'Pump & Fixtures', detail: 'Total head = Suction + Discharge + Friction loss.' }
          ]
        },
        {
          id: 'a7s2',
          title: 'Waste & Sanitation',
          hook: 'Oxidation = Aerobic; Landfill HDPE = Prevent Leaching',
          nodes: [
            { label: 'Oxidation Pond', detail: 'Aerobic pond using sunlight + algae-bacteria symbiosis.' },
            { label: 'Sanitary Landfill', detail: 'HDPE liner stops toxic Leaching into soil/groundwater.' },
            { label: 'Composting & SWM', detail: 'Aerobic thermophilic; Segregation at source is key.' }
          ]
        },
        {
          id: 'a7s3',
          title: 'Transportation & Traffic',
          hook: 'Gen → Dist → Mode → Assign • Enoscope = Spot Speed',
          nodes: [
            { label: '4-Step Travel Model', detail: 'Trip Gen → Distribution → Mode Choice → Assignment.' },
            { label: 'Traffic & Roads', detail: 'Enoscope = Spot Speed; Super-elevation ∝ Design Speed².' },
            { label: 'TOD & ECS', detail: 'High density along transit; ECS summed by use share.' }
          ]
        }
      ]
    }
  },
  {
    id: 'b1-history-world',
    group: 'Part B1',
    code: 'B1.1a',
    title: 'World History of Architecture (Ancient to Baroque)',
    weightageHint: 'Very High Yield • 6–8 Marks',
    summary: 'Covers Egyptian tombs & temples, Greek orders & Parthenon, Roman vaults & Pantheon, Byzantine pendentives, Gothic structural breakthroughs, Renaissance double domes, and Baroque.',
    sections: [
      {
        heading: 'Chronology & Ancient Civilizations',
        bullets: [
          '<strong>Master Chronological Order:</strong> <strong>Egyptian $\\rightarrow$ Greek $\\rightarrow$ Roman $\\rightarrow$ Early Christian / Byzantine $\\rightarrow$ Romanesque $\\rightarrow$ Gothic $\\rightarrow$ Renaissance $\\rightarrow$ Baroque / Rococo</strong>.',
          '<strong>Ancient Egyptian Tomb Architecture:</strong> <strong>Mastabas of Gizeh</strong> (bench tombs), <strong>Step Pyramid of Zoser at Sakkara</strong> (Imhotep), Great Pyramids of Giza. <em>Note:</em> Temple of Abu-Simbel & Temple of Khons (Karnak) are <em>temples</em>, not tombs!'
        ]
      },
      {
        heading: 'Classical Greece & Rome',
        bullets: [
          '<strong>Greek Orders (3):</strong> <strong>Doric</strong> (no base, fluted shaft, echinus/abacus, triglyphs & metopes), <strong>Ionic</strong> (volutes, dentils, Attic base), <strong>Corinthian</strong> (acanthus leaves).',
          '<strong>The Parthenon, Athens (Ictinus & Callicrates):</strong> Only <strong>Octastyle Peripteral</strong> Doric temple (8 columns on front/back, 17 on flanks) using <strong>Entasis</strong> (slight convex curve in column shaft to counteract optical concavity).',
          '<strong>Roman Architecture (5 Orders):</strong> Added <strong>Tuscan</strong> (simplified un-fluted Doric with base) and <strong>Composite</strong> (Ionic volutes + Corinthian acanthus) to the 3 Greek orders. Mastered concrete, barrel/groin vaults, and triumphal arches.',
          '<strong>Pantheon, Rome:</strong> Coffered concrete hemispherical dome ($43.3\\text{ m}$) crowned by a central circular unglazed opening called the <strong>Oculus</strong>.'
        ]
      },
      {
        heading: 'Byzantine, Gothic, Renaissance & Baroque',
        bullets: [
          '<strong>Byzantine:</strong> <strong>Hagia Sophia, Istanbul</strong> (Anthemius & Isidorus) — massive central dome carried over a square bay via spherical triangular <strong>Pendentives</strong>.',
          '<strong>Gothic:</strong> Characterized by <strong>Pointed Arches</strong> (<em>Lancet Arch</em>: 2 centers, radii > span; <em>Equilateral</em>; <em>Drop Arch</em>), <strong>Ribbed Vaults</strong>, <strong>Flying Buttresses</strong> (arched strut transmitting lateral vault thrust across aisle roof to detached outer pier), <strong>Rose Windows</strong> & <strong>Gables</strong> (e.g., <em>Notre-Dame, Paris</em>).',
          '<strong>Renaissance:</strong> Revival of classical symmetry & proportion; <strong>Brunelleschi\'s Dome at S. Maria del Fiore, Florence</strong> features a pioneering herringbone brick <strong>double-walled dome</strong> without centering.',
          '<strong>Baroque:</strong> Dramatic movement, axial grandeur, curving facades — exemplified by <strong>Palace of Versailles</strong> (Le Vau / Hardouin-Mansart) and Bernini\'s Piazza San Pietro.'
        ]
      }
    ],
    formulas: [
      'Chronology: Roman → Romanesque → Gothic → Renaissance → Baroque',
      'Greek Orders (3): Doric, Ionic, Corinthian | Roman Additions (+2): Tuscan, Composite'
    ],
    examTraps: [
      'Pendentive (curved spherical triangle) = Byzantine (Hagia Sophia); Squinch (corner arch/corbel) = Indo-Islamic/Persian domes.',
      'Pantheon (Rome) has an OCULUS; Notre-Dame (Paris) has ROSE WINDOWS and FLYING BUTTRESSES.'
    ],
    mindMap: {
      root: 'World History (B1.1a)',
      color: '#9333ea',
      branches: [
        {
          id: 'b1w1',
          title: 'Egypt, Greece & Rome',
          hook: 'Mastaba/Zoser • Parthenon=Octastyle • Roman=+Tuscan/Composite',
          nodes: [
            { label: 'Egyptian Tombs', detail: 'Mastabas of Gizeh & Step Pyramid of Zoser (NOT Abu-Simbel temple).' },
            { label: 'Parthenon & Entasis', detail: 'Octastyle peripteral Doric (8×17); convex column shaft entasis.' },
            { label: 'Roman & Pantheon', detail: 'Added Tuscan & Composite orders; Pantheon Oculus.' }
          ]
        },
        {
          id: 'b1w2',
          title: 'Byzantine & Gothic',
          hook: 'Hagia=Pendentive; Gothic=Pointed+Ribbed+FlyingButtress+Rose',
          nodes: [
            { label: 'Byzantine (Hagia Sophia)', detail: 'Dome over square plan via Pendentives.' },
            { label: 'Gothic Kit', detail: 'Pointed/Lancet arch (radius > span), Ribbed vault, Flying buttress, Rose window, Gable.' }
          ]
        },
        {
          id: 'b1w3',
          title: 'Renaissance & Baroque',
          hook: 'Florence=Double Dome; Versailles=Baroque',
          nodes: [
            { label: 'Renaissance (Brunelleschi)', detail: 'S. Maria del Fiore, Florence = Double-walled dome.' },
            { label: 'Baroque Grandeur', detail: 'Palace of Versailles; dynamic curves & dramatic axial vistas.' }
          ]
        }
      ]
    }
  },
  {
    id: 'b1-history-indian-modern',
    group: 'Part B1',
    code: 'B1.1b',
    title: 'Indian Vernacular/Temples & Modern/Contemporary Architecture',
    weightageHint: 'Very High Yield • 7–9 Marks',
    summary: 'Covers Indian temple styles (Nagara, Dravida, Vesara, Bengal terracotta), Indo-Islamic terms, modern art movements (Art Nouveau, Art Deco, Deconstructivism), iconic architects, and Pritzker winners.',
    sections: [
      {
        heading: 'Indian Temple, Rock-Cut & Vernacular Architecture',
        bullets: [
          '<strong>Nagara (North) vs Dravida (South):</strong><br/>• <strong>Nagara:</strong> Raised plinth (<strong>Adhisthana</strong>), curvilinear <em>Shikhara</em> topped by ribbed <strong>Amalaka</strong> & <em>Kalasha</em> (e.g., <em>Kandariya Mahadeva</em>, Khajuraho; <em>Lingaraj Temple</em>, Bhubaneswar in sandstone & laterite; <em>Modhera Sun Temple</em> by Solankis).<br/>• <strong>Dravida:</strong> Stepped pyramidal <strong>Vimana</strong> directly over <em>Garbhagriha</em>, towering entrance gateway <strong>Gopuram</strong> (e.g., <em>Shore Temple</em>, Mamallapuram — dressed stone; <em>Brihadisvara</em>, Thanjavur — Chola).',
          '<strong>Rock-Cut & Regional Gems:</strong> <strong>Kailasa Temple, Ellora</strong> (monolithic Brahmanical rock-cut excavated downward from <strong>Basalt</strong> hill); <em>Ratha Temples</em> at Mamallapuram; <em>Lad Khan Temple</em> at Aihole (Karnataka); <em>Mahabodhi Temple</em> (Bodh Gaya, late Gupta brick).',
          '<strong>Odisha & Bengal Temples:</strong> In Odisha (<em>Jagamohana</em> = assembly/audience hall, NOT dancing hall which is <em>Natamandapa</em>!). In Bishnupur, West Bengal: <strong>Shyama-Rai Temple</strong> = <strong>Pancha-ratna terracotta temple</strong>; <em>Char-chala</em> = Bengali curved roof of 4 triangular segments.',
          '<strong>Vernacular & Himalayan Landmarks:</strong> <em>Padmanabhapuram Palace</em> (Kerala — Timber); <strong>Dharahara</strong> (Nine-storey heritage tower at Kathmandu).'
        ]
      },
      {
        heading: 'Indo-Islamic Elements & Terms',
        bullets: [
          '<strong>Key Terms:</strong> <strong>Squinch</strong> (corner arch converting square hall to octagonal/circular dome drum — NOT a double dome!), <strong>Mashrabiyya</strong> (carved wooden lattice window screen), <strong>Mulqaf</strong> (wind-catcher), <strong>Minbar</strong> (stepped mosque pulpit), <strong>Mimar</strong> (architect/master builder — NOT a tower; <em>Minaret</em> is the tower!).',
          '<strong>Onion Dome & Pietra Dura:</strong> Seen in Mughal architecture like <em>Taj Mahal</em>, Agra; <em>Humayun\'s Tomb</em>, Delhi (Red Sandstone + white marble double dome); <em>Mandu</em> (Hindola Mahal, Jahaz Mahal).'
        ]
      },
      {
        heading: 'Modern Movements, Iconic Architects & Pritzker Laureates',
        bullets: [
          '<strong>Movements & Landmarks:</strong><br/>• <strong>Industrial Iron & Glass:</strong> <em>Crystal Palace</em> (Joseph Paxton)<br/>• <strong>Art Nouveau:</strong> Organic curves, Antoni Gaudí (<em>Sagrada Familia</em> — "no straight lines in nature")<br/>• <strong>Art Deco:</strong> Stepped geometry/ornament, <em>Chrysler Building</em>, NY<br/>• <strong>Modernism / International Style:</strong> <em>Adolf Loos</em> ("Ornament and Crime"); <em>Louis Sullivan</em> ("Form Follows Function"); <em>Mies van der Rohe</em> ("Less is More", Seagram Building); <em>Le Corbusier</em> (Villa Savoye, Unité d\'Habitation, Ronchamp); <em>F.L. Wright</em> (Fallingwater, Johnson Wax "Mushroom Columns")<br/>• <strong>Postmodernism:</strong> <em>Philip Johnson</em> (AT&T Building, NY)<br/>• <strong>Deconstructivism:</strong> <em>Peter Eisenman</em> (Wexner Center), <em>Zaha Hadid</em> (Vitra Fire Station), <em>Frank Gehry</em> ("speak of its time & place, yearn for timelessness").',
          '<strong>Indian Masters & Recent Icons:</strong> <strong>B.V. Doshi</strong> (2018 Pritzker, IIM Bangalore, Sangath, Aranya), <strong>Charles Correa</strong> (Tara Apts, Jawahar Kala Kendra, MIT Brain & Cognitive Sciences), <strong>Raj Rewal</strong> (Hall of Nations, Asian Games Village), <strong>Joseph Allen Stein</strong> (India Habitat Centre), <strong>Christopher Benninger</strong> (UWC Pune), <strong>Sanjay Mohe</strong> (Titan Integrity Campus, Bengaluru), <strong>H.K. Mewada</strong> (Gandhinagar).',
          '<strong>Pritzker Timeline Check:</strong> Frei Otto (2015), <strong>Alejandro Aravena (2016)</strong>, RCR Arquitectes (2017), <strong>B.V. Doshi (2018)</strong>, <strong>Arata Isozaki (2019)</strong>; <em>Moshe Safdie</em> (Habitat 67) had NOT won up to 2019.'
        ]
      }
    ],
    formulas: [
      'Nagara = Adhisthana + Shikhara + Amalaka | Dravida = Vimana + Gopuram',
      'Famous Quotes: Sullivan ("Form Follows Function") • Mies ("Less is More") • Loos ("Ornament & Crime")'
    ],
    examTraps: [
      'In Odisha temples, Jagamohana = Assembly Hall (Mandapa); Natamandapa = Dancing Hall!',
      'In Islamic terminology, MIMAR = Architect/Master Builder (Minaret is the tower!).',
      'Lotus Temple (Bahá\'í House of Worship, Delhi) is thin concrete SHELLS (Fariborz Sahba), NOT an onion dome.'
    ],
    mindMap: {
      root: 'Indian & Modern Architecture',
      color: '#dc2626',
      branches: [
        {
          id: 'b1i1',
          title: 'Indian Temples & Islamic',
          hook: 'Adhisthana=Base • Ellora=Basalt • Bishnupur=Pancha-ratna',
          nodes: [
            { label: 'Nagara & Dravida', detail: 'Adhisthana (base), Amalaka (crown), Vimana (over sanctum), Gopuram (gateway).' },
            { label: 'Regional Landmarks', detail: 'Kailasa Ellora (Basalt rock-cut), Shyama-Rai (Pancha-ratna terracotta), Dharahara (Kathmandu).' },
            { label: 'Islamic Terms', detail: 'Squinch (corner arch), Mashrabiyya (grille), Minbar (pulpit), Mimar (architect).' }
          ]
        },
        {
          id: 'b1i2',
          title: 'Modern & Postmodern Masters',
          hook: 'Corbusier, FLW, Mies, Gehry, Hadid, Johnson',
          nodes: [
            { label: 'Movements & Buildings', detail: 'Art Nouveau (Sagrada Familia), Art Deco (Chrysler), Int. Style (Seagram), Postmod (AT&T).' },
            { label: 'Deconstructivism', detail: 'Zaha Hadid (Vitra Fire Stn), Eisenman (Wexner), Gehry (Guggenheim Bilbao).' },
            { label: 'Quotes & Essays', detail: 'Loos (Ornament & Crime), Sullivan (Form Follows Function), Mies (Less is More).' }
          ]
        },
        {
          id: 'b1i3',
          title: 'Indian Masters & Pritzker',
          hook: '2016 Aravena • 2018 Doshi • 2019 Isozaki',
          nodes: [
            { label: 'Indian Landmarks', detail: 'Rewal (Hall of Nations), Stein (IHC Delhi), Mohe (Titan Integrity), Benninger (UWC Pune).' },
            { label: 'Correa & Mewada', detail: 'Correa (Tara Apts, MIT Brain Centre); Mewada (Gandhinagar).' },
            { label: 'Pritzker Facts', detail: '2016 Aravena, 2018 B.V. Doshi, 2019 Isozaki (Safdie non-winner).' }
          ]
        }
      ]
    }
  },
  {
    id: 'b1-materials-construction',
    group: 'Part B1',
    code: 'B1.2a',
    title: 'Building Materials, Masonry, Finishes & Construction Details',
    weightageHint: 'Very High Yield • 7–9 Marks',
    summary: 'Covers brick bonds & closers, stone classification & cleaning, timber seasoning & rots, concrete & NDT, paint PVC, metal coatings, and shoring/door hardware.',
    sections: [
      {
        heading: 'Bricks, Bonds, Arches & Stones',
        bullets: [
          '<strong>Brick Closers:</strong> <strong>Queen Closer</strong> = brick cut lengthwise parallel to stretcher face (full length, half width, $190 \\times 45 \\times 90\\text{ mm}$); <em>King Closer</em> = cut corner-to-corner; <em>Bevelled Closer</em>; <em>Mitred Closer</em>.',
          '<strong>Rat-Trap Bond:</strong> Cavity masonry with bricks laid on edge (2 stretchers + 1 header per repeating module). Saves ~25% bricks & improves thermal insulation.',
          '<strong>Pointed Arches:</strong> <strong>Lancet Arch</strong> (2 centers, radii > span — sharp tall); <em>Equilateral</em> (radii = span); <em>Drop</em> (radii < span). <strong>Keystone</strong> = central wedge locking the arch.',
          '<strong>Stone Classification:</strong> Igneous (<em>Granite</em>, <em>Basalt</em>), Sedimentary (<em>Sandstone</em> — highest fire resistance among common building stones, <em>Limestone</em>), Metamorphic (<em>Slate</em> = foliated, <em>Marble</em>, <em>Quartzite</em>).',
          '<strong>Marble Floor Cleaning (CPWD 2019):</strong> Clean polished marble flooring using <strong>Oxalic Acid</strong>.'
        ]
      },
      {
        heading: 'Concrete Technology, Timber, Paints & Metals',
        bullets: [
          '<strong>Cement & Concrete:</strong> <strong>M-25 Concrete</strong> = characteristic compressive strength $25\\text{ N/mm}^2$ (MPa) at 28 days. <strong>Cold Joint</strong> = plane formed when concrete pour pauses long enough for prior batch to set. <strong>Vicat Apparatus</strong> = setting time & consistency; <strong>Le Chatelier</strong> = soundness; <strong>Fineness Modulus</strong> = particle-size grading of sand.',
          '<strong>NDT & Special Concretes:</strong> <strong>Rebound Hammer (Schmidt)</strong> estimates surface hardness / compressive strength of concrete. <strong>Aerated Cement Concrete (AAC)</strong> uses <strong>Aluminium powder</strong> (reacts with $Ca(OH)_2$ releasing hydrogen gas bubbles).',
          '<strong>Timber Seasoning & Defects:</strong> <strong>Electrical seasoning</strong> uses high-frequency alternating electric fields (fastest, uniform). <strong>Fungal defects:</strong> <strong>Dry rot</strong> & <strong>Wet rot</strong> (whereas shakes like heart/cup/star shake are growth/drying splits!). Timber chars predictably under fire.',
          '<strong>Paints & Coatings:</strong> <strong>PVC (Pigment Volume Concentration)</strong> $= \\frac{V_{\\text{pigment}}}{V_{\\text{pigment}} + V_{\\text{non-volatile binder}}} \\times 100$ (low PVC = glossy; high PVC = matte). <strong>Vehicle</strong> = liquid carrier/volatile + binder; <strong>Base</strong> = metallic oxides (white lead, titanium dioxide, zinc oxide). Metal surface coating by heating = <strong>Thermoplating</strong>.'
        ]
      },
      {
        heading: 'Construction Details, Shoring & Hardware',
        bullets: [
          '<strong>Temporary Shoring:</strong> <strong>Dead Shoring</strong> (vertical dead shores carrying upper wall/floor loads) is used when rebuilding the <strong>lower part of a load-bearing wall</strong> at ground floor above plinth; <em>Raking Shore</em> = inclined wall bracing; <em>Flying Shore</em> = horizontal bracing between two opposite walls.',
          '<strong>Building Elements & Hardware:</strong><br/>• <em>King Post</em> $\\rightarrow$ Truss | <em>Grade Beam</em> $\\rightarrow$ Plinth | <em>Metal Decking</em> $\\rightarrow$ Intermediate Floor | <em>Jamb</em> $\\rightarrow$ Door frame side<br/>• <em>Bracket</em> $\\rightarrow$ Cornice | <em>Baluster</em> $\\rightarrow$ Staircase | <em>Holdfast</em> $\\rightarrow$ Door frame anchor<br/>• <em>Parliamentary Hinge</em> (180° swing) | <em>Aldrop Bolt</em> | <em>Panic Bar</em> (emergency exit) | <em>Mortise Lock</em>'
        ]
      }
    ],
    formulas: [
      'PVC (%) = [ V_pigment / (V_pigment + V_binder) ] × 100',
      'Concrete M-25 ⇒ f_ck = 25 N/mm² (MPa)'
    ],
    examTraps: [
      'Heart shake / Cup shake / Ring shake are structural splits, NOT fungal decay — only Dry Rot & Wet Rot are fungal!',
      'Lower wall repair above plinth needs DEAD shoring (vertical needles/props), NOT flying shore (which spans between two adjacent buildings).'
    ],
    mindMap: {
      root: 'Materials & Construction',
      color: '#d97706',
      branches: [
        {
          id: 'b1m1',
          title: 'Masonry, Stone & Finishes',
          hook: 'Queen=HalfWidth • Marble=Oxalic • Slate=Foliated',
          nodes: [
            { label: 'Bricks & Arches', detail: 'Queen closer (lengthwise half); Lancet arch (radius > span); Rat-trap (on edge).' },
            { label: 'Stones & Cleaning', detail: 'Slate (foliated metamorphic); Sandstone (fire-resistant); Oxalic acid cleans marble.' },
            { label: 'Paints & Metals', detail: 'PVC = Vp/(Vp+Vb); Base = metal oxides; Thermoplating coats metal.' }
          ]
        },
        {
          id: 'b1m2',
          title: 'Concrete & Timber',
          hook: 'AAC=Aluminium • Rebound=Compressive • Dry/Wet Rot=Fungal',
          nodes: [
            { label: 'Concrete Essentials', detail: 'M25 = 25 N/mm²; AAC uses Aluminium powder; Cold joint = delayed pour.' },
            { label: 'Tests', detail: 'Vicat (setting time), Rebound Hammer (strength), Fineness Modulus (grading).' },
            { label: 'Timber', detail: 'Electrical seasoning (HF AC); Fungal = Dry rot + Wet rot; Charring resists fire.' }
          ]
        },
        {
          id: 'b1m3',
          title: 'Shoring & Hardware',
          hook: 'Lower wall = Dead Shore • Jamb/Holdfast = Door',
          nodes: [
            { label: 'Shoring Types', detail: 'Dead (lower wall rebuild), Raking (inclined), Flying (between walls).' },
            { label: 'Components', detail: 'King post (truss), Grade beam (plinth), Baluster (stair), Keystone (arch).' },
            { label: 'Hardware', detail: 'Parliamentary hinge, Aldrop bolt, Panic bar, Mortise lock.' }
          ]
        }
      ]
    }
  },
  {
    id: 'b1-structural-systems',
    group: 'Part B1',
    code: 'B1.2b',
    title: 'Structural Mechanics, RCC/Steel Design & High-Rise Systems',
    weightageHint: 'Very High Yield • 6–8 Marks',
    summary: 'Covers beam bending/deflection, flexural stress, masonry middle-third rule, RCC footing & shear stirrup spacing (IS 456), column slenderness, trusses, and tall building tube systems.',
    sections: [
      {
        heading: 'Beams, Flexure, Deflection & Masonry Stability',
        bullets: [
          '<strong>Simply Supported Beam Moments & Deflection:</strong><br/>• Point load $P$ at distances $a, b$ ($L=a+b$): $M_{\\max} = \\frac{P \\cdot a \\cdot b}{L}$<br/>• UDL $w$ over full span $L$: $M_{\\max} = \\frac{w L^2}{8}$; $\\delta_{\\max} = \\frac{5 w L^4}{384 E I}$',
          '<strong>Cantilever Beam (Point load $P$ at tip):</strong> $M_{\\max} = P \\cdot L$; Rectangular section $Z = \\frac{b d^2}{6} \\Rightarrow \\sigma_{\\max} = \\frac{M}{Z} = \\frac{6 P L}{b d^2}$.',
          '<strong>Flexure Formula:</strong> $\\frac{M}{I} = \\frac{\\sigma}{y}$, where $y = d/2$ (careful with units: $1\\text{ cm}^4 = 10^4\\text{ mm}^4$; $1\\text{ kN-m} = 10^6\\text{ N-mm}$).',
          '<strong>Middle-Third Rule (Zero Tension Masonry):</strong> For rectangular width $B$, section cracks when eccentricity $e > \\frac{B}{6}$ (i.e. resultant leaves middle third).'
        ]
      },
      {
        heading: 'RCC Design (IS 456:2000), Footings & Columns',
        bullets: [
          '<strong>Square Footing Size:</strong> $\\text{Area} = \\frac{\\text{Column Load} \\times \\text{FOS}}{\\text{Soil Bearing Capacity (SBC)}}$; Side $B = \\sqrt{\\text{Area}}$.',
          '<strong>Shear Stirrup Spacing (IS 456):</strong><br/>• Concrete shear resistance: $V_c = \\tau_c \\cdot b \\cdot d$<br/>• Shear to carry by stirrups: $V_{us} = V_u - V_c$<br/>• Vertical stirrup spacing: $s_v = \\frac{0.87 \\cdot f_y \\cdot A_{sv} \\cdot d}{V_{us}}$ (where $A_{sv} = \\text{legs} \\times \\frac{\\pi}{4}\\phi^2$, max $\\le 0.75 d$).',
          '<strong>Column Slenderness Ratio:</strong> $\\lambda = \\frac{\\text{Effective Length } (L_e)}{\\text{Least Radius of Gyration } (r_{\\min})}$.',
          '<strong>Cable Under UDL:</strong> Weightless suspension cable carrying uniformly distributed horizontal load takes a <strong>Parabolic shape</strong> (vs self-weight only = <em>Catenary</em>).'
        ]
      },
      {
        heading: 'Structural Classifications & High-Rise / Long-Span Systems',
        bullets: [
          '<strong>Heino Engel Systems:</strong> <em>Active-Vector</em> = <strong>Truss</strong> (axial tension/compression); <em>Active-Form</em> = Cable, Arch, Pneumatic; <em>Active-Section</em> = Beam, Frame; <em>Active-Surface</em> = Shell, Folded plate, <strong>Flat Slab (Plate action)</strong>, Waffle Slab (two-way grid).',
          '<strong>High-Rise Lateral Systems (Iconic Matches):</strong><br/>• <strong>Shear Truss:</strong> <em>Empire State Building</em>, NY<br/>• <strong>Trussed (Braced) Tube:</strong> <em>John Hancock Center</em>, Chicago<br/>• <strong>Bundled Tube:</strong> <em>Sears (Willis) Tower</em>, Chicago (Fazlur Khan)<br/>• <strong>Outrigger Frame:</strong> <em>Taipei 101</em>, Taiwan<br/>• <strong>Double-Walled Dome:</strong> <em>S. Maria del Fiore</em> | <strong>Suspended Roof:</strong> <em>Yoyogi Olympic Arena</em> (Kenzo Tange) | <strong>Thin Concrete Shell:</strong> <em>Lotus Temple</em> | <strong>Tensegrity:</strong> isolated compression strut inside continuous tension network (Buckminster Fuller).'
        ]
      }
    ],
    formulas: [
      'Flexure Stress: σ = M·y / I (1 cm⁴ = 10⁴ mm⁴); Rect Section: σ = 6M / (bd²)',
      'SSB Deflection (UDL): δ_max = 5wL⁴ / (384 EI); SSB Point Load M_max = Pab / L',
      'Masonry No-Tension Limit: e_max = B / 6 (Middle-Third Rule)',
      'IS 456 Stirrup Spacing: s_v = (0.87 · f_y · A_sv · d) / (V_u - τ_c·b·d)'
    ],
    examTraps: [
      'Always convert Moment of Inertia from cm⁴ to mm⁴ (× 10⁴) and kN·m to N·mm (× 10⁶) before plugging into σ = My/I!',
      'Suspension cable under uniform deck load = PARABOLA; hanging under its own weight alone = CATENARY.'
    ],
    mindMap: {
      root: 'Structures & Tall Systems',
      color: '#1e3a8a',
      branches: [
        {
          id: 'b1s1',
          title: 'Beams, Masonry & Columns',
          hook: 'σ = My/I • e = B/6 • λ = L_e / r_min',
          nodes: [
            { label: 'Beam Bending', detail: 'SSB UDL M = wL²/8; Point load M = Pab/L; Cantilever M = PL.', formula: 'σ = My/I' },
            { label: 'Deflection & Middle-Third', detail: 'SSB δ = 5wL⁴/(384EI); Masonry cracks if e > B/6.' },
            { label: 'Slenderness Ratio', detail: 'Effective length / least radius of gyration.' }
          ]
        },
        {
          id: 'b1s2',
          title: 'RCC Design (IS 456)',
          hook: 'Footing = √(P·FOS/SBC) • Stirrup V_us = V_u - τ_c·b·d',
          nodes: [
            { label: 'Square Footing', detail: 'B = √(Load × FOS / SBC).' },
            { label: 'Shear Stirrups', detail: 's_v = 0.87 f_y A_sv d / (V_u - τ_c b d).', formula: 's_v = 0.87fy·Asv·d / Vus' },
            { label: 'Cable & Prestress', detail: 'UDL deck → Parabola; High-strength Tendon → Prestress.' }
          ]
        },
        {
          id: 'b1s3',
          title: 'Tall & Long-Span Systems',
          hook: 'Sears=Bundled • Hancock=Trussed • Taipei=Outrigger • Lotus=Shell',
          nodes: [
            { label: 'Tall Tubes', detail: 'Empire (Shear Truss), Hancock (Trussed Tube), Taipei 101 (Outrigger), Sears (Bundled).' },
            { label: 'Slabs & Shells', detail: 'Flat slab = Plate action; Waffle = 2-way grid; Lotus = Shell; Tensegrity = floating compression.' }
          ]
        }
      ]
    }
  },
  {
    id: 'b1-services-sustainability',
    group: 'Part B1',
    code: 'B1.3',
    title: 'Building Physics, HVAC, Lighting, Acoustics & Green Ratings',
    weightageHint: 'Very High Yield • 8–10 Marks',
    summary: 'Covers thermal comfort (Olgyay, PMV, thermal conductivity, sol-air), psychrometrics, illumination & LPD, Sabine acoustics & NRC, HVAC cycle & refrigerants, escalators, and GRIHA/ECBC/international ratings.',
    sections: [
      {
        heading: 'Climatology, Heat Transfer & Comfort Indices',
        bullets: [
          '<strong>Thermal Units:</strong> Thermal conductivity ($k$) = <strong>$\\text{W}/(\\text{m}\\cdot\\text{K})$</strong>; U-value (transmittance) = <strong>$\\text{W}/(\\text{m}^2\\cdot\\text{K})$</strong>; R-value = $\\text{m}^2\\cdot\\text{K}/\\text{W}$.',
          '<strong>Thermal Inertia & Climate:</strong> Walls with <strong>high thermal inertia</strong> (heavy mass + long time lag) suit <strong>Hot-Dry</strong> and composite climates with wide diurnal temperature swings.',
          '<strong>Sol-Air Temperature:</strong> $T_{sa} = T_o + \\frac{\\alpha I}{h_o} - \\text{LW correction}$.',
          '<strong>Psychrometric Chart:</strong> Lines of constant <strong>Wet-Bulb Temperature (WBT)</strong> are nearly parallel to lines of constant <strong>Enthalpy (Total Heat)</strong>.',
          '<strong>Comfort Charts & Indices:</strong> <strong>Victor Olgyay\'s Bioclimatic Chart</strong> plots <em>Dry-Bulb Temp vs Relative Humidity</em>; <strong>PMV</strong> (Predicted Mean Vote — Fanger, $-3$ to $+3$); <strong>Effective Temperature (ET)</strong>.'
        ]
      },
      {
        heading: 'Illumination Engineering & Acoustics',
        bullets: [
          '<strong>Daylight Factor (DF):</strong> Ratio of indoor illumination at a working point to simultaneous outdoor unobstructed sky illumination ($DF = SC + ERC + IRC$).',
          '<strong>Inverse Square & Cosine Law:</strong> $E = \\frac{I \\cos\\theta}{d_{\\text{slant}}^2} = \\frac{I \\cos^3\\theta}{h_{\\text{vertical}}^2}$ (if $h$ is vertical height and $\\theta$ is incidence angle!).',
          '<strong>Lighting Power Density (LPD):</strong> Unit $= \\mathbf{\\text{W}/\\text{m}^2}$ ($\\text{LPD} = \\frac{\\text{Required Lux}}{\\text{Luminous Efficacy (lm/W)}}$). <strong>EPI (Energy Performance Index)</strong> $= \\mathbf{\\text{kWh}/\\text{m}^2/\\text{year}}$.',
          '<strong>Acoustic Units & Metrics:</strong> Sound Pressure Level = <strong>dB</strong>; Loudness Level = <strong>Phon</strong>; Sound Intensity = <strong>$\\text{W}/\\text{m}^2$</strong>; Sound Power = <strong>W</strong>; Sound Absorption = <strong>Sabin</strong> (or $\\text{m}^2\\text{ sabin}$); <strong>NRC</strong> = arithmetic average of absorption coefficients at 250, 500, 1000, 2000 Hz.',
          '<strong>Sabine\'s Reverberation Time:</strong> $RT_{60} = \\frac{0.161 \\cdot V}{A}$ (or $\\frac{0.16 \\cdot V}{A}$), where $A = \\sum (\\alpha_i S_i)$. Open windows/doors have $\\alpha = 1.0$. In room decay graph, a delayed sharp spike = <strong>Echo</strong>.'
        ]
      },
      {
        heading: 'HVAC, Escalators & Green Rating Systems',
        bullets: [
          '<strong>Unitary AC Refrigeration Cycle (4 Components):</strong> <strong>Compressor</strong> (low-P gas $\\rightarrow$ high-P hot gas) $\\rightarrow$ <strong>Condenser</strong> (rejects heat outside) $\\rightarrow$ <strong>Expansion Valve</strong> (drops pressure) $\\rightarrow$ <strong>Evaporator</strong> (absorbs room heat indoors).',
          '<strong>HVAC Dampers & Refrigerants:</strong> <strong>Dampers</strong> = movable plates/valves regulating <strong>airflow</strong> in ducts. <strong>R-32</strong> has ODP = 0 and much lower GWP (~675) than R-134a (~1430), R-410A (~2088), or ozone-depleting CFC-12 / HCFC-22.',
          '<strong>Building Tech Matches:</strong> <em>BIPV</em> = Power generation; <em>PIR</em> = Motion detection; <em>OLED</em> = Lighting; <em>FCU</em> = Air conditioning.',
          '<strong>Escalators:</strong> Standard angle of inclination with horizontal = <strong>$30^\\circ - 35^\\circ$</strong>.',
          '<strong>Green Ratings & ECBC:</strong> <strong>GRIHA</strong> (India — min <strong>50/100 points</strong> for 1-star certification), <strong>CASBEE</strong> (Japan), <strong>Green Mark</strong> (Singapore), <strong>Estidama</strong> (UAE/Abu Dhabi), <strong>BREEAM</strong> (UK), <strong>LEED</strong> (USA). <strong>ECBC 2017</strong> regulates commercial envelope (U-values, WWR), HVAC, lighting (LPD), and electrical systems.'
        ]
      }
    ],
    formulas: [
      'Illuminance: E = (I · cos θ) / d_slant² = (I · cos³ θ) / h_vert²',
      'Lighting Power Density (W/m²) = Illuminance (lux) / Efficacy (lm/W)',
      'Sabine RT₆₀ = 0.161 × Volume (m³) / Total Absorption (sabins)',
      'Sol-Air Temp: T_sa = T_o + (α · I / h_o)'
    ],
    examTraps: [
      'In illumination problems, check whether the given distance is vertical height h (use cos³θ / h²) or direct slant distance d (use cosθ / d²)!',
      'Lighting Power Density unit is W/m² (NOT cd/m², which is luminance!).',
      'Open doors/windows have absorption coefficient α = 1.0 — when opening windows of area A_w, add A_w × (1 - α_closed) to total absorption!'
    ],
    mindMap: {
      root: 'Physics, Services & Green',
      color: '#0891b2',
      branches: [
        {
          id: 'b1p1',
          title: 'Climatology & Heat',
          hook: 'k = W/m·K • WBT ∥ Enthalpy • Olgyay = DBT vs RH',
          nodes: [
            { label: 'Thermal Props', detail: 'Conductivity k = W/(m·K); High inertia fits Hot-Dry climates.' },
            { label: 'Psychrometrics & Comfort', detail: 'WBT parallel to Enthalpy; Olgyay (DBT vs RH); PMV comfort index.' },
            { label: 'Sol-Air Temp', detail: 'T_sa = T_o + αI/h_o.', formula: 'Tsa = To + αI/ho' }
          ]
        },
        {
          id: 'b1p2',
          title: 'Lighting & Acoustics',
          hook: 'LPD = Lux/Efficacy • RT₆₀ = 0.161V/A • Phon = Loudness',
          nodes: [
            { label: 'Lighting Equations', detail: 'E = I cos³θ / h²; LPD (W/m²) = Lux / Efficacy.', formula: 'LPD = Lux/η' },
            { label: 'Sabine & NRC', detail: 'RT₆₀ = 0.161V/A; NRC = avg α at 4 frequencies; Open window α = 1.', formula: 'RT = 0.161V/A' },
            { label: 'Units Check', detail: 'dB (SPL), Phon (Loudness), W/m² (Intensity), Sabin (Absorption).' }
          ]
        },
        {
          id: 'b1p3',
          title: 'HVAC, Escalators & Ratings',
          hook: 'Evap cools room • Dampers = air • GRIHA ≥ 50',
          nodes: [
            { label: 'AC Cycle & Equipment', detail: 'Evaporator cools indoors; Damper regulates airflow; R-32 low GWP.' },
            { label: 'BIPV/PIR/OLED/FCU', detail: 'Power / Motion / Lighting / Air conditioning; Escalator 30°–35°.' },
            { label: 'Rating Countries', detail: 'GRIHA (India ≥50), CASBEE (Japan), Green Mark (SG), Estidama (UAE).' }
          ]
        }
      ]
    }
  }
);
