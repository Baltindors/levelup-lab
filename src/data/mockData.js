import {
  algebraicExpressionsPracticePool,
  exponentsPracticePool,
  scientificNotationPracticePool,
} from './mathExam100526Pools'
import {
  distributiveEquationsPracticePool,
  fractionEquationsPracticePool,
  likeTermsPracticePool,
} from './linearEquationsPools'
import {
  topic3BothSidesPracticePool,
  topic3InequalitiesPracticePool,
  topic3LikeTermsPracticePool,
  topic3MultistepPracticePool,
  topic3SolutionTypesPracticePool,
} from './topic3ExamPools'
import {
  slopeCoordsPracticePool,
  slopeFindMPracticePool,
  slopeGraphYmbPracticePool,
  slopeWriteYmbPracticePool,
} from './slopeInterceptPools'
import { trigVerifyingPracticePool } from './trigVerifyingPool'
import { trigSumDiffPracticePool } from './trigSumDiffPool'
import { trigDoubleHalfPracticePool } from './trigDoubleHalfPool'
import { trigEquationsPracticePool } from './trigEquationsPool'

export const mockData = {
  grades: [
    {
      id: 'grade-6',
      name: '6th Grade',
      theme: 'theme-grade-5',
      cardTitle: '6TH GRADE: SHINOBI ACADEMY',
      rankBadge: 'GENIN RANK • LEVEL 1',
      cta: 'Enter Dojo',
      blurb: 'Train in math jutsu, master the scrolls, and level up your rank.',
      hud: { rank: 'Genin', chakra: 120, chakraMax: 200 },
      victoryTitle: 'MISSION ACCOMPLISHED',
      phaseLabels: {
        explore: 'Dojo Sandbox / Practice Kata',
        practice: '10-Chakra Trial',
      },
      subjects: [
        {
          id: 'spelling-jutsu',
          name: 'Language Arts — Spelling',
          missionTitle: 'Scroll I: Spelling Jutsu',
          difficulty: 'B-Rank Mission',
          status: 'Scroll Unlocked',
          description: 'Hear the word, match the seal, and spell it until the streak holds.',
          exercises: [
            {
              id: 'custom-spelling-jutsu',
              title: 'CUSTOM SPELLING JUTSU',
              exerciseType: 'custom-spelling',
              badge: 'CUSTOM-SPELLING',
              description:
                'Forge your own secret scroll. Enter custom words and definitions, then master the jutsu.',
              words: [],
            },
            {
              id: 'weekly-spelling-jutsu',
              title: 'Weekly Spelling Jutsu',
              exerciseType: 'spelling-jutsu',
              badge: 'SPELLING-JUTSU',
              content: 'Study the scrolls, match each seal, then spell the word from audio alone.',
              words: [
                { id: 'ancient', word: 'ancient', definition: 'very old' },
                { id: 'courage', word: 'courage', definition: 'bravery when something is frightening' },
                { id: 'journey', word: 'journey', definition: 'a long trip from one place to another' },
                { id: 'mystery', word: 'mystery', definition: 'something that is hard to explain' },
                { id: 'whisper', word: 'whisper', definition: 'to speak very softly' },
                { id: 'glacier', word: 'glacier', definition: 'a large, slow-moving mass of ice' },
                { id: 'shelter', word: 'shelter', definition: 'a place that gives protection' },
                { id: 'rhythm', word: 'rhythm', definition: 'a strong, regular pattern of sounds or beats' },
              ],
            },
            {
              id: 'weekly-spelling-100926',
              title: 'Weekly Spelling Jutsu — 10/09/26',
              subtitle: 'Unit 2: We Are Family',
              exerciseType: 'spelling-jutsu',
              badge: 'SPELLING-JUTSU',
              description:
                'Study the scrolls, match each seal, then spell the word from audio alone.',
              roots: [
                { root: 'pater/patri', meaning: 'father', origin: 'Latin' },
                { root: 'mater/matri', meaning: 'mother', origin: 'Latin' },
                { root: 'gen', meaning: 'birth, race, kind', origin: 'Greek' },
              ],
              words: [
                {
                  id: 'patriarch',
                  word: 'patriarch',
                  pos: 'n',
                  definition: 'a man who controls a family, group, or government',
                  sentence:
                    "My grandfather is our family's patriarch, so we always seek his approval regarding family matters.",
                  root: 'patri',
                },
                {
                  id: 'patriarchal',
                  word: 'patriarchal',
                  pos: 'adj',
                  definition:
                    'a characteristic of a system of society or government controlled by men',
                  sentence:
                    "Ancient Rome's patriarchal senate prohibited women from participating.",
                  root: 'patri',
                },
                {
                  id: 'patrician',
                  word: 'patrician',
                  pos: 'n',
                  definition: 'a person who is a member of the highest social class',
                  sentence:
                    'The patricians of Ancient Rome forbid their children to marry the lower-class plebeians.',
                  root: 'patri',
                },
                {
                  id: 'maternal',
                  word: 'maternal',
                  pos: 'adj',
                  definition: 'of or relating to a mother; motherly',
                  sentence:
                    "As soon as her cubs were born, the bear's maternal instincts made her fiercely protective of them.",
                  root: 'mater',
                },
                {
                  id: 'matron',
                  word: 'matron',
                  pos: 'n',
                  definition:
                    'an older married woman who usually has a high social position',
                  sentence:
                    'Maiden Boleyn dreamed of marrying King Henry VIII and becoming the most powerful matron of England.',
                  root: 'matron',
                },
                {
                  id: 'matriarchy',
                  word: 'matriarchy',
                  pos: 'n',
                  definition:
                    'a family, group, or government controlled by a woman or a group of women and/or females',
                  sentence:
                    'Elephant herds are a matriarchy, consisting of a head cow who leads the other female members of the herd.',
                  root: 'matri',
                },
                {
                  id: 'generate',
                  word: 'generate',
                  pos: 'v',
                  definition: 'to produce something or cause something to be produced',
                  sentence: 'Windmills are used to generate electricity.',
                  root: 'gen',
                },
                {
                  id: 'congenial',
                  word: 'congenial',
                  pos: 'adj',
                  definition: 'pleasant, enjoyable, or friendly',
                  sentence:
                    'My dad describes me as congenial because I can get along with just about anyone.',
                  root: 'gen',
                },
                {
                  id: 'generation',
                  word: 'generation',
                  pos: 'n',
                  definition: 'a group of people born and living during the same time',
                  sentence: 'We need to protect our natural resources for future generations.',
                  root: 'gen',
                },
                {
                  id: 'genetic',
                  word: 'genetic',
                  pos: 'adj',
                  definition:
                    'of, relating to, or involving genes, which is the part of a cell that controls or influences the appearance, growth, etc., of a living thing',
                  sentence: 'Your eye and hair color are genetic factors.',
                  root: 'gen',
                },
              ],
            },
            {
              id: 'weekly-spelling-102126',
              title: 'Weekly Spelling Jutsu — 10/21/26',
              subtitle: 'Unit 3: Earth, Wind & Fire',
              description: 'Study the scrolls, match each seal, then spell the word from audio alone.',
              exerciseType: 'spelling-jutsu',
              roots: [
                { root: 'geo', meaning: 'earth', origin: 'Greek' },
                { root: 'aer', meaning: 'air, atmosphere', origin: 'Greek' },
                { root: 'pyr', meaning: 'heat, fire', origin: 'Greek' },
              ],
              words: [
                {
                  id: 'ws-102126-1',
                  word: 'geography',
                  pos: 'n',
                  definition:
                    'an area of study that deals with the location of countries, cities, rivers, mountains, lakes; the natural features (such as rivers, mountains, etc.) of a place',
                  sentence:
                    "The astronauts gazed at the beautiful mountains, lakes, and rivers that made up Earth's geography.",
                  root: 'geo',
                },
                {
                  id: 'ws-102126-2',
                  word: 'geode',
                  pos: 'n',
                  definition: 'a rock containing a cavity lined with crystals or other mineral matter',
                  sentence: 'I admired the deep purple crystals that sparkled inside the geode.',
                  root: 'geo',
                },
                {
                  id: 'ws-102126-3',
                  word: 'geothermal',
                  pos: 'adj',
                  definition: 'of, relating to, or using the natural heat produced inside the earth',
                  sentence:
                    'The geothermal energy from deep inside the earth can be used to generate electricity.',
                  root: 'geo',
                },
                {
                  id: 'ws-102126-4',
                  word: 'aerial',
                  pos: 'adj',
                  definition: 'performed in the air; performed by an airplane',
                  sentence: 'We were amazed by the aerial acrobatics of the circus performers.',
                  root: 'aer',
                },
                {
                  id: 'ws-102126-5',
                  word: 'aerodynamic',
                  pos: 'adj',
                  definition: 'of or having a shape that reduces the drag from air moving past',
                  sentence:
                    "An airplane's exterior must be aerodynamic in order to minimize resistance as it flies through the air.",
                  root: 'aer',
                },
                {
                  id: 'ws-102126-6',
                  word: 'aerobic',
                  pos: 'adj',
                  definition:
                    'strengthening the heart and lungs by making them work hard for several minutes or more; using oxygen',
                  sentence:
                    'Your breathing rate will increase when performing aerobic activities such as running or swimming.',
                  root: 'aer',
                },
                {
                  id: 'ws-102126-7',
                  word: 'aerate',
                  pos: 'v',
                  definition: 'to put air or a gas into something, such as soil or a liquid',
                  sentence:
                    'The bubbles created by the aquarium pump helps aerate the water, which provides more oxygen for the fish.',
                  root: 'aer',
                },
                {
                  id: 'ws-102126-8',
                  word: 'pyrotechnics',
                  pos: 'n',
                  definition: 'a bright display of fireworks',
                  sentence: "The show ended with pyrotechnics that lit up the night's sky for miles.",
                  root: 'pyr',
                },
                {
                  id: 'ws-102126-9',
                  word: 'pyromania',
                  pos: 'n',
                  definition: 'a mental disorder that makes people have a strong desire to set fires',
                  sentence: 'The fires were set by a mentally ill person suffering from pyromania.',
                  root: 'pyr',
                },
                {
                  id: 'ws-102126-10',
                  word: 'pyroclastic',
                  pos: 'adj',
                  definition: 'relating to or consisting of fragments of rock erupted by a volcano',
                  sentence:
                    'The pyroclastic flow of hot rock and gas traveled down the sides of the erupting volcano.',
                  root: 'pyr',
                },
              ],
            },
            {
              id: 'weekly-spelling-110626',
              title: 'Weekly Spelling Jutsu — 11/06/26',
              subtitle: 'Unit 4: A Matter of Life & Death',
              description:
                'Study the scrolls, match each seal, then spell the word from audio alone.',
              exerciseType: 'spelling-jutsu',
              badge: 'SPELLING-JUTSU',
              roots: [
                { root: 'viv/vit', meaning: 'life, alive', origin: 'Latin' },
                { root: 'mort', meaning: 'death', origin: 'Latin' },
                { root: 'nat/nasc', meaning: 'born, birth', origin: 'Latin' },
              ],
              words: [
                {
                  id: 'revive',
                  word: 'revive',
                  pos: 'v',
                  definition:
                    'to make someone or something strong, healthy, or active again',
                  sentence: 'The doctor tried to revive the patient using CPR.',
                  root: 'viv',
                },
                {
                  id: 'vivacious',
                  word: 'vivacious',
                  pos: 'adj',
                  definition:
                    'happy and lively in a way that is attractive, used especially of a woman',
                  sentence:
                    'At the age of 75, my vivacious grandmother lives an active and exciting life.',
                  root: 'viv',
                },
                {
                  id: 'vital',
                  word: 'vital',
                  pos: 'adj',
                  definition: 'extremely important; very lively or energetic',
                  sentence:
                    'My nurse played a vital role in my recovery, and without her I would still be very ill.',
                  root: 'vit',
                },
                {
                  id: 'mortal',
                  word: 'mortal',
                  pos: 'adj',
                  definition: 'certain to die eventually; causing death',
                  sentence: 'Every living organism is mortal and will eventually die.',
                  root: 'mort',
                },
                {
                  id: 'mortify',
                  word: 'mortify',
                  pos: 'v',
                  definition: 'to cause someone to feel extremely embarrassed and foolish',
                  sentence:
                    'It would mortify Jean if she knew she was walking around all day with spinach stuck between her two front teeth.',
                  root: 'mort',
                },
                {
                  id: 'mortuary',
                  word: 'mortuary',
                  pos: 'n',
                  definition:
                    'a funeral home or morgue where the deceased are prepared for funerals',
                  sentence:
                    "The flowers were delivered to the mortuary for my great uncle's funeral.",
                  root: 'mort',
                },
                {
                  id: 'mortality',
                  word: 'mortality',
                  pos: 'n',
                  definition:
                    'the quality or state of being a person or thing that is alive and therefore certain to die; the quality or state of being mortal; the number of deaths that occur in a particular time or place',
                  sentence:
                    'Surviving a near-death car accident has reminded me of my own mortality.',
                  root: 'mort',
                },
                {
                  id: 'innate',
                  word: 'innate',
                  pos: 'adj',
                  definition: 'existing from the time a person or animal is born',
                  sentence:
                    'McKenna had an innate ability to paint and was creating amazing artwork with no formal training at the age of three.',
                  root: 'nat',
                },
                {
                  id: 'nationality',
                  word: 'nationality',
                  pos: 'n',
                  definition:
                    'the fact or status of being a member or citizen of a particular nation',
                  sentence: 'She is American, but her parents are of German nationality.',
                  root: 'nat',
                },
                {
                  id: 'native',
                  word: 'native',
                  pos: 'adj',
                  definition:
                    'born in a particular place; belonging to a person since birth or childhood; produced, living, or existing naturally in a particular region',
                  sentence:
                    'I am proud to be a native New Yorker, born and raised in Brooklyn.',
                  root: 'nat',
                },
              ],
            },
            {
              id: 'weekly-spelling-121126',
              title: 'Weekly Spelling Jutsu — 12/11/26',
              subtitle: 'Unit 6: From Beginning to End',
              description:
                'Study the scrolls, match each seal, then spell the word from audio alone.',
              exerciseType: 'spelling-jutsu',
              badge: 'SPELLING-JUTSU',
              roots: [
                { root: 'init', meaning: 'beginning', origin: 'Latin' },
                { root: 'fin', meaning: 'end', origin: 'Latin' },
                { root: 'term', meaning: 'limit, end', origin: 'Latin' },
              ],
              words: [
                {
                  id: 'initial',
                  word: 'initial',
                  pos: 'adj',
                  definition: 'occurring at the beginning of something',
                  sentence:
                    'My initial reaction was to say no, but after thinking about it for a while, I decided to go to the school dance with Mary.',
                  root: 'init',
                },
                {
                  id: 'initiative',
                  word: 'initiative',
                  pos: 'n',
                  definition:
                    'the power or opportunity to do something before others do; the energy and desire that is needed to do something',
                  sentence:
                    'I took initiative at my new job by starting important tasks before being asked.',
                  root: 'init',
                },
                {
                  id: 'initiate',
                  word: 'initiate',
                  pos: 'v',
                  definition:
                    'to cause or start the beginning of something; to formally accept a person as a member of a group or organization usually in a special ceremony',
                  sentence:
                    'The detectives will initiate a thorough investigation regarding the vandalism.',
                  root: 'init',
                },
                {
                  id: 'finale',
                  word: 'finale',
                  pos: 'n',
                  definition:
                    'the last part of something such as a musical performance, play, etc.',
                  sentence:
                    "We were so captivated by the show's finale but also very disappointed that the end was near.",
                  root: 'fin',
                },
                {
                  id: 'confine',
                  word: 'confine',
                  pos: 'v',
                  definition:
                    'to keep someone or something within limits; to prevent someone or something from going beyond a particular limit, area, etc.',
                  sentence:
                    'The teacher asked us to confine our essays to four pages or less.',
                  root: 'fin',
                },
                {
                  id: 'finite',
                  word: 'finite',
                  pos: 'adj',
                  definition: 'having limits or a limited number and/or amount',
                  sentence:
                    "Once we use up the earth's finite supply of fossil fuels, they will be gone forever.",
                  root: 'fin',
                },
                {
                  id: 'infinitesimal',
                  word: 'infinitesimal',
                  pos: 'adj',
                  definition: 'extremely small',
                  sentence:
                    'Even though the virus that causes the flu is infinitesimal, it is able to cause tremendous illness in humans.',
                  root: 'fin',
                },
                {
                  id: 'terminate',
                  word: 'terminate',
                  pos: 'v',
                  definition:
                    'to cause something to end; to end in a particular way or at a particular place; to take a job away from someone',
                  sentence:
                    'If you continue to miss work your supervisor will terminate your job.',
                  root: 'term',
                },
                {
                  id: 'terminal',
                  word: 'terminal',
                  pos: 'adj',
                  definition: 'causing death eventually; leading finally to death',
                  sentence:
                    'If the cancer is terminal then there is no medicine that will save the patient.',
                  root: 'term',
                },
                {
                  id: 'terminology',
                  word: 'terminology',
                  pos: 'n',
                  definition:
                    'the special words or phrases that are used in a particular field',
                  sentence:
                    "I couldn't understand the doctors when they used medical terminology.",
                  root: 'term',
                },
              ],
            },
          ],
        },
        {
          id: 'fractions-decimals',
          name: 'Math — Fractions & Decimals',
          missionTitle: 'Rank C: Scroll of Four Operations',
          difficulty: 'C-Rank Mission',
          status: 'Scroll Unlocked',
          description:
            'Master addition, subtraction, multiplication, and division across like and unlike denominators.',
          exercises: [
            {
              id: 'scroll-fractions-mastery',
              title: 'Scroll of Four Operations: Fractions Mastery',
              missionRank: 'Rank C',
              exerciseType: 'math-fractions-basics',
              badge: 'FRACTIONS',
              description:
                'Master addition, subtraction, multiplication, and division across like and unlike denominators.',
            },
            {
              id: 'scroll-mixed-numbers',
              title: 'Scroll of Mixed Numbers & Regrouping',
              missionRank: 'Rank B',
              exerciseType: 'math-mixed-numbers',
              badge: 'MIXED NUMBERS',
              description:
                'Master mixed-to-improper transmutation, regrouping across whole numbers, and borrowing techniques.',
            },
          ],
        },
        {
          id: 'math-exam-100526',
          name: 'Scroll 2: Math Mastery (10/05 Exam)',
          missionTitle: 'Scroll 2: Math Mastery (10/05 Exam)',
          difficulty: 'A-Rank Mission',
          status: 'Scroll Unlocked',
          description:
            'Master integer exponents, scientific notation, and algebraic multiply/factor skills for the 10/05 exam.',
          exercises: [
            {
              id: 'exponents-laws',
              title: 'Laws of Integer Exponents',
              exerciseType: 'math-exponents',
              badge: 'EXPONENTS',
              description:
                'Explore product, quotient, power, and negative-exponent laws, then pass a 10-card trial.',
              practicePool: exponentsPracticePool,
            },
            {
              id: 'scientific-notation',
              title: 'Scientific Notation & Orders of Magnitude',
              exerciseType: 'math-scientific-notation',
              badge: 'SCI-NOTATION',
              description:
                'Slide decimals between large and microscopic scales, then drill convert, multiply, and add.',
              practicePool: scientificNotationPracticePool,
            },
            {
              id: 'algebraic-expressions',
              title: 'Algebraic Expressions (Multiply & Factor)',
              exerciseType: 'math-algebraic-expressions',
              badge: 'ALGEBRA',
              description:
                'Use the area model to distribute and factor (including negative GCFs), then prove mastery.',
              practicePool: algebraicExpressionsPracticePool,
            },
          ],
        },
        {
          id: 'linear-equations',
          name: 'Scroll 3: Multi-Step Linear Equations',
          missionTitle: 'Scroll 3: Multi-Step Linear Equations',
          difficulty: 'A-Rank Mission',
          status: 'Scroll Unlocked',
          description:
            'Combine like terms, distribute signed factors, and clear denominators to isolate the variable.',
          exercises: [
            {
              id: 'linear-eq-like-terms',
              title: 'Combining Like Terms & Variable Isolation',
              exerciseType: 'math-linear-eq-like-terms',
              badge: 'LIKE TERMS',
              description:
                'Collapse like terms, balance variables across the equals sign, and gather constants.',
              practicePool: likeTermsPracticePool,
            },
            {
              id: 'linear-eq-distributive',
              title: 'Shadow Distributive Property',
              exerciseType: 'math-linear-eq-distributive',
              badge: 'DISTRIBUTE',
              description:
                'Expand positive and negative factors, including the sign flip in -5(x - 2), then solve.',
              practicePool: distributiveEquationsPracticePool,
            },
            {
              id: 'linear-eq-fractions',
              title: 'Rational Coefficients & Denominator Clearing',
              exerciseType: 'math-linear-eq-fractions',
              badge: 'LCD CLEAR',
              description:
                'Scale by the LCD, keep both sides equivalent, and isolate the variable.',
              practicePool: fractionEquationsPracticePool,
            },
          ],
        },
        {
          id: 'math-exam-topic-3',
          name: 'Scroll 4: Algebraic Equations (Topic 3 Exam)',
          missionTitle: 'Scroll 4: Algebraic Equations (Topic 3 Exam)',
          difficulty: 'A-Rank Mission',
          status: 'Scroll Unlocked',
          description:
            'Master combining like terms, variables on both sides, multistep equations, solution types, and two-step inequalities.',
          exercises: [
            {
              id: 'topic3-like-terms',
              title: 'Lesson 3-1: Combine Like Terms',
              exerciseType: 'math-topic3-like-terms',
              badge: 'LIKE TERMS',
              description:
                'Collect like terms into one variable expression, then use inverse operations to solve.',
              practicePool: topic3LikeTermsPracticePool,
            },
            {
              id: 'topic3-both-sides',
              title: 'Lesson 3-2: Variables on Both Sides',
              exerciseType: 'math-topic3-both-sides',
              badge: 'BOTH SIDES',
              description:
                'Gather variables on one side and constants on the other, then isolate the unknown.',
              practicePool: topic3BothSidesPracticePool,
            },
            {
              id: 'topic3-multistep',
              title: 'Lesson 3-3: Multistep Equations',
              exerciseType: 'math-topic3-multistep',
              badge: 'MULTISTEP',
              description:
                'Distribute first, then combine like terms and balance both sides.',
              practicePool: topic3MultistepPracticePool,
            },
            {
              id: 'topic3-solution-types',
              title: 'Lesson 3-4: Solution Types',
              exerciseType: 'math-topic3-solution-types',
              badge: 'SOLUTION TYPES',
              description:
                'Classify equations as one solution, no solution, or infinitely many after simplifying.',
              practicePool: topic3SolutionTypesPracticePool,
            },
            {
              id: 'topic3-inequalities',
              title: 'Lesson 3-5: Two-Step Inequalities',
              exerciseType: 'math-topic3-inequalities',
              badge: 'INEQUALITIES',
              description:
                'Isolate the variable with inverse operations, flip when multiplying or dividing by a negative, and translate word problems.',
              practicePool: topic3InequalitiesPracticePool,
            },
          ],
        },
        {
          id: 'slope-intercept',
          name: 'Scroll 5: Slope-Intercept & Linear Graphing',
          missionTitle: 'Scroll 5: Slope-Intercept & Linear Graphing',
          difficulty: 'A-Rank Mission',
          status: 'Scroll Unlocked',
          description:
            'Master the coordinate plane, slope as rise over run, and graphing or writing y = mx + b.',
          exercises: [
            {
              id: 'slope-coords',
              title: 'Coordinates & Plotting Dots',
              exerciseType: 'math-slope-coords',
              badge: 'COORDINATES',
              description:
                'Read and plot ordered pairs, then connect inputs and outputs into a straight line.',
              practicePool: slopeCoordsPracticePool,
            },
            {
              id: 'slope-find-m',
              title: 'Finding Slope (m)',
              exerciseType: 'math-slope-find-m',
              badge: 'SLOPE m',
              description:
                'Measure steepness with rise over run, including positive, negative, zero, and fractional slopes.',
              practicePool: slopeFindMPracticePool,
            },
            {
              id: 'slope-graph-ymb',
              title: 'Graphing from y = mx + b',
              exerciseType: 'math-slope-graph-ymb',
              badge: 'GRAPH LINE',
              description:
                'Plot the y-intercept, step with slope, and draw the line from slope-intercept form.',
              practicePool: slopeGraphYmbPracticePool,
            },
            {
              id: 'slope-write-ymb',
              title: 'Writing y = mx + b from a Graph',
              exerciseType: 'math-slope-write-ymb',
              badge: 'WRITE EQUATION',
              description:
                'Read b from the y-intercept, compute m from two points, and assemble the equation.',
              practicePool: slopeWriteYmbPracticePool,
            },
          ],
        },
        {
          id: 'science-grade-6',
          name: 'Science Master Scrolls',
          missionTitle: 'Science Master Scrolls',
          difficulty: 'A-Rank Mission',
          status: 'Scroll Unlocked',
          description: 'Master Earth Systems, Plate Tectonics, and more.',
          exercises: [
            {
              id: 'earth-systems-mastery',
              title: 'Earth Systems & Cycles Master Scroll',
              exerciseType: 'science-earth-systems',
              badge: 'EARTH-SYSTEMS',
              description:
                'Master the Water Cycle, Rock Cycle, Atmosphere, Earth Layers, and Heat Transfer with interactive models and a 2-streak mastery trial.',
            },
            {
              id: 'science-plate-tectonics',
              title: 'Continental Drift & Plate Tectonics',
              exerciseType: 'science-plate-tectonics',
              badge: 'A-RANK MISSION',
              description:
                "Master Wegener's theory, mantle convection, and sea-floor spreading in the Dojo, then prove mastery in a 2-streak chakra trial.",
            },
          ],
        },
      ],
    },
    {
      id: 'college-trig',
      name: 'College Trigonometry',
      theme: 'theme-college-trig',
      blurb:
        'Graph trigonometric functions and verify identities with step-by-step strategy sandboxes.',
      subjects: [
        {
          id: 'graphing-trig',
          name: 'Chapter 5: Graphing',
          description: 'Transform and graph sine, cosine, tangent, and reciprocal functions.',
          exercises: [
            {
              id: 'trig-explorer',
              title: 'Trigonometric Function Grapher & Step-by-Step Solver',
              exerciseType: 'trig-grapher',
              content:
                'Graph y = A f(B(x - C)) + D and walk through the analysis steps.',
              presets: [
                '2tan(2x)+3',
                '-3sin(2x-pi)+1',
                'cos(x-pi/2)-1',
                '2csc(x)+1',
              ],
              practicePool: [
                {
                  id: 'tg-01',
                  equation: '-3sin(2x-pi)+1',
                  prompt: 'Find amplitude/stretch, period, phase shift, and midline.',
                },
                {
                  id: 'tg-02',
                  equation: '2cos(3x)+1',
                  prompt: 'Find amplitude/stretch, period, phase shift, and midline.',
                },
                {
                  id: 'tg-03',
                  equation: 'cos(x-pi/2)-1',
                  prompt: 'Find amplitude/stretch, period, phase shift, and midline.',
                },
                {
                  id: 'tg-04',
                  equation: '2tan(2x)+3',
                  prompt: 'Find vertical stretch, period, phase shift, and midline.',
                },
                {
                  id: 'tg-05',
                  equation: '2csc(x)+1',
                  prompt: 'Find vertical stretch, period, phase shift, and midline.',
                },
                {
                  id: 'tg-06',
                  equation: '4sin(x)+2',
                  prompt: 'Find amplitude/stretch, period, phase shift, and midline.',
                },
                {
                  id: 'tg-07',
                  equation: '-2cos(2(x-pi/4))+1',
                  prompt: 'Find amplitude/stretch, period, phase shift, and midline.',
                },
                {
                  id: 'tg-08',
                  equation: '3sin(2x+pi)-1',
                  prompt: 'Find amplitude/stretch, period, phase shift, and midline.',
                },
                {
                  id: 'tg-09',
                  equation: 'sec(2x)',
                  prompt: 'Find vertical stretch, period, phase shift, and midline.',
                },
                {
                  id: 'tg-10',
                  equation: 'cot(x-pi/2)',
                  prompt: 'Find vertical stretch, period, phase shift, and midline.',
                },
                {
                  id: 'tg-11',
                  equation: '-sin(4x)+3',
                  prompt: 'Find amplitude/stretch, period, phase shift, and midline.',
                },
                {
                  id: 'tg-12',
                  equation: '5cos(x+pi/3)-2',
                  prompt: 'Find amplitude/stretch, period, phase shift, and midline.',
                },
                {
                  id: 'tg-13',
                  equation: 'tan(3x-pi)+1',
                  prompt: 'Find vertical stretch, period, phase shift, and midline.',
                },
                {
                  id: 'tg-14',
                  equation: '-4csc(2x)+2',
                  prompt: 'Find vertical stretch, period, phase shift, and midline.',
                },
                {
                  id: 'tg-15',
                  equation: '2sin(pi*x)',
                  prompt: 'Find amplitude/stretch, period, phase shift, and midline.',
                },
                {
                  id: 'tg-16',
                  equation: 'cos(2(x+pi/6))-3',
                  prompt: 'Find amplitude/stretch, period, phase shift, and midline.',
                },
              ],
            },
          ],
        },
        {
          id: 'analytic-trigonometry',
          name: 'Chapter 6: Analytic Trigonometry',
          description:
            'Verify identities and apply analytic strategies across Chapter 6 modules.',
          exercises: [
            {
              id: 'trig-verifying',
              title: 'Verifying Trigonometric Identities',
              exerciseType: 'math-trig-verifying',
              content:
                'Practice the core strategies for proving trig identities step by step.',
              practicePool: trigVerifyingPracticePool,
            },
            {
              id: 'trig-sum-diff',
              title: 'Sum and Difference Formulas',
              exerciseType: 'math-trig-sum-diff',
              content:
                'Decompose angles, solve two-triangle problems, and simplify with sum/difference identities.',
              practicePool: trigSumDiffPracticePool,
            },
            {
              id: 'trig-double-half',
              title: 'Double-Angle, Power-Reducing & Half-Angle Formulas',
              exerciseType: 'math-trig-double-half',
              content:
                'Build double angles from ratios, reduce powers, and choose half-angle signs by quadrant.',
              practicePool: trigDoubleHalfPracticePool,
            },
            {
              id: 'trig-equations',
              title: 'Solving Trigonometric Equations',
              exerciseType: 'math-trig-equations',
              content:
                'Isolate, factor without dividing away solutions, and use identities to match angles before solving.',
              practicePool: trigEquationsPracticePool,
            },
          ],
        },
      ],
    },
  ],
}

export function getGrade(gradeId) {
  return mockData.grades.find((grade) => grade.id === gradeId) ?? null
}

export function getSubject(gradeId, subjectId) {
  const grade = getGrade(gradeId)
  return grade?.subjects.find((subject) => subject.id === subjectId) ?? null
}

export function getExercise(gradeId, subjectId, exerciseId) {
  const subject = getSubject(gradeId, subjectId)
  return subject?.exercises.find((exercise) => exercise.id === exerciseId) ?? null
}

export function getNextExercise(gradeId, subjectId, exerciseId) {
  const subject = getSubject(gradeId, subjectId)
  if (!subject) return null

  const index = subject.exercises.findIndex((exercise) => exercise.id === exerciseId)
  if (index < 0 || index >= subject.exercises.length - 1) return null

  return subject.exercises[index + 1]
}
