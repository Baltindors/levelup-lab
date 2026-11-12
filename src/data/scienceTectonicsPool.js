/** 6th Grade Science — Continental Drift & Plate Tectonics mastery pool (25 MC questions). */

export const scienceTectonicsPool = [
  // —— Wegener & Pangaea (spt-01 … spt-05) ——
  {
    id: 'spt-01',
    topic: 'wegener-pangaea',
    topicLabel: 'Wegener & Pangaea',
    question: 'Who proposed the theory of continental drift in 1912?',
    options: [
      { id: 'a', label: 'Alfred Wegener' },
      { id: 'b', label: 'Isaac Newton' },
      { id: 'c', label: 'Charles Darwin' },
      { id: 'd', label: 'Marie Curie' },
    ],
    correctOptionId: 'a',
    hint: 'A German scientist suggested continents once fit together.',
    explanation:
      'Alfred Wegener proposed continental drift in 1912. He argued that continents had once been joined and later moved apart.',
  },
  {
    id: 'spt-02',
    topic: 'wegener-pangaea',
    topicLabel: 'Wegener & Pangaea',
    question: 'What was Pangaea?',
    options: [
      { id: 'a', label: 'An ancient ocean that covered Earth' },
      { id: 'b', label: 'A supercontinent landmass about 245 million years ago' },
      { id: 'c', label: 'A volcano belt around the Pacific' },
      { id: 'd', label: 'A type of mid-ocean ridge' },
    ],
    correctOptionId: 'b',
    hint: 'Pangaea means “all lands” — one giant landmass.',
    explanation:
      'Pangaea was a supercontinent that existed about 245 million years ago. Over time it broke apart into the continents we know today.',
  },
  {
    id: 'spt-03',
    topic: 'wegener-pangaea',
    topicLabel: 'Wegener & Pangaea',
    question: 'What did Wegener’s continental drift idea claim?',
    options: [
      { id: 'a', label: 'Oceans never change size' },
      { id: 'b', label: 'Continents stay fixed forever' },
      { id: 'c', label: 'Continents slowly move across Earth’s surface' },
      { id: 'd', label: 'Earth’s core is liquid water' },
    ],
    correctOptionId: 'c',
    hint: 'Drift means the continents are not stuck in place.',
    explanation:
      'Continental drift says continents slowly move. Wegener used matching coastlines, fossils, rocks, and climate clues as evidence.',
  },
  {
    id: 'spt-04',
    topic: 'wegener-pangaea',
    topicLabel: 'Wegener & Pangaea',
    question: 'Why did many scientists first reject Wegener’s theory?',
    options: [
      { id: 'a', label: 'He had no fossils or rock evidence at all' },
      { id: 'b', label: 'He could not explain a force that moved continents' },
      { id: 'c', label: 'Pangaea was proven never to exist' },
      { id: 'd', label: 'His maps showed oceans on land' },
    ],
    correctOptionId: 'b',
    hint: 'Critics asked: what power could shove continents?',
    explanation:
      'Wegener’s evidence was interesting, but he had no accepted mechanism for how continents moved. Later, mantle convection and plate tectonics supplied that missing engine.',
  },
  {
    id: 'spt-05',
    topic: 'wegener-pangaea',
    topicLabel: 'Wegener & Pangaea',
    question: 'Which later discoveries helped revive and strengthen Wegener’s ideas?',
    options: [
      { id: 'a', label: 'Sea-floor spreading and plate tectonics evidence' },
      { id: 'b', label: 'Proof that fossils never match across oceans' },
      { id: 'c', label: 'Evidence that continents are glued to the core' },
      { id: 'd', label: 'Discovery that Earth has no mantle' },
    ],
    correctOptionId: 'a',
    hint: 'Ocean-floor research in the mid-1900s changed minds.',
    explanation:
      'Sea-floor spreading, magnetic stripes, and plate boundary data showed how solid Earth moves. Plate tectonics explained continental motion that Wegener could not.',
  },

  // —— The Four Clues (spt-06 … spt-10) ——
  {
    id: 'spt-06',
    topic: 'four-clues',
    topicLabel: 'The Four Clues',
    question: 'The “puzzle-piece” clue for continental drift is best described as:',
    options: [
      { id: 'a', label: 'Matching coastlines that appear to fit together' },
      { id: 'b', label: 'Identical ocean depths everywhere' },
      { id: 'c', label: 'Same weather on every continent today' },
      { id: 'd', label: 'Equal numbers of volcanoes on each plate' },
    ],
    correctOptionId: 'a',
    hint: 'Think of South America fitting against Africa.',
    explanation:
      'Coastlines of continents (especially South America and Africa) look like puzzle pieces that once fit together, supporting past connection.',
  },
  {
    id: 'spt-07',
    topic: 'four-clues',
    topicLabel: 'The Four Clues',
    question: 'How do fossils support continental drift?',
    options: [
      { id: 'a', label: 'The same fossils appear on continents now separated by oceans' },
      { id: 'b', label: 'Fossils prove continents never moved' },
      { id: 'c', label: 'Only ocean fossils are found on land' },
      { id: 'd', label: 'Fossils form only at mid-ocean ridges' },
    ],
    correctOptionId: 'a',
    hint: 'Mesosaurus fossils show up on both sides of the Atlantic.',
    explanation:
      'Identical freshwater and land fossils on widely separated continents suggest those lands were once joined — animals could not swim whole oceans.',
  },
  {
    id: 'spt-08',
    topic: 'four-clues',
    topicLabel: 'The Four Clues',
    question: 'Matching rock and mountain structures across continents are evidence that:',
    options: [
      { id: 'a', label: 'Earth’s crust formed yesterday' },
      { id: 'b', label: 'Continents were once connected and later split' },
      { id: 'c', label: 'Mountains only form underwater' },
      { id: 'd', label: 'Rock types are random worldwide' },
    ],
    correctOptionId: 'b',
    hint: 'Same rock belts line up when continents are pushed together.',
    explanation:
      'Rock ages and mountain chains that line up across ocean gaps (like Appalachians and mountains in Europe/Africa) suggest they formed as one belt before continents drifted apart.',
  },
  {
    id: 'spt-09',
    topic: 'four-clues',
    topicLabel: 'The Four Clues',
    question: 'Glacial scars found in places that are tropical today are a climate clue that:',
    options: [
      { id: 'a', label: 'Those lands once sat closer to colder polar regions' },
      { id: 'b', label: 'Glaciers only form at the equator' },
      { id: 'c', label: 'Climate never changes on Earth' },
      { id: 'd', label: 'Oceans freeze from the bottom up' },
    ],
    correctOptionId: 'a',
    hint: 'Ice leaves scratches — even where it is hot now.',
    explanation:
      'Ancient glacial grooves in now-warm regions imply those continents were once nearer the poles, then drifted to warmer latitudes.',
  },
  {
    id: 'spt-10',
    topic: 'four-clues',
    topicLabel: 'The Four Clues',
    question: 'Tropical plant fossils found in cold regions today suggest that:',
    options: [
      { id: 'a', label: 'Plants prefer freezing weather' },
      { id: 'b', label: 'Those continents once had a warmer climate position' },
      { id: 'c', label: 'Fossils cannot travel with continents' },
      { id: 'd', label: 'Magnetic stripes grew the plants' },
    ],
    correctOptionId: 'b',
    hint: 'Warm-climate fossils in cold places = the land moved.',
    explanation:
      'Fossils of warm-climate plants in today’s cold areas show the landmass once sat in a tropical setting before continental drift relocated it.',
  },

  // —— Convection & Earth's Layers (spt-11 … spt-15) ——
  {
    id: 'spt-11',
    topic: 'convection-layers',
    topicLabel: "Convection & Earth's Layers",
    question: 'What is the lithosphere?',
    options: [
      { id: 'a', label: 'Earth’s solid outer shell broken into tectonic plates' },
      { id: 'b', label: 'The liquid outer core only' },
      { id: 'c', label: 'A cloud layer in the atmosphere' },
      { id: 'd', label: 'Molten rock inside volcanoes only' },
    ],
    correctOptionId: 'a',
    hint: 'Litho- means rock — the rigid plate layer.',
    explanation:
      'The lithosphere is the rigid outer shell of crust plus uppermost mantle. It is broken into tectonic plates that move.',
  },
  {
    id: 'spt-12',
    topic: 'convection-layers',
    topicLabel: "Convection & Earth's Layers",
    question: 'What is the asthenosphere?',
    options: [
      { id: 'a', label: 'A soft, flowing part of the mantle beneath the plates' },
      { id: 'b', label: 'The solid inner core' },
      { id: 'c', label: 'Earth’s thin outer crust alone' },
      { id: 'd', label: 'The ozone layer' },
    ],
    correctOptionId: 'a',
    hint: 'Plates ride on a softer mantle layer.',
    explanation:
      'The asthenosphere is the ductile (soft, slowly flowing) upper mantle. Lithospheric plates move over it.',
  },
  {
    id: 'spt-13',
    topic: 'convection-layers',
    topicLabel: "Convection & Earth's Layers",
    question: 'Mantle convection is best described as:',
    options: [
      { id: 'a', label: 'Wind patterns in the troposphere' },
      { id: 'b', label: 'Heat-driven rising and sinking of mantle material that moves plates' },
      { id: 'c', label: 'Rain cycling through rivers' },
      { id: 'd', label: 'Magnetic stripes flipping overnight' },
    ],
    correctOptionId: 'b',
    hint: 'Hot material rises; cooler material sinks — that flow pushes plates.',
    explanation:
      'Mantle convection is the engine of plate tectonics: heat from Earth’s interior drives rising and sinking currents that drag lithospheric plates.',
  },
  {
    id: 'spt-14',
    topic: 'convection-layers',
    topicLabel: "Convection & Earth's Layers",
    question: 'About how fast do tectonic plates typically move?',
    options: [
      { id: 'a', label: 'About 2.5 centimeters per year' },
      { id: 'b', label: 'About 2.5 kilometers per day' },
      { id: 'c', label: 'About 250 meters per hour' },
      { id: 'd', label: 'They do not move at all' },
    ],
    correctOptionId: 'a',
    hint: 'Think fingernail-growth speed — slow but steady.',
    explanation:
      'Most plates creep only a few centimeters a year (about 2.5 cm/yr on average). Over millions of years that adds up to huge distances.',
  },
  {
    id: 'spt-15',
    topic: 'convection-layers',
    topicLabel: "Convection & Earth's Layers",
    question: 'What mainly provides the heat that drives mantle convection?',
    options: [
      { id: 'a', label: 'Heat from Earth’s interior (including the core)' },
      { id: 'b', label: 'Sunlight absorbed by the oceans only' },
      { id: 'c', label: 'Lightning in the atmosphere' },
      { id: 'd', label: 'Friction from car traffic' },
    ],
    correctOptionId: 'a',
    hint: 'Deep Earth heat — not surface weather — powers the mantle.',
    explanation:
      'Heat left from Earth’s formation and radioactive decay, including heat flowing from the core, drives mantle convection currents under the plates.',
  },

  // —— Plate Boundaries (spt-16 … spt-20) ——
  {
    id: 'spt-16',
    topic: 'plate-boundaries',
    topicLabel: 'Plate Boundaries',
    question: 'At a divergent boundary, plates:',
    options: [
      { id: 'a', label: 'Move apart, often forming mid-ocean ridges' },
      { id: 'b', label: 'Crash together and always melt completely' },
      { id: 'c', label: 'Slide past without any new crust' },
      { id: 'd', label: 'Stop moving forever' },
    ],
    correctOptionId: 'a',
    hint: 'Diverge = split apart; magma fills the gap.',
    explanation:
      'Divergent boundaries pull plates apart. Magma rises to form new crust, often building mid-ocean ridges.',
  },
  {
    id: 'spt-17',
    topic: 'plate-boundaries',
    topicLabel: 'Plate Boundaries',
    question: 'At a convergent boundary where oceanic crust meets another plate, you often find:',
    options: [
      { id: 'a', label: 'Subduction zones and deep ocean trenches' },
      { id: 'b', label: 'Only quiet flat plains with no earthquakes' },
      { id: 'c', label: 'Ice sheets covering the ridge' },
      { id: 'd', label: 'Magnetic stripes disappearing instantly' },
    ],
    correctOptionId: 'a',
    hint: 'Converge = come together; one plate may dive under.',
    explanation:
      'Convergent boundaries push plates together. Denser oceanic lithosphere can sink in a subduction zone, carving a deep trench.',
  },
  {
    id: 'spt-18',
    topic: 'plate-boundaries',
    topicLabel: 'Plate Boundaries',
    question: 'A transform boundary is where plates:',
    options: [
      { id: 'a', label: 'Slide past each other, often along fracture zones' },
      { id: 'b', label: 'Create new ocean floor at a ridge' },
      { id: 'c', label: 'Always form volcanoes from rising magma' },
      { id: 'd', label: 'Sink straight into the core' },
    ],
    correctOptionId: 'a',
    hint: 'Transform = slide sideways, not pull apart or smash together.',
    explanation:
      'Transform boundaries slide plates past one another. They link ridge segments and create fracture zones; the San Andreas Fault is a famous example.',
  },
  {
    id: 'spt-19',
    topic: 'plate-boundaries',
    topicLabel: 'Plate Boundaries',
    question: 'Which pair correctly matches motion to landform?',
    options: [
      { id: 'a', label: 'Divergent → mid-ocean ridge; convergent → trench' },
      { id: 'b', label: 'Transform → mid-ocean ridge; divergent → trench' },
      { id: 'c', label: 'Convergent → magnetic stripe; transform → Pangaea' },
      { id: 'd', label: 'Divergent → subduction; convergent → fracture zone only' },
    ],
    correctOptionId: 'a',
    hint: 'Apart builds ridges; together can dig trenches.',
    explanation:
      'Divergent spreading builds mid-ocean ridges. Convergent subduction forms deep trenches. Transform sliding makes fracture zones and strike-slip faults.',
  },
  {
    id: 'spt-20',
    topic: 'plate-boundaries',
    topicLabel: 'Plate Boundaries',
    question: 'Which statement about plate boundaries is false?',
    options: [
      { id: 'a', label: 'Transform boundaries create new ocean crust at ridges' },
      { id: 'b', label: 'Divergent boundaries move plates apart' },
      { id: 'c', label: 'Convergent boundaries can cause subduction' },
      { id: 'd', label: 'Transform boundaries slide plates sideways' },
    ],
    correctOptionId: 'a',
    hint: 'New crust forms at divergent ridges, not transform faults.',
    explanation:
      'Transform boundaries do not create new ocean floor. New crust forms at divergent mid-ocean ridges; transform faults mainly slide plates past each other.',
  },

  // —— Sea Floor Spreading & Magnetism (spt-21 … spt-25) ——
  {
    id: 'spt-21',
    topic: 'sea-floor-spreading',
    topicLabel: 'Sea Floor Spreading & Magnetism',
    question: 'Where is the newest oceanic rock found?',
    options: [
      { id: 'a', label: 'At the mid-ocean ridge where magma rises' },
      { id: 'b', label: 'Farthest from the ridge near continental edges' },
      { id: 'c', label: 'Only inside Earth’s solid inner core' },
      { id: 'd', label: 'On the tops of the highest mountains inland' },
    ],
    correctOptionId: 'a',
    hint: 'Fresh magma erupts at the spreading center.',
    explanation:
      'At mid-ocean ridges, magma cools into new oceanic crust. Rock gets older as it moves away from the ridge on either side.',
  },
  {
    id: 'spt-22',
    topic: 'sea-floor-spreading',
    topicLabel: 'Sea Floor Spreading & Magnetism',
    question: 'As you travel farther from a mid-ocean ridge, ocean-floor rock generally becomes:',
    options: [
      { id: 'a', label: 'Older' },
      { id: 'b', label: 'Always younger' },
      { id: 'c', label: 'Magnetic-field free' },
      { id: 'd', label: 'Part of the atmosphere' },
    ],
    correctOptionId: 'a',
    hint: 'Oldest crust has had the longest ride away from the ridge.',
    explanation:
      'Sea-floor spreading pushes new rock outward. Distance from the ridge increases age, so the oldest ocean crust sits farthest from the ridge.',
  },
  {
    id: 'spt-23',
    topic: 'sea-floor-spreading',
    topicLabel: 'Sea Floor Spreading & Magnetism',
    question: 'What is a geomagnetic reversal?',
    options: [
      { id: 'a', label: 'A flip of Earth’s magnetic north and south poles over geologic time' },
      { id: 'b', label: 'A sudden switch of day and night' },
      { id: 'c', label: 'Plates changing from solid to gas' },
      { id: 'd', label: 'Oceans draining into space' },
    ],
    correctOptionId: 'a',
    hint: 'Earth’s magnetic field has flipped many times in the past.',
    explanation:
      'Geomagnetic reversals are times when Earth’s magnetic field flips polarity. Iron minerals in cooling lava lock in the field direction of that time.',
  },
  {
    id: 'spt-24',
    topic: 'sea-floor-spreading',
    topicLabel: 'Sea Floor Spreading & Magnetism',
    question: 'Magnetic stripes on the ocean floor form because:',
    options: [
      {
        id: 'a',
        label: 'Iron-rich rocks record normal and reversed magnetism as new crust spreads',
      },
      { id: 'b', label: 'Ships paint stripes on the seabed' },
      { id: 'c', label: 'Clouds cast magnetic shadows' },
      { id: 'd', label: 'Trenches erase all magnetism instantly' },
    ],
    correctOptionId: 'a',
    hint: 'Cooling lava “freezes” the field; spreading makes mirror bands.',
    explanation:
      'As magma cools at the ridge, iron minerals align with Earth’s field. Spreading creates matching stripes of normal and reversed polarity on both sides of the ridge.',
  },
  {
    id: 'spt-25',
    topic: 'sea-floor-spreading',
    topicLabel: 'Sea Floor Spreading & Magnetism',
    question: 'Why are magnetic stripes strong evidence for sea-floor spreading?',
    options: [
      {
        id: 'a',
        label: 'Matching bands on both sides of a ridge record crust forming and moving outward',
      },
      { id: 'b', label: 'They prove continents never moved' },
      { id: 'c', label: 'They show Earth has no magnetic field' },
      { id: 'd', label: 'They only appear on continents, not oceans' },
    ],
    correctOptionId: 'a',
    hint: 'Symmetric stripes = a tape recorder of spreading history.',
    explanation:
      'Symmetric magnetic bands flanking ridges act like a timeline. They show new crust forming at the center and carrying frozen magnetic polarity outward over time.',
  },
]
