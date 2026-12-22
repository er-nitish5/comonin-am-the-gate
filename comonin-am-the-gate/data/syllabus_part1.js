window.GATE_APP_DATA = window.GATE_APP_DATA || {};
window.GATE_APP_DATA.syllabus = window.GATE_APP_DATA.syllabus || [];

window.GATE_APP_DATA.syllabus.push(
  {
    id: 'ga-verbal',
    group: 'GA',
    code: 'GA.1',
    title: 'Verbal Aptitude: Grammar, Analogies & Inference',
    weightageHint: 'High Yield • 4–5 Marks',
    summary: 'Evaluates subject-verb precision, relative pronouns, word-intensity analogies, narrative sequencing, and strict logical inference from short passages.',
    sections: [
      {
        heading: 'Core Grammar & Usage Traps in GATE',
        bullets: [
          '<strong>Relative Pronoun Case & Verb Match:</strong> Use <code>It is I who am...</code> (verb agrees with antecedent <code>I</code>, not <code>who</code>), and <code>to whom</code> when the pronoun is the object of a preposition (e.g. <em>owed their lives to whom</em>).',
          '<strong>Collective Nouns (Indian vs Contextual Usage):</strong> Singular verb when acting as one body (<em>Arun\'s family is here</em>); plural verb only when members clearly act individually/divided (<em>The committee are divided in their opinions</em>).',
          '<strong>Adverb Placement with Modals:</strong> Place limiting adverbs like <em>hardly / barely / scarcely</em> AFTER the modal auxiliary: <code>could barely walk</code> / <code>could hardly walk</code> (NOT <em>hardly could walk</em>).',
          '<strong>Homophones & Register:</strong> Distinguish <em>stairs vs stares</em>, <em>two vs too</em>, <em>vein vs vain</em>, and <em>taller</em> (persons/buildings) vs <em>longer</em> (horizontal length).'
        ]
      },
      {
        heading: 'Word Intensity & Analogy Chains',
        bullets: [
          '<strong>Degree / Intensity Analogies:</strong> Identify the gradient (mild → moderate → extreme), e.g., <code>sick → infirm → moribund</code> matches <code>silly → vain/fatuous → daft</code>.',
          '<strong>Semantic Relation Types:</strong> Collective nouns (<code>Fish : Shoal :: Lion : Pride</code>), Antonyms (<code>Verbosity : Brevity :: Insolence : Respect</code>), Agent-Action (<code>Planting : Seed :: Raising : Child</code>).'
        ]
      },
      {
        heading: 'Reading Inference & Narrative Sequencing',
        bullets: [
          '<strong>Strict Inference Rule:</strong> Never import outside knowledge. Conditional counter-factuals (<em>"If X had happened, Y would have..."</em>) strictly imply <strong>X did NOT happen</strong>.',
          '<strong>Para-Jumbles:</strong> Spot pronoun anchors (<em>this, it</em>), spatial transitions (<em>dark passage → bright kitchen → drawing room door</em>), and cause-effect links.'
        ]
      }
    ],
    formulas: [
      'Subject + Relative Pronoun → Verb agrees with Subject (I → am; You → are)',
      'Counterfactual: "If A had been true, B would have occurred" ⇒ A was FALSE'
    ],
    examTraps: [
      'Never use reflexive pronouns ("myself") as a standalone subject ("It is myself..." is incorrect).',
      'In Reading Comprehension, reject options with extreme quantifiers ("all", "never", "essential") unless explicitly stated in the passage.'
    ],
    mindMap: {
      root: 'Verbal Aptitude',
      color: '#1d4ed8',
      branches: [
        {
          id: 'gv1',
          title: 'Grammar Precision',
          hook: 'Match verb to antecedent & keep modals before adverbs',
          nodes: [
            { label: 'It is I who am', detail: 'Nominative "I" after linking verb "is"; verb "am" agrees with "I".' },
            { label: 'Could barely / hardly', detail: 'Adverb sits between modal ("could") and main verb ("walk").' },
            { label: 'Preposition + Whom', detail: '"To whom" when acting as object of preposition ("owed to").' },
            { label: 'Collective Nouns', detail: 'Arun\'s family IS (unit); Arun and Aparna ARE (compound plural).' }
          ]
        },
        {
          id: 'gv2',
          title: 'Analogies & Word Pairs',
          hook: 'Classify: Group / Intensity / Antonym / Action',
          nodes: [
            { label: 'Collective Groups', detail: 'Fish : Shoal :: Lion : Pride; Sheep : Flock.' },
            { label: 'Antonyms', detail: 'Verbosity : Brevity :: Insolence : Respect :: Candid : Reticent.' },
            { label: 'Intensity Gradients', detail: 'sick → infirm → moribund :: silly → vain → daft.' },
            { label: 'Homophone Traps', detail: 'stairs/stares, two/too, complement/compliment.' }
          ]
        },
        {
          id: 'gv3',
          title: 'Inference & Sequencing',
          hook: 'Stay 100% inside the passage text',
          nodes: [
            { label: 'Counterfactual Logic', detail: '"Had it succeeded, he would have..." strictly proves it did NOT succeed.' },
            { label: 'No Outside Facts', detail: 'Eliminate options claiming "essential" or "all" if passage says "some".' },
            { label: 'Spatial Flow in Jumbles', detail: 'Track physical movement and cause → pause → reaction.' }
          ]
        }
      ]
    }
  },
  {
    id: 'ga-quant',
    group: 'GA',
    code: 'GA.2',
    title: 'Quantitative Aptitude: Arithmetic, Series & Probability',
    weightageHint: 'High Yield • 5–6 Marks',
    summary: 'Covers time-speed-distance, geometric/infinite progressions, digit constraints, permutations, probability, ratios, and percentages.',
    sections: [
      {
        heading: 'Progressions, Logarithms & Algebraic Identities',
        bullets: [
          '<strong>Infinite Geometric Series:</strong> For $|r| < 1$, $S_\\infty = \\frac{a}{1-r}$. GATE frequently interleaves two GP series (e.g., powers of $1/2$ and $1/3$).',
          '<strong>Logarithm Symmetry:</strong> $a^{\\log_b c} = c^{\\log_b a}$ (since taking $\\log_b$ of both sides yields $\\log_b c \\cdot \\log_b a$).',
          '<strong>Natural Number Sums:</strong> First $n$ natural numbers $= \\frac{n(n+1)}{2}$; first $n$ odd numbers $= n^2$; first $n$ even numbers $= n(n+1)$.'
        ]
      },
      {
        heading: 'Speed, Distance, Time & Mensuration Scaling',
        bullets: [
          '<strong>Two-Part Speed Problems:</strong> Split total distance $D$ into $d_1$ and $D-d_1$; equate $\\frac{d_1}{v_1} + \\frac{D-d_1}{v_2} = T_{\\text{total}}$.',
          '<strong>Percentage Volume Change:</strong> If radius & height of a cone/cylinder each increase by $10\\%$, volume scales by $(1.1)^3 = 1.331 \\Rightarrow 33.1\\%$ increase.',
          '<strong>Right-Angle Distance Traps:</strong> Check whether two moving objects start together or if one pauses; compare radial distances $\\sqrt{x^2+y^2}$ or along axes.'
        ]
      },
      {
        heading: 'Counting, Divisibility & Probability',
        bullets: [
          '<strong>Divisibility by 3:</strong> Sum of digits must be a multiple of 3. List valid non-repeating digit subsets first, then multiply each valid 4-digit subset by $4! = 24$.',
          '<strong>Binomial Probability:</strong> $P(X=k) = \\binom{n}{k} p^k (1-p)^{n-k}$. Works cleanly for coin/child birth ($p=1/2$) and match win/draw/loss problems.'
        ]
      }
    ],
    formulas: [
      'Infinite GP: S∞ = a / (1 - r) for |r| < 1',
      'Exponential Log Identity: n^(log₁₀ m) = m^(log₁₀ n)',
      'Volume Scaling: V_new / V_old = (1 + r%)² × (1 + h%)',
      'Binomial: P(k successes in n trials) = C(n,k) × p^k × (1-p)^(n-k)'
    ],
    examTraps: [
      'In "percent increase of cone/cylinder volume", do not just multiply 10% × 3 = 30%; compound scaling gives 33.1%.',
      'For probability of matches with win/draw/loss, "not winning" includes BOTH draw and loss ($1 - p_{\\text{win}}$).'
    ],
    mindMap: {
      root: 'Quantitative Aptitude',
      color: '#0284c7',
      branches: [
        {
          id: 'gq1',
          title: 'Series & Algebra',
          hook: 'Split interleaved GPs & take logs on exponents',
          nodes: [
            { label: 'Interleaved GP', detail: 'Group 1/2^k and 1/3^k separately; sum a/(1-r).', formula: 'S = a/(1-r)' },
            { label: 'Sum of Odd Numbers', detail: 'Sum of first n odds = n²; first 2n naturals = n(2n+1).' },
            { label: 'Log Exponent Symmetry', detail: 'x = n^(log m) equals y = m^(log n) always.' }
          ]
        },
        {
          id: 'gq2',
          title: 'Speed, Time & Scaling',
          hook: 'Separate stop-time from run-time; cube linear ratios',
          nodes: [
            { label: 'Split Journey T = d₁/v₁ + d₂/v₂', detail: 'Solve for d₁ directly without guessing.' },
            { label: 'Volume Scaling Factor', detail: 'r,h +10% ⇒ 1.1³ = 1.331 (+33.1%).' },
            { label: 'Geometric Mean', detail: 'GM of (a,b,c) = (abc)^(1/3).' }
          ]
        },
        {
          id: 'gq3',
          title: 'Counting & Probability',
          hook: 'Filter valid digit sums first, then permute',
          nodes: [
            { label: 'Divisible by 3', detail: 'Check 4-digit subsets whose sum ≡ 0 (mod 3), then × 24.' },
            { label: 'Digit Factorization', detail: 'e.g. Product = 70 = 2 × 5 × 7 ⇒ unique digits {2,5,7}.' },
            { label: 'Binomial Trials', detail: 'C(n,k) p^k (1-p)^(n-k) for fixed independent events.' }
          ]
        }
      ]
    }
  },
  {
    id: 'ga-analytical-spatial',
    group: 'GA',
    code: 'GA.3',
    title: 'Analytical & Spatial Aptitude: Logic, Clocks & 3D Cuts',
    weightageHint: 'High Yield • 4–5 Marks',
    summary: 'Tests deduction (syllogisms), comparative ranking, clock-hand coincidence, planar graph coloring, and 3D spatial slicing/assembling.',
    sections: [
      {
        heading: 'Analytical Reasoning & Clock Math',
        bullets: [
          '<strong>Syllogisms (Venn Rule):</strong> <em>"Some A are B" + "All B are C"</em> strictly guarantees <strong>"Some A are C"</strong>. Never infer "All A are C" or "All C are A".',
          '<strong>Clock Hand Crossings:</strong> Minute & second hands cross <strong>59 times in 60 minutes</strong> (every $\\frac{60}{59}$ min $\\approx 61.017$ s). In 30 minutes (09:15:00 to 09:45:00), floor($30 \\times \\frac{59}{60}$) = <strong>29 crossings</strong> (specifically if strictly counting cycles, check exact boundary angles!).',
          '<strong>Comparative Orderings:</strong> Convert verbal chains ("X is harder than Y", "Z is easier than W") into a strict inequality arrow diagram before comparing pairs.'
        ]
      },
      {
        heading: 'Spatial Aptitude & Planar Coloring',
        bullets: [
          '<strong>3D Cross-Sections:</strong> Two identical cones joined at their circular base sliced through BOTH apexes cut two congruent triangles base-to-base $\\Rightarrow$ <strong>Rhombus</strong> (4 equal sides = slant height).',
          '<strong>Map / Region Coloring:</strong> By the Four Color Theorem, any planar map needs $\\le 4$ colors. Check if the adjacency graph contains an odd cycle (needs 3 colors) or a 4-clique / odd wheel (needs 4 colors).',
          '<strong>Mirror Lines & Symmetry:</strong> Isosceles triangle (1), Rectangle (2), Equilateral triangle (3), Square (4), Regular $n$-gon ($n$), Circle ($\\infty$).'
        ]
      }
    ],
    formulas: [
      'Minute–Second Hand Crossing Period = 3600 / 59 seconds ≈ 61.017 s',
      'Hour–Minute Hand Crossing Period = 720 / 11 minutes ≈ 65.45 min (11 times / 12 hrs)',
      'Line of Symmetry for Regular n-gon = n; Circle = ∞'
    ],
    examTraps: [
      'Shared corner points (single vertex touch) do NOT count as shared edges in map-coloring questions unless stated.',
      'Be careful when slicing a double-cone: perpendicular to axis = Circle; tilted = Ellipse; through both apexes = Rhombus.'
    ],
    mindMap: {
      root: 'Analytical & Spatial',
      color: '#0369a1',
      branches: [
        {
          id: 'gas1',
          title: 'Logic & Ordering',
          hook: 'Draw Venn circles & strict > inequality chains',
          nodes: [
            { label: 'Syllogism Core', detail: 'Some A are B + All B are C ⇒ Some A are C.' },
            { label: 'Difficulty Chains', detail: 'Rewrite "easier than" as < and rank all items on one line.' },
            { label: 'Clock Crossings', detail: 'Second vs Minute = 59/hr; Minute vs Hour = 11 per 12 hrs.' }
          ]
        },
        {
          id: 'gas2',
          title: 'Spatial Slicing & Shapes',
          hook: 'Trace the cutting plane through vertices & symmetry axes',
          nodes: [
            { label: 'Double Cone Cut', detail: 'Plane through both apexes = Rhombus (4 equal slant edges).' },
            { label: 'Symmetry Lines', detail: 'Isosceles (1) < Equilateral (3) < Square (4) < Circle (∞).' },
            { label: '2D Piece Assembly', detail: 'Check area count + unique edge notches & rotation parity.' }
          ]
        },
        {
          id: 'gas3',
          title: 'Planar Coloring',
          hook: 'Spot triangles (3) and central hubs with odd outer rings (4)',
          nodes: [
            { label: 'Bipartite (2 Colors)', detail: 'No odd cycles in region adjacency graph.' },
            { label: '3 Colors', detail: 'Triangles / even wheels around a center.' },
            { label: '4 Colors', detail: 'Odd wheel (center surrounded by 3, 5, 7 neighbors).' }
          ]
        }
      ]
    }
  },
  {
    id: 'a1-graphics-composition',
    group: 'Part A',
    code: 'A.1a',
    title: 'Architectural Graphics, Projections, Color & CAD/BIM',
    weightageHint: 'High Yield • 6–8 Marks',
    summary: 'Covers orthographic/perspective projections, scale conversions, engineering curves, Munsell & digital color systems, Ching\'s design principles, and CAD/BIM tools.',
    sections: [
      {
        heading: 'Projections, Perspective Geometry & Scales',
        bullets: [
          '<strong>Projection Families:</strong> Maps and architectural plans/elevations are <strong>Orthographic Projections</strong> (parallel projectors perpendicular to projection plane). Isometric axes sit at $120^\\circ$ in 2D with true-scale foreshortening factor $\\approx 0.816$.',
          '<strong>Perspective Height Formula:</strong> For a vertical line $AB$ on the Ground Plane behind Picture Plane ($PP$), perceived height $h\' = H_{AB} \\times \\frac{d(\\text{SP to PP})}{d(\\text{SP to AB})}$ (by similar triangles; SP height only sets the Horizon Line!).',
          '<strong>Two-Point Perspective Nomenclature:</strong> <strong>SP</strong> = Station Point, <strong>PP</strong> = Picture Plane, <strong>HL</strong> = Horizon Line (eye level), <strong>GL</strong> = Ground Line, <strong>VP</strong> = Vanishing Point.',
          '<strong>Area Scale vs Linear Scale:</strong> $\\text{Linear Scale} = \\sqrt{\\text{Area Scale}}$. Convert units carefully: $1\\text{ m}^2 = 10^4\\text{ cm}^2$; $1\\text{ hectare} = 10^4\\text{ m}^2 = 10^8\\text{ cm}^2$.'
        ]
      },
      {
        heading: 'Engineering Curves & Solid Geometry',
        bullets: [
          '<strong>Cycloid / Epicycloid / Hypocycloid:</strong> Circle rolling on straight line = <em>Cycloid</em>; outside another circle = <em>Epicycloid</em>; <strong>inside another circle = Hypocycloid</strong>. Unwinding taut string = <em>Involute</em>.',
          '<strong>Cone Resting on Generator:</strong> Base radius $r$, axis $h \\Rightarrow$ base angle with HP $= \\arctan(h/r)$; axis angle with HP $= \\arctan(r/h)$.',
          '<strong>Section of Prisms:</strong> For a cut vertical prism, compute surface area of each vertical face as width $\\times$ average height on the cutting plane.'
        ]
      },
      {
        heading: 'Color Theory & Design Principles (Ching)',
        bullets: [
          '<strong>Munsell Color System:</strong> <strong>Hue</strong> = angular position (color family); <strong>Value</strong> = vertical axis (lightness/darkness); <strong>Chroma</strong> = radial distance from neutral core (purity/saturation). <em>Tint</em> = +White; <em>Shade</em> = +Black; <em>Tone</em> = +Grey.',
          '<strong>Additive vs Subtractive Color:</strong> Light (<strong>RGB</strong>) primary $\\rightarrow$ secondary is <strong>Cyan, Magenta, Yellow (CMY)</strong>. Print (<strong>CMYK</strong>): <strong>K = Key (Black)</strong>. Opposite colors on wheel = <em>Complementary</em>.',
          '<strong>Ordering Principles (Ching):</strong> <em>Axis</em> (symmetry/balance), <em>Symmetry</em> (balanced distribution across line/point), <em>Hierarchy</em> (importance by size/shape/placement), <em>Rhythm</em> (recurring patterns), <em>Datum</em> (line/plane/volume gathering irregular elements), <em>Transformation</em>.'
        ]
      },
      {
        heading: 'Computer Applications (CAD, BIM & Simulation)',
        bullets: [
          '<strong>AutoCAD Commands:</strong> <code>LOFT</code> (3D solid across cross-sections), <code>TABSURF</code> (swept mesh along straight direction vector), <code>RULESURF</code> (ruled surface between 2 curves), <code>REVSURF</code>, <code>EDGESURF</code> (Coons patch from 4 edges), <code>AR</code> (Array), <code>CHA</code> (Chamfer bevels edges).',
          '<strong>Software Categories:</strong> Vector Graphics = <em>Inkscape, CorelDRAW, Illustrator</em>; Raster = <em>GIMP, Photoshop</em>; Energy Modeling = <em>eQuest, OpenStudio, DesignBuilder</em>; Visual Programming = <em>Grasshopper</em>; Acoustics = <em>Odeon</em>; Structural = <em>STAAD, ETABS</em>.',
          '<strong>BIM & Interoperability:</strong> <strong>4D BIM = Construction Schedule (Time)</strong>, <strong>5D BIM = Construction Costing</strong>, 6D = Sustainability, 7D = Facility Management. <strong>IFC (Industry Foundation Classes)</strong> is the open object-oriented interoperability schema.'
        ]
      }
    ],
    formulas: [
      'Perspective Height: h\' = H × (Dist_SP_to_PP / Dist_SP_to_Object)',
      'Linear Scale Denominator: S = √(Actual Area / Drawing Area) [in same units]',
      '1 Hectare = 10,000 m² = 10⁸ cm²',
      'BIM Dimensions: 3D (Geometry) → 4D (Time) → 5D (Cost) → 6D (Sustainability) → 7D (FM)'
    ],
    examTraps: [
      'In perspective height calculations, SP height above ground sets the Horizon Line height, NOT the scaling ratio along sightlines.',
      'CMYK "K" stands for Key (Black), NOT "Khaki" or "Kelvin".',
      'In AutoCAD, BREAK is BR (not BRK), and EXPLODE is X (not DSXL).'
    ],
    mindMap: {
      root: 'Graphics, Color & BIM',
      color: '#2563eb',
      branches: [
        {
          id: 'a1g1',
          title: 'Projections & Perspective',
          hook: 'Maps = Orthographic; Scale = √(Area ratio)',
          nodes: [
            { label: 'Perspective Scaling', detail: 'h\' = H × (SP→PP / SP→Obj).', formula: 'h\' = H(d₁/d₂)' },
            { label: 'Area Scale Trap', detail: '1:500 linear ⇒ 1:250,000 area.' },
            { label: 'Rolling Curves', detail: 'Inside circle = Hypocycloid; string unwind = Involute.' }
          ]
        },
        {
          id: 'a1g2',
          title: 'Color & Composition',
          hook: 'Munsell: Hue-Angle, Value-Vertical, Chroma-Radial',
          nodes: [
            { label: 'Munsell Tree', detail: 'Hue (angle), Value (vertical lightness), Chroma (radial saturation).' },
            { label: 'RGB vs CMYK', detail: 'Additive RGB secondaries = CMY; K = Key Black.' },
            { label: 'Ching Principles', detail: 'Datum gathers pattern; Hierarchy signals rank; Rhythm repeats.' }
          ]
        },
        {
          id: 'a1g3',
          title: 'CAD & BIM Stack',
          hook: '4D Time, 5D Cost, IFC = Interoperability',
          nodes: [
            { label: 'AutoCAD 3D', detail: 'LOFT (cross-sections), TABSURF (curve along straight vector), CHA (chamfer).' },
            { label: 'Vector vs Raster', detail: 'Inkscape/Corel = Vector; GIMP/Photoshop = Raster.' },
            { label: 'Sim Tools', detail: 'OpenStudio/eQuest (Energy), STAAD/ETABS (Structure), Grasshopper (Parametric).' }
          ]
        }
      ]
    }
  },
  {
    id: 'a1-anthropometrics-codes',
    group: 'Part A',
    code: 'A.1b',
    title: 'Anthropometrics, Universal Design & Building Byelaws (NBC)',
    weightageHint: 'Very High Yield • 6–8 Marks',
    summary: 'Covers Ron Mace\'s 7 Principles of Universal Design, barrier-free dimensions (CPWD/Harmonized Guidelines), and NBC 2016 fire safety, staircase & lift regulations.',
    sections: [
      {
        heading: '7 Principles of Universal Design (Ron Mace)',
        bullets: [
          '1. <strong>Equitable Use:</strong> Useful & marketable to people with diverse abilities.',
          '2. <strong>Flexibility in Use:</strong> Accommodates wide preferences and abilities (left/right handed).',
          '3. <strong>Simple and Intuitive Use:</strong> Easy to understand regardless of experience or language.',
          '4. <strong>Perceptible Information:</strong> Communicates necessary info effectively (tactile, visual, audible).',
          '5. <strong>Tolerance for Error:</strong> <em>Minimizes hazards and adverse consequences of accidental or unintended actions.</em>',
          '6. <strong>Low Physical Effort:</strong> Used efficiently with minimum fatigue.',
          '7. <strong>Size and Space for Approach & Use:</strong> Appropriate reach and maneuvering space regardless of body size/posture.'
        ]
      },
      {
        heading: 'Barrier-Free Standards (NBC 2016 & CPWD / Harmonized Guidelines)',
        bullets: [
          '<strong>Doorway Clear Opening:</strong> Minimum <strong>900 mm</strong> clear width for single wheelchair access (corridor min 1200–1500 mm for passing).',
          '<strong>Wheelchair Turning Circle:</strong> Minimum <strong>1500 mm diameter</strong> clear space for $360^\\circ$ turn.',
          '<strong>Wheelchair Ramps:</strong> Maximum permissible gradient <strong>1 : 12</strong>. Mandatory intermediate landing of <strong>1.5 m</strong> length after every <strong>9.0 m</strong> horizontal run (and at start/end/turns). Min clear width 1200–1500 mm.',
          '<strong>Handrails:</strong> Dual height at <strong>750–800 mm</strong> and <strong>900 mm</strong>, extending 300 mm beyond top and bottom.'
        ]
      },
      {
        heading: 'NBC 2016 Fire Safety, Exits & Lifts',
        bullets: [
          '<strong>Dead-End Corridor Travel Distance (Assembly & Institutional):</strong> Maximum <strong>6 m</strong> to an exit (general travel distance to exit varies 22.5–30 m by occupancy).',
          '<strong>High-Rise Fire Staircase:</strong> Prevent smoke ingress via mechanical <strong>Pressurization</strong> (positive air pressure relative to corridor).',
          '<strong>Automatic Rescue Device (ARD):</strong> Mandatory lift safety device that brings a stuck lift car to the <strong>nearest landing level</strong> and opens doors during power failure.'
        ]
      }
    ],
    formulas: [
      'Ramp Horizontal Run = Vertical Rise × Slope Denominator (e.g. 0.9 m × 12 = 10.8 m)',
      'Total Ramp Length = Ramp Run + (Number of Intermediate Landings × 1.5 m)',
      'Intermediate Landings needed = floor(Ramp Run / 9 m) [when Ramp Run > 9 m]'
    ],
    examTraps: [
      'When calculating ramp length for 900 mm rise at 1:12: 10.8 m exceeds 9 m, so add 1 intermediate landing of 1.5 m ⇒ 12.3 m (do NOT forget the landing!).',
      'Dead-end corridor max length for Assembly/Institutional is 6 m (even though main exit travel distance is 30 m).'
    ],
    mindMap: {
      root: 'Universal Design & NBC',
      color: '#0f766e',
      branches: [
        {
          id: 'a1u1',
          title: '7 Universal Principles',
          hook: 'EF-SP-TLS: Equitable, Flexible, Simple, Perceptible, Tolerance, Low-effort, Size',
          nodes: [
            { label: 'Tolerance for Error', detail: 'Minimizes hazards from accidental/unintended actions.' },
            { label: 'Perceptible Info', detail: 'Braille, tactile paving, audio cues + high contrast.' },
            { label: 'Equitable & Flexible', detail: 'Same entrance for all; usable left or right handed.' }
          ]
        },
        {
          id: 'a1u2',
          title: 'Wheelchair Dimensions',
          hook: '900 door • 1500 turn • 1:12 ramp • 9m/1.5m landing',
          nodes: [
            { label: 'Door Clear Width', detail: '900 mm minimum clear opening (NBC 2016).' },
            { label: 'Turning Circle', detail: '1500 mm diameter clear turning space.' },
            { label: 'Ramp Geometry', detail: 'Max slope 1:12; 1.5 m landing after every 9 m run.', formula: 'L = Rise×12 + 1.5×k' }
          ]
        },
        {
          id: 'a1u3',
          title: 'NBC Fire & Lifts',
          hook: '6m dead-end • Pressurized stairs • ARD nearest landing',
          nodes: [
            { label: 'Dead-End Corridor', detail: 'Max 6 m for Assembly & Institutional occupancies.' },
            { label: 'Smoke Control', detail: 'Staircase Pressurization stops smoke ingress.' },
            { label: 'Lift Safety (ARD)', detail: 'Automatic Rescue Device moves lift to nearest floor.' }
          ]
        }
      ]
    }
  },
  {
    id: 'a2-project-mgmt',
    group: 'Part A',
    code: 'A.2a',
    title: 'Project Management (CPM / PERT), Estimation & Depreciation',
    weightageHint: 'Very High Yield • 6–8 Marks',
    summary: 'Covers CPM forward/backward pass, float types, PERT beta distribution, project crashing, material/excavation estimation, and depreciation valuation.',
    sections: [
      {
        heading: 'CPM Network Analysis & Float Equations',
        bullets: [
          '<strong>Forward Pass:</strong> Calculates <strong>Early Start (ES)</strong> and <strong>Early Finish (EF)</strong> left-to-right ($EF = ES + D$; take MAX at merge nodes).',
          '<strong>Backward Pass:</strong> Calculates <strong>Late Finish (LF)</strong> and <strong>Late Start (LS)</strong> right-to-left ($LS = LF - D$; take MIN at burst nodes).',
          '<strong>Critical Path:</strong> Sequence of activities with <strong>longest total duration</strong> and <strong>zero Total Float</strong>.',
          '<strong>Float Formulas:</strong><br/>• <strong>Total Float ($TF$):</strong> $LF - EF = LS - ES$<br/>• <strong>Free Float ($FF$):</strong> $ES_{\\text{successor}} - EF = TF - \\text{Head Slack}$<br/>• <strong>Interfering Float ($IF$):</strong> $TF - FF = \\text{Head Event Slack} = LF_{\\text{head}} - EF_{\\text{head}}$'
        ]
      },
      {
        heading: 'PERT Probabilistic Time & Crashing',
        bullets: [
          '<strong>PERT Three-Time Estimate:</strong> Optimistic ($t_o$), Most likely ($t_m$), Pessimistic ($t_p$).',
          '<strong>Expected Time:</strong> $t_e = \\frac{t_o + 4 t_m + t_p}{6}$; <strong>Standard Deviation:</strong> $\\sigma = \\frac{t_p - t_o}{6}$; <strong>Variance:</strong> $V = \\sigma^2$.',
          '<strong>Project Crashing:</strong> Shortening total project duration by crashing critical activities with the <strong>lowest cost slope</strong> ($\\frac{\\text{Crash Cost} - \\text{Normal Cost}}{\\text{Normal Time} - \\text{Crash Time}}$).'
        ]
      },
      {
        heading: 'Estimation, Units & Straight-Line Depreciation',
        bullets: [
          '<strong>Standard Measurement Units (IS 1200):</strong> <strong>DPC (Damp Proof Course)</strong> = $\\text{m}^2$ (sqm); <strong>Earthwork / Concrete</strong> = $\\text{m}^3$ (cum); <strong>Reinforcement Steel</strong> = $\\text{kg}$/quintal; <strong>Cornice / Skirting</strong> = running metre ($\text{m}$).',
          '<strong>Concrete Ingredient Estimation:</strong> Dry volume factor $\\approx 1.52\\text{ to }1.54 \\times \\text{wet volume}$. Nominal M20 = $1 : 1.5 : 3$ (sum = $5.5$); $1\\text{ bag cement} = 50\\text{ kg} \\approx 0.0347\\text{ m}^3$ (density $1440\\text{ kg/m}^3$).',
          '<strong>Equipment Output:</strong> $\\text{Output/day} = \\text{Working hrs} \\times \\frac{\\text{Effective min/hr}}{\\text{Cycle time}} \\times \\text{Bucket output}$.',
          '<strong>Straight-Line Depreciation:</strong> Annual depreciation $D = \\frac{\\text{Initial Cost } C - \\text{Salvage } S}{n}$. Book value after $t$ years $= C - D \\cdot t$.'
        ]
      }
    ],
    formulas: [
      'PERT Expected Time: t_e = (t_o + 4t_m + t_p) / 6; σ = (t_p - t_o) / 6',
      'Total Float = LF - EF = LS - ES; Interfering Float = TF - FF',
      'Cement Vol in Mix = (Wet Vol × 1.52) / (1 + fine + coarse)',
      'Straight-Line Book Value(t) = C - t × (C - S) / n'
    ],
    examTraps: [
      'Critical path is the LONGEST path through the network, NOT the shortest!',
      'DPC is measured in sqm (not cum), even though thickness (e.g. 25–40 mm) is specified in the item description.',
      'In PERT standard deviation, divide (t_p - t_o) by 6, NOT by 4.'
    ],
    mindMap: {
      root: 'CPM, PERT & Estimation',
      color: '#c2410c',
      branches: [
        {
          id: 'a2p1',
          title: 'CPM & Floats',
          hook: 'Forward = ES/EF; Backward = LS/LF; Critical = Longest',
          nodes: [
            { label: 'Total Float (TF)', detail: 'LF - EF (or LS - ES); = 0 on critical path.', formula: 'TF = LF - EF' },
            { label: 'Interfering Float', detail: 'TF - Free Float = Head slack.', formula: 'IF = TF - FF' },
            { label: 'Crashing', detail: 'Reduce critical path via min cost slope activity.' }
          ]
        },
        {
          id: 'a2p2',
          title: 'PERT & Statistics',
          hook: 'Weighted 1-4-1 average over 6',
          nodes: [
            { label: 'Expected Time (t_e)', detail: '(o + 4m + p) / 6.', formula: 't_e = (o+4m+p)/6' },
            { label: 'Std Deviation (σ)', detail: '(p - o) / 6.', formula: 'σ = (p-o)/6' },
            { label: 'Path Variance', detail: 'Sum of variances along critical path.' }
          ]
        },
        {
          id: 'a2p3',
          title: 'Quantities & Valuation',
          hook: 'Dry factor 1.52–1.54 • DPC in sqm • Straight-line BV',
          nodes: [
            { label: 'Concrete M20 Mix', detail: '1:1.5:3 (sum 5.5); 1 bag = 0.0347 m³ / 50 kg.' },
            { label: 'IS 1200 Units', detail: 'DPC/Plaster = sqm; RCC = cum; Steel = kg.' },
            { label: 'Depreciation', detail: 'BV = C - t(C - S)/n.' }
          ]
        }
      ]
    }
  },
  {
    id: 'a2-practice-structures',
    group: 'Part A',
    code: 'A.2b',
    title: 'Professional Practice (CoA), Tendering & Seismic Design',
    weightageHint: 'High Yield • 5–7 Marks',
    summary: 'Covers the Architects Act 1972, CoA professional conduct & liability, tendering sequence, NBC project lifecycle, and seismic architectural configurations.',
    sections: [
      {
        heading: 'Council of Architecture (CoA) & Architects Act 1972',
        bullets: [
          '<strong>Core Statutory Mandates of CoA:</strong> (1) Register architects & protect the title "Architect", (2) Maintain <strong>minimum standards of architectural education</strong> in India, (3) Maintain <strong>standards of professional conduct & ethics</strong>.',
          '<strong>CoA Does NOT Regulate:</strong> Master plan standards (handled by urban planning authorities/TCPO) or building material standards (handled by BIS / NBC).',
          '<strong>Architect\'s Liability (CoA Handbook 2015):</strong> Architect IS liable if the client suffers loss due to lack of proper professional care/service. Architect is <strong>NOT liable</strong> if the building is used for an unintended purpose or unauthorized alterations are made by the owner/occupant.'
        ]
      },
      {
        heading: 'Tendering Sequence & NBC Project Lifecycle',
        bullets: [
          '<strong>Tender Procurement Sequence:</strong> <strong>NIT</strong> (Notice Inviting Tender) $\\rightarrow$ <strong>EMD</strong> (Earnest Money Deposit) $\\rightarrow$ <strong>Bid Opening</strong> $\\rightarrow$ <strong>LOI</strong> (Letter of Intent) $\\rightarrow$ <strong>Security Deposit (SD)</strong>.',
          '<strong>Contract Terms:</strong> <em>Invoke</em> = apply/enforce (e.g., bank guarantee); <em>Revoke</em> = cancel/withdraw. Composite QCBS (Quality & Cost Based Selection) evaluates both technical & financial bids.',
          '<strong>NBC 2016 Project Development Stages:</strong> Project Inception $\\rightarrow$ Site Survey & Soil Investigation $\\rightarrow$ Selection of Construction Methodology $\\rightarrow$ Resource Planning $\\rightarrow$ Tendering $\\rightarrow$ Commissioning & Handing Over.'
        ]
      },
      {
        heading: 'Disaster & Earthquake-Resistant Configurations (IS 1893)',
        bullets: [
          '<strong>Soft Storey:</strong> Open ground floor parking with abrupt reduction in lateral storey stiffness $\\Rightarrow$ drift & collapse concentrated at stilt level.',
          '<strong>Short Column Effect:</strong> Partial-height infill walls stiffen upper/lower parts, leaving a short free column segment $\\Rightarrow$ high shear stiffness & <strong>stress concentration</strong>.',
          '<strong>Floating Column:</strong> Column resting on a transfer beam instead of going down to foundation $\\Rightarrow$ <strong>load path discontinuity</strong>.',
          '<strong>Pounding:</strong> Inadequate seismic separation gap between adjacent buildings causing collision during shaking.',
          '<strong>Re-entrant Corner:</strong> L/T/U-shaped plan notches causing <strong>stress concentration at inner corners</strong> and torsion.'
        ]
      }
    ],
    formulas: [
      'Tender Flow: NIT → EMD → Bid Opening → LOI → Security Deposit',
      'NBC Flow: Inception → Site/Soil Survey → Methodology → Resource Planning → Tendering → Commissioning'
    ],
    examTraps: [
      'Notice the negative framing in CoA liability questions: read carefully whether the question asks when architects ARE liable vs NOT liable!',
      'In QCBS / composite tenders, the lowest financial bidder (L1) is NOT always awarded the contract if technical score is insufficient.'
    ],
    mindMap: {
      root: 'Practice & Seismic Safety',
      color: '#b45309',
      branches: [
        {
          id: 'a2s1',
          title: 'CoA & Architects Act 1972',
          hook: 'Education + Professional Conduct + Registration',
          nodes: [
            { label: 'CoA Duties', detail: 'Maintain architectural education & professional conduct standards.' },
            { label: 'Liability Limits', detail: 'Liable for negligence; NOT liable for misuse or illegal changes.' },
            { label: 'Invoke vs Revoke', detail: 'Invoke = enforce/apply; Revoke = cancel.' }
          ]
        },
        {
          id: 'a2s2',
          title: 'Tendering & NBC Stages',
          hook: 'NIT → EMD → Open Bid → LOI → SD',
          nodes: [
            { label: 'EMD vs SD', detail: 'EMD with bid (sincerity); Security Deposit after LOI (performance).' },
            { label: 'NBC 2016 Sequence', detail: 'Inception → Survey → Methodology → Resources → Tender → Handover.' },
            { label: 'Composite Bids', detail: 'Technical + Financial scoring (not blindly lowest bid).' }
          ]
        },
        {
          id: 'a2s3',
          title: 'Seismic Irregularities',
          hook: 'Match defect to failure mode',
          nodes: [
            { label: 'Soft Storey', detail: 'Abrupt stiffness drop (stilt parking).' },
            { label: 'Short Column', detail: 'High shear stress concentration (partial infill).' },
            { label: 'Floating Column', detail: 'Vertical load path discontinuity.' },
            { label: 'Pounding & Re-entrant', detail: 'Small gap = pounding; L/U notch = corner stress.' }
          ]
        }
      ]
    }
  },
  {
    id: 'a3-ecology-climate',
    group: 'Part A',
    code: 'A.3',
    title: 'Environmental Planning, Ecology, SDGs & Passive Climate Design',
    weightageHint: 'Very High Yield • 7–9 Marks',
    summary: 'Covers ecological concepts, pollution & noise limits, UN SDGs, EIA, UHI vs UCI, Albedo, Reynolds flow regimes, and passive architectural devices.',
    sections: [
      {
        heading: 'Ecological Concepts, Wetlands & SDGs',
        bullets: [
          '<strong>Key Ecology Terms:</strong> <strong>Ecotone</strong> = sharp transition junction between two ecological zones (often exhibits edge effect); <strong>Ecological Niche</strong> = functional role + position of a species in its ecosystem; <strong>Carrying Capacity</strong> = max population an ecosystem sustains.',
          '<strong>UN SDGs (17 Goals, 2030 Agenda):</strong> Key tested goals: <strong>SDG 3</strong> (Good Health & Well-being), <strong>SDG 6</strong> (Clean Water & Sanitation), <strong>SDG 7</strong> (Affordable Clean Energy), <strong>SDG 11</strong> (Sustainable Cities & Communities), <strong>SDG 13</strong> (Climate Action).',
          '<strong>Pollution Benchmarks:</strong> Primary air pollutants (emitted directly: $SO_2, NO_x, CO, PM$) vs Secondary (formed in atmosphere: $O_3$, PAN, photochemical smog).',
          '<strong>Noise Pollution Rules (India, Day/Night dB(A)):</strong> Industrial (75/70), Commercial (65/55), <strong>Residential (55/45)</strong>, Silence Zone (50/40).',
          '<strong>Disaster Risk Equation (UNDRR):</strong> $\\text{Risk} = \\frac{\\text{Hazard} \\times \\text{Vulnerability} \\times \\text{Exposure}}{\\text{Capacity}}$.'
        ]
      },
      {
        heading: 'Urban Microclimate: UHI, UCI, Albedo & Wind Flow',
        bullets: [
          '<strong>Urban Heat Island (UHI) vs Urban Cool Island (UCI):</strong> In <strong>UCI</strong>, urban air (e.g. shaded dense streets / parks) is cooler than surrounding rural areas; both UHI and UCI can coexist in different parts of a city.',
          '<strong>Albedo:</strong> Ratio of <strong>Reflected solar radiation to Incident solar radiation (Insolation)</strong> ($0$ blackbody to $1$ mirror). High-albedo cool roofs lower UHI.',
          '<strong>Microclimate Metrics:</strong> <strong>Sky View Factor (SVF)</strong> = cross-sectional sky visibility of urban canyon; <strong>Frontal Area Density</strong> = 3D urban density; <strong>Biotope Factor</strong> = active green area ratio; <strong>PET</strong> = Physiological Equivalent Temperature (outdoor comfort).',
          '<strong>Airflow Regimes:</strong> <strong>Reynolds Number ($Re$) $< 2000$</strong> = Laminar flow; <strong>$Re > 4000$</strong> = Turbulent flow.'
        ]
      },
      {
        heading: 'Passive Solar Architecture & Traditional Elements',
        bullets: [
          '<strong>Wind Catchers:</strong> <strong>Malqaf</strong> (Egypt) / <strong>Badgir</strong> (Iran/Yazd) capture cooler high-altitude wind and induce stack/pressure cooling.',
          '<strong>Solar Control:</strong> <strong>Brise-soleil</strong> (external fixed louvers/fins), <strong>Chajja</strong> (overhang), <strong>Mashrabiya</strong> (carved lattice screen filtering glare, solar radiation & permitting air).',
          '<strong>Overhang Depth Formula:</strong> For a south-facing wall when solar azimuth = wall azimuth, overhang depth $D = H_{\\text{window}} / \\tan(\\alpha_{\\text{altitude}})$ (at $\\alpha = 60^\\circ$, $D = H / \\sqrt{3}$).',
          '<strong>Thermal Mass & Cooling:</strong> <strong>Trombe Wall</strong> (glazed dark thermal mass wall for winter heating via delayed conduction + convection), <strong>Earth-Air Tunnel System (EATS)</strong> (uses stable underground soil temp).'
        ]
      }
    ],
    formulas: [
      'Albedo = Reflected Solar Radiation / Incident Insolation',
      'South Overhang Depth (Azimuth aligned): D = H_window / tan(Solar Altitude)',
      'Disaster Risk = (Hazard × Vulnerability × Exposure) / Capacity',
      'Reynolds Number: Re < 2000 (Laminar) | Re > 4000 (Turbulent)'
    ],
    examTraps: [
      'Ground-level Ozone (O₃) and PAN are SECONDARY pollutants, whereas SO₂ is a PRIMARY pollutant.',
      'Badgir / Malqaf are wind-catchers (ventilation), NOT direct sun-shading elements like Mashrabiya or Chajja.'
    ],
    mindMap: {
      root: 'Ecology & Passive Design',
      color: '#15803d',
      branches: [
        {
          id: 'a3e1',
          title: 'Ecology & Pollution',
          hook: 'Ecotone = Junction; Residential Day = 55 dB; SO₂ = Primary',
          nodes: [
            { label: 'Ecotone vs Niche', detail: 'Ecotone = transition zone; Niche = species functional role.' },
            { label: 'Noise Limits (Day)', detail: 'Silence 50 • Residential 55 • Commercial 65 • Industrial 75 dB(A).' },
            { label: 'SDGs & Risk', detail: 'SDG 11 = Cities; Risk = (H×V×E)/Capacity.' }
          ]
        },
        {
          id: 'a3e2',
          title: 'Urban Microclimate',
          hook: 'Albedo = Refl/Inc; SVF = Canyon; Re < 2000 Laminar',
          nodes: [
            { label: 'UHI & UCI', detail: 'UCI = surrounding rural warmer than shaded urban pocket.' },
            { label: 'Urban Metrics', detail: 'SVF (canyon geometry), PET (outdoor comfort), Biotope (green area).' },
            { label: 'Albedo & Flow', detail: 'Albedo = Reflected/Incident; Re<2000 Laminar, Re>4000 Turbulent.' }
          ]
        },
        {
          id: 'a3e3',
          title: 'Passive Elements',
          hook: 'Malqaf = Wind; Brise-soleil/Mashrabiya = Sun; EATS = Soil',
          nodes: [
            { label: 'Shading Formula', detail: 'South wall overhang D = H / tan(altitude).', formula: 'D = H / tan(α)' },
            { label: 'Ventilation Devices', detail: 'Malqaf & Badgir catch prevailing winds.' },
            { label: 'Thermal Mass & Soil', detail: 'Trombe Wall (delayed heat); EATS (earth cooling).' }
          ]
        }
      ]
    }
  },
  {
    id: 'a4-urban-design-conservation',
    group: 'Part A',
    code: 'A.4a',
    title: 'Urban Design Theories & Heritage Conservation Charters',
    weightageHint: 'Very High Yield • 6–8 Marks',
    summary: 'Covers seminal urban design theorists (Lynch, Cullen, Jacobs, Gehl, Rapoport, Arnstein, Lefebvre), spatial enclosure ratios, and international conservation charters.',
    sections: [
      {
        heading: 'Urban Design Classics & Thinkers',
        bullets: [
          '<strong>Kevin Lynch (<em>The Image of the City</em>):</strong> 5 mental-map elements — <strong>Paths</strong> (channels), <strong>Edges</strong> (boundaries/shores), <strong>Districts</strong> (sections with common character), <strong>Nodes</strong> (strategic junctions), <strong>Landmarks</strong> (external point references).',
          '<strong>Gordon Cullen (<em>Townscape</em>):</strong> <strong>Serial Vision</strong> (sequence of visual revelations while moving), <strong>Here and There</strong>, <strong>Pinpointing</strong> (visual focus framing like Rashtrapati Bhavan), <strong>Occupied Territory</strong>.',
          '<strong>Essential Urban Books & Theorists:</strong><br/>• <strong>Jane Jacobs:</strong> <em>The Death and Life of Great American Cities</em> ("eyes on the street", mixed use, short blocks)<br/>• <strong>Jan Gehl:</strong> <em>Cities for People</em> (human scale)<br/>• <strong>Amos Rapoport:</strong> <em>Human Aspects of Urban Form</em><br/>• <strong>Sherry Arnstein:</strong> <em>Ladder of Citizen Participation</em> (8 rungs: manipulation to citizen control)<br/>• <strong>Henri Lefebvre:</strong> <em>Right to the City</em> | <strong>Richard Florida:</strong> <em>Creative Class</em> | <strong>Wilson & Kelling:</strong> <em>Broken Windows Theory</em>'
        ]
      },
      {
        heading: 'Spatial Quality & Threshold of Enclosure',
        bullets: [
          '<strong>Urban Plaza Enclosure ($H : D$ Ratio):</strong> Height ($H$) to Distance ($D$) governs perceived enclosure:<br/>• $H:D = 1:1$ ($45^\\circ$): Full/tight enclosure<br/>• $H:D = 1:2$ ($26.6^\\circ$): Comfortable threshold enclosure<br/>• $H:D = 1:3$ ($18.4^\\circ$): Minimum enclosure<br/>• $H:D \\le 1:4$ ($14^\\circ$): Loss of spatial enclosure.',
          '<strong>Urban Morphology Terms:</strong> <em>Urban Grain</em> (fine vs coarse plot subdivisions), <em>Urban Fabric</em> (physical texture of solids & voids / Figure-Ground), <em>Gentrification</em> (wealthier households displace lower-income residents, raising real estate values).'
        ]
      },
      {
        heading: 'Heritage Conservation Charters & Organizations',
        bullets: [
          '<strong>Athens Charter (1931):</strong> Earliest international conservation charter (anastylosis, international cooperation).',
          '<strong>Venice Charter (1964):</strong> Conservation & restoration of <strong>monuments and sites</strong>; led directly to founding <strong>ICOMOS (1965)</strong>.',
          '<strong>Burra Charter (Australia ICOMOS, 1979 / 2013):</strong> Conservation of <strong>places of cultural significance</strong> defined as <em>historic, aesthetic, scientific, social or spiritual value</em>.',
          '<strong>Florence Charter (1981):</strong> Conservation of <strong>Historic Gardens</strong> ("living monuments").',
          '<strong>Washington Charter (1987):</strong> Conservation of <strong>Historic Towns and Urban Areas</strong>.',
          '<strong>Nara Document (1994):</strong> Emphasized <strong>Authenticity</strong> across cultural diversity.'
        ]
      }
    ],
    formulas: [
      'Enclosure Angle θ = arctan(H / D): 1:1 (45°), 1:2 (26.6°), 1:3 (18.4°), 1:4 (14°)',
      'Venice (1964) → ICOMOS; Florence (1981) → Gardens; Washington (1987) → Towns; Burra → Cultural Significance; Nara → Authenticity'
    ],
    examTraps: [
      'Do not confuse Kevin Lynch (5 elements: Path, Edge, District, Node, Landmark — NOT Vista!) with Gordon Cullen (Serial Vision, Pinpointing).',
      'Florence Charter = Historic Gardens; Washington Charter = Historic Towns; Venice = Monuments & Sites.'
    ],
    mindMap: {
      root: 'Urban Design & Conservation',
      color: '#7c3aed',
      branches: [
        {
          id: 'a4u1',
          title: 'Imageability & Townscape',
          hook: 'Lynch = PEDNL; Cullen = Serial Vision & Pinpointing',
          nodes: [
            { label: 'Kevin Lynch (PEDNL)', detail: 'Paths, Edges, Districts, Nodes, Landmarks.' },
            { label: 'Gordon Cullen', detail: 'Serial Vision (movement), Pinpointing (focal axis).' },
            { label: 'Enclosure Angle', detail: 'H/D = 1:2 ⇒ 26.6° (Threshold); 1:3 ⇒ 18.4°.', formula: 'θ = arctan(H/D)' }
          ]
        },
        {
          id: 'a4u2',
          title: 'Urban Thinkers & Books',
          hook: 'Jacobs, Gehl, Rapoport, Arnstein, Lefebvre',
          nodes: [
            { label: 'Jane Jacobs / Jan Gehl', detail: 'Death & Life of Great American Cities / Cities for People.' },
            { label: 'Amos Rapoport', detail: 'Human Aspects of Urban Form.' },
            { label: 'Socio-Urban Theories', detail: 'Arnstein (Participation Ladder), Lefebvre (Right to City), Florida (Creative Class).' }
          ]
        },
        {
          id: 'a4u3',
          title: 'Heritage Charters',
          hook: 'Venice=Monuments, Florence=Gardens, Wash=Towns, Burra=Significance, Nara=Auth',
          nodes: [
            { label: 'Venice Charter (1964)', detail: 'Monuments & Sites; created ICOMOS.' },
            { label: 'Florence & Washington', detail: 'Florence (1981) = Gardens; Washington (1987) = Historic Towns.' },
            { label: 'Burra Charter (2013)', detail: 'Cultural Significance = Historic, Aesthetic, Scientific, Social, Spiritual.' },
            { label: 'Nara Document (1994)', detail: 'Cultural diversity & Authenticity.' }
          ]
        }
      ]
    }
  },
  {
    id: 'a4-landscape-site',
    group: 'Part A',
    code: 'A.4b',
    title: 'Landscape Design, Site Planning, Plants & Historic Gardens',
    weightageHint: 'Medium-High • 4–5 Marks',
    summary: 'Covers contour/slope rules, Rational runoff & stormwater detention, sustainable landscape techniques, common Indian avenue trees, and historic garden traditions.',
    sections: [
      {
        heading: 'Site Engineering, Contours & Stormwater Runoff',
        bullets: [
          '<strong>Contour Rules:</strong> Closely spaced contours = steep slope; widely spaced = gentle slope. V pointing uphill = valley/stream; V pointing downhill = ridge/spur.',
          '<strong>Rational Method for Peak Discharge:</strong> $Q = \\frac{C \\cdot I \\cdot A}{360}$ (when $A$ in hectares, $I$ in mm/hr, $Q$ in $\\text{m}^3/\\text{s}$); or $Q = \\frac{C \\cdot I \\cdot A}{36}$ when $I$ is in cm/hr! Always check the units of $I$!',
          '<strong>Stormwater Detention Volume:</strong> $\\text{Runoff Vol} = \\text{Rainfall Depth} \\times \\sum (C_i \\cdot A_i)$, then divide total captured volume by pond area to find detention depth.'
        ]
      },
      {
        heading: 'Landscape Terminology & Botanical Names',
        bullets: [
          '<strong>Key Terms:</strong> <strong>Swale</strong> = shallow wide vegetated drainage channel; <strong>Xeriscaping</strong> = drought-tolerant landscape needing little/no irrigation; <strong>Drip Line</strong> = outermost perimeter of tree canopy; <strong>Turf Block Paver</strong> = permeable grid resisting topsoil erosion; <strong>Vermiculite</strong> = water-retention medium in vertical walls.',
          '<strong>Frequently Tested Trees (Scientific $\\leftrightarrow$ Common):</strong><br/>• <em>Polyalthia longifolia</em> = False Ashoka (<strong>Columnar form</strong>)<br/>• <em>Cassia fistula</em> = Amaltas (Yellow showers)<br/>• <em>Azadirachta indica</em> = Neem<br/>• <em>Lagerstroemia speciosa</em> = Jarul (Queen Crape Myrtle)<br/>• <em>Acacia auriculiformis</em> = Babul / Earleaf Acacia<br/>• <em>Delonix regia</em> = Gulmohar (Umbrella/spreading canopy)<br/>• <em>Tamarindus indica</em> = Imli | <em>Callistemon lanceolatus</em> = Bottle Brush.'
        ]
      },
      {
        heading: 'Historical Garden Traditions',
        bullets: [
          '<strong>Japanese Garden:</strong> <em>Karesansui</em> (<strong>Dry / Zen Rock Garden</strong> with raked gravel & asymmetrical stones), borrowed scenery (<em>Shakkei</em>).',
          '<strong>Mughal Garden:</strong> <em>Charbagh</em> (four-fold paradise plan divided by water channels/chadar), axial symmetry, fountains.',
          '<strong>French Baroque Garden:</strong> Le Nôtre\'s <strong>Patte d\'oie (Goose Foot) & Star Pattern</strong> (e.g. Versailles — later adapted into L\'Enfant\'s Washington D.C. urban plan).'
        ]
      }
    ],
    formulas: [
      'Rational Formula: Q (m³/s) = (C × I_mm/hr × A_ha) / 360 = (C × I_cm/hr × A_ha) / 36',
      'Composite Runoff Coefficient: C_avg = Σ(C_i × A_i) / ΣA_i'
    ],
    examTraps: [
      'Check rainfall intensity units in the Rational Formula: cm/hr uses denominator 36, whereas mm/hr uses denominator 360!',
      'Polyalthia longifolia (Ashoka) is COLUMNAR; Delonix regia (Gulmohar) is SPREADING/UMBRELLA.'
    ],
    mindMap: {
      root: 'Landscape & Site Planning',
      color: '#059669',
      branches: [
        {
          id: 'a4l1',
          title: 'Hydrology & Grading',
          hook: 'Q = CIA/36 (cm/hr) or /360 (mm/hr)',
          nodes: [
            { label: 'Rational Formula', detail: 'Check I units carefully (cm/hr vs mm/hr).', formula: 'Q = CIA/360' },
            { label: 'Swale & Permeable', detail: 'Swale = vegetated drain; Turf paver = erosion + infiltration.' },
            { label: 'Contours', detail: 'V uphill = Valley; V downhill = Ridge.' }
          ]
        },
        {
          id: 'a4l2',
          title: 'Plants & Media',
          hook: 'Polyalthia = Columnar • Cassia = Amaltas • Vermiculite = Water',
          nodes: [
            { label: 'Columnar Form', detail: 'Polyalthia longifolia (False Ashoka).' },
            { label: 'Classic Avenue Trees', detail: 'Cassia fistula (Amaltas), Lagerstroemia (Jarul), Azadirachta (Neem).' },
            { label: 'Xeriscaping & Drip Line', detail: 'Minimal irrigation; canopy outer ring; Vermiculite holds water.' }
          ]
        },
        {
          id: 'a4l3',
          title: 'Historic Gardens',
          hook: 'Japanese=Dry, Mughal=Charbagh, French=Star',
          nodes: [
            { label: 'Japanese Karesansui', detail: 'Dry zen gravel/rock garden; asymmetry.' },
            { label: 'Mughal Charbagh', detail: 'Four-part geometric water-channel paradise garden.' },
            { label: 'French Star Pattern', detail: 'Versailles axial star avenues → influenced Washington D.C.' }
          ]
        }
      ]
    }
  }
);
