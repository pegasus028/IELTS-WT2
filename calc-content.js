/* ===========================================================================
   QUILLMOOR ACADEMY · THE CALCULATING ENGINE — calc-content.js  (20261129)
   The mode's own data: per prompt × direction × band, the eleven values, the
   three derived forms, the frames, the extra sentences; the Tree S directions;
   the IF → THEN language bank. GENERATED: node tools/calc/build-content.js
   =========================================================================== */
window.CALC_CONTENT = {
 "version": "20261129",
 "note": "Built by tools/calc/build-content.js from tools/calc/pilot.json and bank.json. Do not edit by hand.",
 "frameSets": {
  "bands6-7": {
   "intro": "The question of {core} matters to many people today. This essay examines {shortA} and {shortB} and argues that {position}.",
   "bodyA": "The first key point is {facetA}. It works by {mechA}.{a1} We can see this clearly in {exA}.{a2} However, {nuanceA}, so this point has its limits.{a3}",
   "bodyB": "The second key point is {facetB}. It operates through {mechB}, and the effect is visible in {exB}.{b1} Even so, {nuanceB}, which is worth remembering.{b2}",
   "conclusion": "In conclusion, {positionR}. Taking {shortA} together with {shortB}, this is the most reasonable view, because {rationale}."
  },
  "R8": {
   "DISCUSS": {
    "frames": {
     "intro": "Opinion is divided on {core}. Proponents emphasise {shortA}, whereas critics point to {shortB}. This essay argues that {position}.",
     "bodyA": "At the heart of the first view lies {facetA}. The argument rests on {mechA}.{a1} A telling case is {exA}.{a2} Seldom, however, is this the whole story: {nuanceA}.{a3}",
     "bodyB": "The other side of the question is {facetB}. Its force derives from {mechB}.{b1} The effect is visible in {exB}.{b2} It would be simplistic, however, to accept this without qualification: {nuanceB}.{b3}",
     "conclusion": "On balance, {positionR}. The case rests on a simple principle: {rationale}."
    },
    "lineSources": {
     "i-open": "new (no lean C1 opener for Discuss in the Workshop bank)",
     "i-sides": "LAB.COMPONENTS i-sides C1 #3",
     "i-position": "LAB.TYPE_COMPONENTS.OPINION i-position C1 #1",
     "a-topic": "LAB.COMPONENTS a-topic C1 #2",
     "a-mech": "LAB.COMPONENTS a-mech C1 #3",
     "a-example": "LAB.TYPE_COMPONENTS.PROBLEM a-example C1 #3",
     "a-nuance": "LAB.COMPONENTS a-nuance C1 #3 (inversion)",
     "b-topic": "LAB.COMPONENTS b-topic B2 #3",
     "b-mech": "LAB.COMPONENTS b-mech C1 #3",
     "b-example": "LAB.COMPONENTS b-example C1 #3",
     "b-nuance": "LAB.COMPONENTS b-nuance C1 #2",
     "c-position": "LAB.TYPE_COMPONENTS.OPINION c-position C1 #2",
     "c-rationale": "LAB.COMPONENTS c-rationale C1 #3"
    }
   },
   "OPINION_AGAINST": {
    "frames": {
     "intro": "Calls for {core} have grown louder in recent years. Two considerations count against it: {shortA} and {shortB}. This essay argues that {position}.",
     "bodyA": "The first justification concerns {facetA}. The difficulty stems from {mechA}.{a1} A telling case is {exA}.{a2} Granted, {nuanceA}; the central point nevertheless stands.{a3}",
     "bodyB": "A second, arguably stronger, consideration is {facetB}. The damage is done by {mechB}.{b1} Instructive here is {exB}.{b2} The point holds even though {nuanceB}.{b3}",
     "conclusion": "It follows that {positionR}. The case rests on a simple principle: {rationale}."
    },
    "lineSources": {
     "i-open": "LAB.TYPE_COMPONENTS.OPINION i-open C1 #2",
     "i-sides": "LAB.TYPE_COMPONENTS.OPINION i-sides C1 #2, \"justify it\" → \"count against it\" when the writer disagrees (new variant)",
     "i-position": "OPINION i-position C1 #1",
     "a-topic": "OPINION a-topic C1 #1",
     "a-mech": "LAB.TYPE_COMPONENTS.ADVANTAGE b-mech C1 #1 (negative facet)",
     "a-example": "PROBLEM a-example C1 #3",
     "a-nuance": "OPINION a-nuance C1 #2",
     "b-topic": "OPINION b-topic C1 #1",
     "b-mech": "PROBLEM a-mech C1 #3 (negative facet)",
     "b-example": "PROBLEM b-example C1 #3",
     "b-nuance": "OPINION a-nuance C1 #3",
     "c-position": "OPINION c-position C1 #1",
     "c-rationale": "LAB.COMPONENTS c-rationale C1 #3"
    }
   },
   "ADVANTAGE": {
    "frames": {
     "intro": "Assessments of {core} vary sharply. The gains centre on {shortA}; the costs centre on {shortB}. On balance, this essay argues that {position}.",
     "bodyA": "The foremost benefit is {facetA}. The gain stems from {mechA}.{a1} A telling case is {exA}.{a2} The benefit is not universal, since {nuanceA}.{a3}",
     "bodyB": "The principal cost, however, is {facetB}. The difficulty stems from {mechB}.{b1} The effect is visible in {exB}.{b2} Yet {nuanceB}, so the cost can be contained.{b3}",
     "conclusion": "Once the two are weighed against each other, {positionR}. The case rests on a simple principle: {rationale}."
    },
    "lineSources": {
     "i-open": "ADVANTAGE i-open C1 #3",
     "i-sides": "ADVANTAGE i-sides C1 #2",
     "i-position": "ADVANTAGE i-position C1 #1",
     "a-topic": "ADVANTAGE a-topic C1 #1",
     "a-mech": "ADVANTAGE a-mech C1 #2",
     "a-example": "PROBLEM a-example C1 #3",
     "a-nuance": "ADVANTAGE a-nuance C1 #2",
     "b-topic": "ADVANTAGE b-topic C1 #2",
     "b-mech": "ADVANTAGE b-mech C1 #1",
     "b-example": "LAB.COMPONENTS b-example C1 #3",
     "b-nuance": "ADVANTAGE b-nuance C1 #2",
     "c-position": "ADVANTAGE c-position C1 #1",
     "c-rationale": "LAB.COMPONENTS c-rationale C1 #3"
    }
   },
   "PROBLEM": {
    "frames": {
     "intro": "The persistence of {core} demands explanation. The problem is rooted in {shortA}; the remedy lies in {shortB}. This essay argues that {position}.",
     "bodyA": "The principal driver of this problem is {facetA}. The cause operates by {mechA}.{a1} A telling case is {exA}.{a2} A second factor makes matters worse: {nuanceA}.{a3}",
     "bodyB": "The most promising response is {facetB}. The measure works by {mechB}.{b1} The effect is visible in {exB}.{b2} On its own, however, it falls short: {nuanceB}.{b3}",
     "conclusion": "It follows that {positionR}. The case rests on a simple principle: {rationale}."
    },
    "lineSources": {
     "i-open": "PROBLEM i-open C1 #3",
     "i-sides": "PROBLEM i-sides C1 #2",
     "i-position": "OPINION i-position C1 #1",
     "a-topic": "PROBLEM a-topic C1 #2",
     "a-mech": "PROBLEM a-mech C1 #1",
     "a-example": "PROBLEM a-example C1 #3",
     "a-nuance": "PROBLEM a-nuance C1 #2",
     "b-topic": "PROBLEM b-topic C1 #2",
     "b-mech": "PROBLEM b-mech C1 #3",
     "b-example": "LAB.COMPONENTS b-example C1 #3",
     "b-nuance": "PROBLEM b-nuance C1 #2",
     "c-position": "PROBLEM c-position C1 #3",
     "c-rationale": "LAB.COMPONENTS c-rationale C1 #3"
    }
   },
   "TWOPART_NEG": {
    "frames": {
     "intro": "Two questions follow from {core}. The answers lie in {shortA} and in {shortB} respectively. This essay argues that {position}.",
     "bodyA": "The first question turns on {facetA}. Its influence stems from {mechA}.{a1} A telling case is {exA}.{a2} This answer needs one qualification: {nuanceA}.{a3}",
     "bodyB": "On the second question, the answer turns on {facetB}. The harm operates through {mechB}.{b1} The effect is visible in {exB}.{b2} Yet {nuanceB}.{b3}",
     "conclusion": "On balance, {positionR}. The case rests on a simple principle: {rationale}."
    },
    "lineSources": {
     "i-open": "TWOPART i-open C1 #3",
     "i-sides": "TWOPART i-sides C1 #2",
     "i-position": "TWOPART i-position C1 #2",
     "a-topic": "TWOPART a-topic C1 #2",
     "a-mech": "LAB.COMPONENTS a-mech C1 #2",
     "a-example": "PROBLEM a-example C1 #3",
     "a-nuance": "TWOPART a-nuance C1 #2",
     "b-topic": "TWOPART b-topic C1 #2",
     "b-mech": "ADVANTAGE b-mech C1 #2 (negative verdict)",
     "b-example": "LAB.COMPONENTS b-example C1 #3",
     "b-nuance": "TWOPART b-nuance C1 #3",
     "c-position": "TWOPART c-position C1 #3",
     "c-rationale": "LAB.COMPONENTS c-rationale C1 #3"
    }
   }
  }
 },
 "problemBodyA67": "The root of the problem is {facetA}. It creates the problem by {mechA}.{a1} We can see the effect in {exA}.{a2} Unfortunately, a second cause makes this problem worse: {nuanceA}.{a3}",
 "directions": {
  "DISCUSS": [
   {
    "id": "D1",
    "name": "Favour view A",
    "note": "View A wins. The rejected view goes in Body A, the favoured view in Body B."
   },
   {
    "id": "D2",
    "name": "Favour view B",
    "note": "View B wins. The rejected view goes in Body A, the favoured view in Body B."
   },
   {
    "id": "D3",
    "name": "Combine the two views on stated terms",
    "note": "Keep part of each view and say exactly on what terms."
   }
  ],
  "OPINION": [
   {
    "id": "O1",
    "name": "Agree (largely)",
    "note": "Two reasons for; the Position still limits any absolute word."
   },
   {
    "id": "O2",
    "name": "Disagree (largely)",
    "note": "Two reasons against; the part you accept goes in Nuance A."
   },
   {
    "id": "O3",
    "name": "Partly agree, naming both parts",
    "note": "Body A = the part you accept, Body B = the part you reject."
   },
   {
    "id": "O4",
    "name": "Agree only on a condition",
    "note": "Body B = the condition, as the thing that can go wrong."
   }
  ],
  "ADVANTAGE": [
   {
    "id": "A1",
    "name": "The advantages outweigh",
    "note": "Nuance B shows how far the disadvantage is already managed."
   },
   {
    "id": "A2",
    "name": "The disadvantages outweigh",
    "note": "Nuance A shows why the advantage is smaller than it looks."
   },
   {
    "id": "A3",
    "name": "The advantages outweigh, on a condition",
    "note": "Nuance B (how the risk is managed) becomes the condition."
   }
  ],
  "PROBLEM": [
   {
    "id": "P1",
    "name": "Main cause first, then the measure that answers it",
    "note": "Second cause in Nuance A; second measure after Nuance B; Position: \"must first … and then …\"."
   }
  ],
  "TWOPART": [
   {
    "id": "T1",
    "name": "Question 2: positive (on balance)",
    "note": "Body B = the main gain; Nuance B = the cost that remains."
   },
   {
    "id": "T2",
    "name": "Question 2: negative (on balance)",
    "note": "Body B = the main harm; Nuance B = what partly makes up for it."
   },
   {
    "id": "T3",
    "name": "Question 2: mixed, with a condition",
    "note": "Body B = the gain for one group and the harm for another."
   }
  ]
 },
 "notDirection": {
  "DISCUSS": [
   [
    "Both views have good points",
    "That is not a direction: it does not say which view wins or on what terms you combine them."
   ]
  ],
  "OPINION": [
   [
    "I agree to some extent",
    "To what extent? A direction names how far, and which part."
   ]
  ],
  "ADVANTAGE": [
   [
    "There are both advantages and disadvantages",
    "That is a list, not a weighing. Which side is heavier?"
   ]
  ],
  "PROBLEM": [
   [
    "The government should solve the problem",
    "That names no cause and no measure. Which cause comes first, and which measure answers it?"
   ]
  ],
  "TWOPART": [
   [
    "It has both positive and negative sides",
    "The second question wants a direct answer: positive, negative, or mixed on a stated condition."
   ]
  ]
 },
 "order": [
  "p-cars-city",
  "p-fast-food-tax",
  "p-cctv-everywhere",
  "p-free-transport",
  "p-youth-unemployment",
  "p-rural-youth"
 ],
 "prompts": {
  "p-cars-city": {
   "type": "DISCUSS",
   "defaultDir": "D3",
   "think": {
    "strong": {
     "ok": "\"wherever\", in the second view; the first view asks for a total ban",
     "wrong": [
      [
       "\"should\", in the first view",
       "\"Should\" gives advice; it is not a word that claims everything."
      ],
      [
       "\"some\", at the start of the first view",
       "\"Some\" is already a limited word."
      ],
      [
       "\"own\", in the instruction",
       "Look at the two views, not the instruction sentence."
      ]
     ]
    },
    "actor": {
     "ok": "Governments: at city scale, councils or city authorities",
     "wrong": [
      [
       "Individuals: each driver decides alone",
       "Drivers have a right in the second view; they are not asked to act on the issue."
      ],
      [
       "Car companies",
       "The prompt never mentions them. Use only who the prompt names."
      ],
      [
       "Nobody: no one acts in this prompt",
       "Look at the subject of the first \"should\"."
      ]
     ]
    }
   },
   "runs": {
    "D3": {
     "6": {
      "direction": "DISCUSS · combine on stated terms (Tree S, branch D3)",
      "vars": {
       "core": "government control over private cars in city centres",
       "facetA": "the need to cut the pollution from city traffic",
       "mechA": "cutting the fumes that people breathe in busy streets",
       "exA": "clean-air zones that keep the oldest, dirtiest cars out of the centre",
       "nuanceA": "a full ban hurts workers who have no good bus or train",
       "facetB": "the freedom of each person to go where they want",
       "mechB": "keeping people free to cross the city with no government control",
       "exB": "a parent who can drive a child to school and still get to work on time",
       "nuanceB": "too much driving leads to traffic jams and dirty air",
       "position": "cities should improve their buses and trains and slowly remove the dirtiest cars",
       "rationale": "good city rules must protect the air and let people travel"
      },
      "derived": {
       "shortA": "cleaner city air",
       "shortB": "the freedom to drive",
       "positionR": "governments should make public transport better and take the worst cars off the road step by step"
      },
      "source": {
       "core": "bank B1",
       "facetA": "new",
       "mechA": "new",
       "exA": "new",
       "nuanceA": "bank A2",
       "facetB": "bank A2",
       "mechB": "bank A2",
       "exB": "new",
       "nuanceB": "bank A2",
       "position": "new",
       "rationale": "bank A2"
      },
      "frames": {
       "intro": "The question of {core} matters to many people today. This essay examines {shortA} and {shortB} and argues that {position}.",
       "bodyA": "The first key point is {facetA}. It works by {mechA}.{a1} We can see this clearly in {exA}.{a2} However, {nuanceA}, so this point has its limits.{a3}",
       "bodyB": "The second key point is {facetB}. It operates through {mechB}, and the effect is visible in {exB}.{b1} Even so, {nuanceB}, which is worth remembering.{b2}",
       "conclusion": "In conclusion, {positionR}. Taking {shortA} together with {shortB}, this is the most reasonable view, because {rationale}."
      },
      "frameSet": "Calculating Engine frame for Bands 6-7: its own introduction line + template.js b2-u-a / -b / -c",
      "extras": [
       {
        "anchor": "a3",
        "text": "Such a ban could leave a nurse on a night shift with no way to get to the hospital."
       },
       {
        "anchor": "b1",
        "text": "For many families, a car is the easiest way to reach work, school and the shops in one day."
       },
       {
        "anchor": "b2",
        "text": "When everyone drives at the same time, nobody moves quickly."
       }
      ],
      "facts": [],
      "nuance": {
       "A": "C3",
       "B": "C3"
      },
      "rules": {
       "type": "DISCUSS: Facet A = view A (ban, cleaner air) · Nuance A = limit of view A · Facet B = view B (right to drive) · Nuance B = limit of view B · Position = the terms on which the two are combined · 2 views + own opinion, no plurals",
       "position": "actor + should + two actions joined by \"and\"; limiting words \"slowly\", \"the dirtiest\"; no absolute word",
       "actor": "named doer \"governments\" → city scale: \"cities\" (6), \"councils\" (7), \"city authorities\" (8); restated with a Ward-listed subject (\"governments\", \"cities\")",
       "modal": "should (a recommendation; \"must\" would claim more than the essay shows)",
       "domain": "environment kit: air quality / air pollution, exhaust fumes (7), exhaust emissions (8), low-emission zone, public transport, congestion (8)",
       "reference": "\"this point\" (frame) · \"Such a ban\" · linker-first: However, In conclusion (+ Even so)",
       "band": "plain head nouns (control, need, freedom), one-step -ing mechanism, present simple nuance"
      }
     },
     "7": {
      "direction": "DISCUSS · combine on stated terms (Tree S, branch D3)",
      "vars": {
       "core": "government control over the use of privately owned cars in city centres",
       "facetA": "the urgent need to reduce the pollution that city traffic creates",
       "mechA": "cutting the exhaust fumes that people breathe in crowded city districts",
       "exA": "low-emission zones that keep the most polluting cars out of central districts",
       "nuanceA": "a full ban creates problems for workers with no good bus or train service",
       "facetB": "the freedom of each person to move around and travel as they choose",
       "mechB": "protecting the right of people to cross the city without state interference",
       "exB": "free entry to central districts along the ordinary public road network",
       "nuanceB": "unlimited driving builds up into constant traffic jams and dirty air",
       "position": "councils should invest in public transport while phasing out the dirtiest vehicles",
       "rationale": "good city policy has to protect the environment and keep people able to travel"
      },
      "derived": {
       "shortA": "cleaner city air",
       "shortB": "personal freedom",
       "positionR": "cities should improve buses and trains while gradually taking the most polluting cars off the road"
      },
      "source": {
       "core": "bank B2",
       "facetA": "bank B2",
       "mechA": "bank B2",
       "exA": "new",
       "nuanceA": "bank B2",
       "facetB": "bank B2",
       "mechB": "bank B2",
       "exB": "bank B2",
       "nuanceB": "bank B2",
       "position": "bank B2",
       "rationale": "bank B2"
      },
      "frames": {
       "intro": "The question of {core} matters to many people today. This essay examines {shortA} and {shortB} and argues that {position}.",
       "bodyA": "The first key point is {facetA}. It works by {mechA}.{a1} We can see this clearly in {exA}.{a2} However, {nuanceA}, so this point has its limits.{a3}",
       "bodyB": "The second key point is {facetB}. It operates through {mechB}, and the effect is visible in {exB}.{b1} Even so, {nuanceB}, which is worth remembering.{b2}",
       "conclusion": "In conclusion, {positionR}. Taking {shortA} together with {shortB}, this is the most reasonable view, because {rationale}."
      },
      "frameSet": "Calculating Engine frame for Bands 6-7: its own introduction line + template.js b2-u-a / -b / -c",
      "extras": [
       {
        "anchor": "a3",
        "text": "Such a ban could leave a nurse on a night shift with no way to reach the hospital."
       },
       {
        "anchor": "b1",
        "text": "For many families, a car is the only practical way to combine work, school and shopping in one day."
       },
       {
        "anchor": "b2",
        "text": "When everyone drives at the same time, nobody moves quickly."
       }
      ],
      "facts": [],
      "nuance": {
       "A": "C3",
       "B": "C3"
      },
      "rules": {
       "type": "DISCUSS: Facet A = view A (ban, cleaner air) · Nuance A = limit of view A · Facet B = view B (right to drive) · Nuance B = limit of view B · Position = the terms on which the two are combined · 2 views + own opinion, no plurals",
       "position": "actor + should + action + \"while\" + -ing; limiting word \"the dirtiest\"",
       "actor": "named doer \"governments\" → city scale: \"cities\" (6), \"councils\" (7), \"city authorities\" (8); restated with a Ward-listed subject (\"governments\", \"cities\")",
       "modal": "should (a recommendation; \"must\" would claim more than the essay shows)",
       "domain": "environment kit: air quality / air pollution, exhaust fumes (7), exhaust emissions (8), low-emission zone, public transport, congestion (8)",
       "reference": "\"this point\" · \"Such a ban\" · same linkers",
       "band": "bank B2: relative clauses (\"that city traffic creates\"), \"phasing out\""
      }
     },
     "8": {
      "direction": "DISCUSS · combine on stated terms (Tree S, branch D3)",
      "vars": {
       "core": "the regulation of private cars in city centres",
       "facetA": "the need to reduce the air pollution that urban traffic produces",
       "mechA": "removing exhaust emissions from the streets where most people live and work",
       "exA": "the low-emission zone, which bars the most polluting engines from central districts",
       "nuanceA": "an outright ban would strand commuters for whom no bus or train is available",
       "facetB": "the freedom of individuals to travel as they choose",
       "mechB": "protecting the right of citizens to cross the city without state interference",
       "exB": "the household that relies on one car to combine work, school and shopping in a single day",
       "nuanceB": "unrestricted driving tends to produce the congestion and polluted air that limit everyone's freedom",
       "position": "city authorities should phase out the most polluting vehicles while expanding public transport, rather than ban cars outright",
       "rationale": "a city owes its residents both clean air and the means to move, and neither an outright ban nor unrestricted driving provides both"
      },
      "derived": {
       "shortA": "cleaner air",
       "shortB": "freedom of movement",
       "positionR": "cities should bar the most polluting cars first and make sure that commuters have a bus or train to take instead"
      },
      "source": {
       "core": "guide c1",
       "facetA": "new",
       "mechA": "new",
       "exA": "new",
       "nuanceA": "new",
       "facetB": "new",
       "mechB": "guide c1",
       "exB": "new",
       "nuanceB": "new",
       "position": "new",
       "rationale": "new"
      },
      "frames": {
       "intro": "Opinion is divided on {core}. Proponents emphasise {shortA}, whereas critics point to {shortB}. This essay argues that {position}.",
       "bodyA": "At the heart of the first view lies {facetA}. The argument rests on {mechA}.{a1} A telling case is {exA}.{a2} This, however, is not the whole story: {nuanceA}.{a3}",
       "bodyB": "The other side of the question is {facetB}. Its force derives from {mechB}.{b1} The effect is visible in {exB}.{b2} It would be simplistic, however, to accept this without qualification: {nuanceB}.{b3}",
       "conclusion": "On balance, {positionR}. The case rests on a simple principle: {rationale}."
      },
      "frameSet": "R8 lean frame (DISCUSS)",
      "extras": [
       {
        "anchor": "a1",
        "text": "Doing so is likely to mean fewer breathing problems for residents."
       },
       {
        "anchor": "a3",
        "text": "Such a ban might leave a nurse on a night shift with no means of reaching the hospital."
       },
       {
        "anchor": "b3",
        "text": "A right exercised by everyone at once ends in a queue."
       }
      ],
      "facts": [],
      "nuance": {
       "A": "C3",
       "B": "C3"
      },
      "rules": {
       "type": "DISCUSS: Facet A = view A (ban, cleaner air) · Nuance A = limit of view A · Facet B = view B (right to drive) · Nuance B = limit of view B · Position = the terms on which the two are combined · 2 views + own opinion, no plurals",
       "position": "actor + should + action + \"while\" + -ing + \"rather than\" + the prompt's total measure (\"ban cars outright\")",
       "actor": "named doer \"governments\" → city scale: \"cities\" (6), \"councils\" (7), \"city authorities\" (8); restated with a Ward-listed subject (\"governments\", \"cities\")",
       "modal": "should (a recommendation; \"must\" would claim more than the essay shows)",
       "domain": "environment kit: air quality / air pollution, exhaust fumes (7), exhaust emissions (8), low-emission zone, public transport, congestion (8)",
       "reference": "\"Doing so\" · \"Such a ban\" · no sentence-initial linker; \"however\" mid-sentence twice (frame)",
       "band": "nominalised core (\"the regulation of\"), hedges would / tends to / is likely to / might, one inversion (frame, Body A), one reduced relative (Body B extra)"
      }
     }
    },
    "D1": {
     "7": {
      "direction": "DISCUSS · favour view A (the ban side): the rejected view goes in Body A, the favoured view in Body B",
      "vars": {
       "core": "government control over the use of privately owned cars in city centres",
       "facetA": "the freedom of each person to move around and travel as they choose",
       "mechA": "protecting the right of people to cross the city without state interference",
       "exA": "free entry to central districts along the ordinary public road network",
       "nuanceA": "unlimited driving builds up into constant traffic jams and dirty air",
       "facetB": "the urgent need to reduce the pollution that city traffic creates",
       "mechB": "cutting the exhaust fumes that people breathe in crowded city districts",
       "exB": "low-emission zones that keep the most polluting cars out of central districts",
       "nuanceB": "a full ban creates problems for workers with no good bus or train service",
       "position": "cleaner air should come first: councils should close the busiest central streets to private cars, with exemptions for workers who have no other transport",
       "rationale": "dirty air harms everyone who breathes it, while the problems of a ban fall on a few people who can be helped"
      },
      "derived": {
       "shortA": "personal freedom",
       "shortB": "cleaner city air",
       "positionR": "cities should keep most cars out of their busiest streets and help the workers who still need to drive"
      },
      "source": {
       "core": "bank B2",
       "facetA": "bank B2 (facetB)",
       "mechA": "bank B2 (mechB)",
       "exA": "bank B2 (exB)",
       "nuanceA": "bank B2 (nuanceB)",
       "facetB": "bank B2 (facetA)",
       "mechB": "bank B2 (mechA)",
       "exB": "new",
       "nuanceB": "bank B2 (nuanceA)",
       "position": "new",
       "rationale": "new"
      },
      "frames": {
       "intro": "The question of {core} matters to many people today. This essay examines {shortA} and {shortB} and argues that {position}.",
       "bodyA": "The first key point is {facetA}. It works by {mechA}.{a1} We can see this clearly in {exA}.{a2} However, {nuanceA}, so this point has its limits.{a3}",
       "bodyB": "The second key point is {facetB}. It operates through {mechB}, and the effect is visible in {exB}.{b1} Even so, {nuanceB}, which is worth remembering.{b2}",
       "conclusion": "In conclusion, {positionR}. Taking {shortA} together with {shortB}, this is the most reasonable view, because {rationale}."
      },
      "frameSet": "Calculating Engine frame for Bands 6-7",
      "extras": [
       {
        "anchor": "a3",
        "text": "When everyone drives at the same time, nobody moves quickly."
       },
       {
        "anchor": "b1",
        "text": "Doing so protects the children and older residents who are most at risk from dirty air."
       },
       {
        "anchor": "b2",
        "text": "This is why such a ban needs exemptions for night workers."
       }
      ],
      "facts": [],
      "nuance": {
       "A": "C3",
       "B": "C3"
      },
      "rules": {
       "type": "DISCUSS: Facet A = view A (ban, cleaner air) · Nuance A = limit of view A · Facet B = view B (right to drive) · Nuance B = limit of view B · Position = the terms on which the two are combined · 2 views + own opinion, no plurals",
       "position": "priority head + colon + actor + should + the favoured side's action + \"with exemptions for\" + the people named in Nuance B",
       "actor": "named doer \"governments\" → city scale: \"cities\" (6), \"councils\" (7), \"city authorities\" (8); restated with a Ward-listed subject (\"governments\", \"cities\")",
       "modal": "should (a recommendation; \"must\" would claim more than the essay shows)",
       "domain": "environment kit: air quality / air pollution, exhaust fumes (7), exhaust emissions (8), low-emission zone, public transport, congestion (8)",
       "reference": "\"this point\" · \"Such a ban\" · same linkers",
       "band": "bank B2: relative clauses (\"that city traffic creates\"), \"phasing out\""
      }
     }
    }
   }
  },
  "p-fast-food-tax": {
   "type": "DISCUSS",
   "defaultDir": "D3",
   "think": {
    "strong": {
     "ok": "\"entirely\", in the second view",
     "wrong": [
      [
       "\"heavy\", in the first view",
       "\"Heavy\" says how big the tax is; it does not claim everything."
      ],
      [
       "\"some\", at the start of the first view",
       "\"Some\" is already a limited word."
      ],
      [
       "\"should\", in the first view",
       "\"Should\" gives advice; it is not a word that claims everything."
      ]
     ]
    },
    "actor": {
     "ok": "Nobody is named (\"should be imposed\"), so the government",
     "wrong": [
      [
       "Fast-food companies",
       "They pay the tax; the prompt does not ask them to act."
      ],
      [
       "Each person alone",
       "People choose what they eat in the second view; that is a right, not an action on the issue."
      ],
      [
       "Doctors and hospitals",
       "The prompt never mentions them. Use only who the prompt names, or the default."
      ]
     ]
    }
   },
   "runs": {
    "D3": {
     "6": {
      "direction": "DISCUSS · combine on stated terms (D3)",
      "vars": {
       "core": "the right of the government to change what people eat with taxes",
       "facetA": "the use of high taxes on unhealthy food to improve people's health",
       "mechA": "making unhealthy food cost more so people buy less of it",
       "exA": "sugar taxes on fizzy drinks that made companies change their recipes",
       "nuanceA": "these taxes take a bigger part of poor families' money",
       "facetB": "the freedom of each person to decide what they eat and drink",
       "mechB": "letting the government give people information, not orders, so each person decides",
       "exB": "clear labels on packets and health adverts that help shoppers choose",
       "nuanceB": "real choice needs good information, and adverts shape what children like from an early age",
       "position": "governments should tax harmful ingredients and make healthy food cheaper",
       "rationale": "a choice is only real when cheap, healthy food is sold nearby"
      },
      "derived": {
       "shortA": "taxes for better health",
       "shortB": "free choice of food",
       "positionR": "the government should put taxes on the worst foods and help families to buy healthy meals"
      },
      "source": {
       "core": "bank A2",
       "facetA": "bank B1",
       "mechA": "bank A2",
       "exA": "bank A2",
       "nuanceA": "bank A2",
       "facetB": "bank A2",
       "mechB": "bank A2",
       "exB": "bank A2",
       "nuanceB": "new",
       "position": "bank A2",
       "rationale": "new"
      },
      "frames": {
       "intro": "The question of {core} matters to many people today. This essay examines {shortA} and {shortB} and argues that {position}.",
       "bodyA": "The first key point is {facetA}. It works by {mechA}.{a1} We can see this clearly in {exA}.{a2} However, {nuanceA}, so this point has its limits.{a3}",
       "bodyB": "The second key point is {facetB}. It operates through {mechB}, and the effect is visible in {exB}.{b1} Even so, {nuanceB}, which is worth remembering.{b2}",
       "conclusion": "In conclusion, {positionR}. Taking {shortA} together with {shortB}, this is the most reasonable view, because {rationale}."
      },
      "frameSet": "Calculating Engine frame for Bands 6-7: its own introduction line + template.js b2-u-a / -b / -c",
      "extras": [
       {
        "anchor": "a1",
        "text": "Doing so turns a fast-food meal from a daily habit into a treat."
       },
       {
        "anchor": "a3",
        "text": "A family with little money notices every price rise at the shop."
       },
       {
        "anchor": "b2",
        "text": "A child who sees burger adverts every week may later choose burgers just out of habit."
       }
      ],
      "facts": [],
      "nuance": {
       "A": "C6",
       "B": "C3"
      },
      "rules": {
       "type": "DISCUSS: Facet A = view A (tax for health) · Nuance A = limit of view A · Facet B = view B (free choice) · Nuance B = limit of view B · Position = the terms",
       "position": "actor + should + tax + \"and\" + make … cheaper",
       "actor": "no doer named (passive \"should be imposed\") → default for health: \"governments\"; restated as \"the government\" (6), \"the state\" (7), \"governments\" (8)",
       "modal": "should",
       "domain": "health kit: public health, unhealthy food / products; government kit: raise taxes → tax, levy (8), subsidise (8); \"a public health campaign\" → \"health campaigns\", \"public campaigns\"",
       "reference": "\"Doing so\" · \"these taxes\" · \"this point\"",
       "band": "bank A2/B1 wording: \"cost more so people buy less\""
      }
     },
     "7": {
      "direction": "DISCUSS · combine on stated terms (D3)",
      "vars": {
       "core": "the right of the state to shape what people eat through heavy taxation",
       "facetA": "the use of heavy taxes on unhealthy food in order to improve public health",
       "mechA": "making unhealthy products cost more until people clearly buy less of them",
       "exA": "sugar taxes on fizzy drinks that have made producers change their recipes",
       "nuanceA": "these taxes take a much larger share of income from the poorest families",
       "facetB": "the freedom of individual people to decide what they will eat and drink",
       "mechB": "letting the state inform people rather than force them, so each person stays in control",
       "exB": "clear labels on packets and health campaigns that help shoppers choose",
       "nuanceB": "real choice depends on good information, while advertising shapes taste from early childhood",
       "position": "governments should tax the clearly harmful ingredients and make healthy food cheaper",
       "rationale": "choice only means something when a cheap and healthy option is actually available nearby"
      },
      "derived": {
       "shortA": "health taxes on fast food",
       "shortB": "free choice over food",
       "positionR": "the state should aim taxes only at the worst ingredients and lower the cost of healthy meals"
      },
      "source": {
       "core": "bank B2",
       "facetA": "bank B2",
       "mechA": "bank B2",
       "exA": "bank B2",
       "nuanceA": "bank B2",
       "facetB": "bank B2",
       "mechB": "bank B2",
       "exB": "bank B2",
       "nuanceB": "new",
       "position": "bank B2",
       "rationale": "bank B2"
      },
      "frames": {
       "intro": "The question of {core} matters to many people today. This essay examines {shortA} and {shortB} and argues that {position}.",
       "bodyA": "The first key point is {facetA}. It works by {mechA}.{a1} We can see this clearly in {exA}.{a2} However, {nuanceA}, so this point has its limits.{a3}",
       "bodyB": "The second key point is {facetB}. It operates through {mechB}, and the effect is visible in {exB}.{b1} Even so, {nuanceB}, which is worth remembering.{b2}",
       "conclusion": "In conclusion, {positionR}. Taking {shortA} together with {shortB}, this is the most reasonable view, because {rationale}."
      },
      "frameSet": "Calculating Engine frame for Bands 6-7: its own introduction line + template.js b2-u-a / -b / -c",
      "extras": [
       {
        "anchor": "a1",
        "text": "Doing so turns a fast-food meal from a daily habit into a treat."
       },
       {
        "anchor": "b2",
        "text": "A child who watches burger advertisements every week may later choose burgers out of habit rather than judgement."
       }
      ],
      "facts": [],
      "nuance": {
       "A": "C6",
       "B": "C3"
      },
      "rules": {
       "type": "DISCUSS: Facet A = view A (tax for health) · Nuance A = limit of view A · Facet B = view B (free choice) · Nuance B = limit of view B · Position = the terms",
       "position": "the same + limiting word \"the clearly harmful\"",
       "actor": "no doer named (passive \"should be imposed\") → default for health: \"governments\"; restated as \"the government\" (6), \"the state\" (7), \"governments\" (8)",
       "modal": "should",
       "domain": "health kit: public health, unhealthy food / products; government kit: raise taxes → tax, levy (8), subsidise (8); \"a public health campaign\" → \"health campaigns\", \"public campaigns\"",
       "reference": "the same",
       "band": "bank B2: \"until people clearly buy less of them\""
      }
     },
     "8": {
      "direction": "DISCUSS · combine on stated terms (D3)",
      "vars": {
       "core": "the use of taxation to influence what people eat",
       "facetA": "the case for a tax on fast food as a public health measure",
       "mechA": "raising the price of unhealthy products until shoppers buy noticeably fewer of them",
       "exA": "the levy on sugary drinks in Britain, which led manufacturers to cut the sugar in their recipes",
       "nuanceA": "such a tax tends to take a larger share of income from the poorest households",
       "facetB": "the right of adults to decide what they eat",
       "mechB": "leaving the state to inform rather than compel, so that the decision stays with the individual",
       "exB": "clear nutritional labels and public campaigns that help shoppers to compare products",
       "nuanceB": "a choice is free only where the chooser is informed, and tastes are shaped by advertising from early childhood",
       "position": "governments should tax the most harmful ingredients while subsidising healthier alternatives",
       "rationale": "freedom of choice is meaningful only where an affordable alternative exists"
      },
      "derived": {
       "shortA": "public health",
       "shortB": "freedom of choice",
       "positionR": "governments should raise the price of the worst ingredients and lower that of healthy food"
      },
      "source": {
       "core": "new",
       "facetA": "new",
       "mechA": "new",
       "exA": "new",
       "nuanceA": "new",
       "facetB": "new",
       "mechB": "bank C1",
       "exB": "new",
       "nuanceB": "new",
       "position": "new",
       "rationale": "guide c1"
      },
      "frames": {
       "intro": "Opinion is divided on {core}. Proponents emphasise {shortA}, whereas critics point to {shortB}. This essay argues that {position}.",
       "bodyA": "At the heart of the first view lies {facetA}. The argument rests on {mechA}.{a1} A telling case is {exA}.{a2} This, however, is not the whole story: {nuanceA}.{a3}",
       "bodyB": "The other side of the question is {facetB}. Its force derives from {mechB}.{b1} The effect is visible in {exB}.{b2} It would be simplistic, however, to accept this without qualification: {nuanceB}.{b3}",
       "conclusion": "On balance, {positionR}. The case rests on a simple principle: {rationale}."
      },
      "frameSet": "R8 lean frame (DISCUSS)",
      "extras": [
       {
        "anchor": "a1",
        "text": "Such a measure can also act earlier, on what producers put on the shelf."
       },
       {
        "anchor": "b3",
        "text": "This argument is weakest for the young, since a child raised on burger advertisements may come to prefer burgers out of habit rather than judgement."
       }
      ],
      "facts": [
       "The UK Soft Drinks Industry Levy (April 2018) led manufacturers to lower the sugar in their drinks."
      ],
      "nuance": {
       "A": "C6",
       "B": "C3"
      },
      "rules": {
       "type": "DISCUSS: Facet A = view A (tax for health) · Nuance A = limit of view A · Facet B = view B (free choice) · Nuance B = limit of view B · Position = the terms",
       "position": "actor + should + tax \"the most harmful\" + \"while subsidising\"",
       "actor": "no doer named (passive \"should be imposed\") → default for health: \"governments\"; restated as \"the government\" (6), \"the state\" (7), \"governments\" (8)",
       "modal": "should",
       "domain": "health kit: public health, unhealthy food / products; government kit: raise taxes → tax, levy (8), subsidise (8); \"a public health campaign\" → \"health campaigns\", \"public campaigns\"",
       "reference": "\"Such a measure\" · \"such a tax\" · \"This argument\"",
       "band": "precise but plain: \"raising the price … until shoppers buy noticeably fewer\"; hedges tends to / can / may; one inversion (frame), one reduced relative (\"a child raised on …\")"
      }
     }
    }
   }
  },
  "p-cctv-everywhere": {
   "type": "ADVANTAGE",
   "defaultDir": "A3",
   "think": {
    "strong": {
     "ok": "\"everyone\", in what supporters say",
     "wrong": [
      [
       "\"many\", in the first sentence",
       "\"Many\" is already a limited word."
      ],
      [
       "\"ordinary\", in the first sentence",
       "\"Ordinary\" describes people; it does not claim everything."
      ],
      [
       "\"personal\", in what critics see",
       "\"Personal\" describes freedom; it does not claim everything."
      ]
     ]
    },
    "actor": {
     "ok": "Nobody: the subject is the development itself (the cameras)",
     "wrong": [
      [
       "Schools",
       "Schools are places where the cameras are, not actors asked to do something."
      ],
      [
       "The police",
       "The prompt never mentions them."
      ],
      [
       "Governments",
       "The prompt names no government. This question asks you to weigh, not to tell someone to act."
      ]
     ]
    }
   },
   "runs": {
    "A3": {
     "6": {
      "direction": "ADVANTAGE · the advantages outweigh, on a condition (A3)",
      "vars": {
       "core": "the spread of cameras in schools and public places",
       "facetA": "the way cameras help to prevent crime",
       "mechA": "making it easier to catch criminals, so crime is less worth trying",
       "exA": "station car parks, where thieves often stay away once cameras go up",
       "nuanceA": "a thief can simply move to the next street that has no camera",
       "facetB": "the loss of privacy and being watched all the time",
       "mechB": "keeping records of people's movements that can be stolen, sold or misused",
       "exB": "a data leak that puts videos of ordinary people online",
       "nuanceB": "strict rules on how long video is kept and who may see it reduce the danger",
       "position": "the advantages outweigh the disadvantages if videos are kept for a short time and few people can see them",
       "rationale": "rules can control the misuse of videos, while a crime that nobody filmed is much harder to solve"
      },
      "derived": {
       "shortA": "safety from crime",
       "shortB": "the loss of privacy",
       "positionR": "I believe that cameras do more good than harm when the videos are deleted soon and well protected"
      },
      "source": {
       "core": "bank A2",
       "facetA": "new",
       "mechA": "bank A2",
       "exA": "new",
       "nuanceA": "guide b1",
       "facetB": "bank A2",
       "mechB": "bank A2",
       "exB": "new",
       "nuanceB": "bank B1",
       "position": "guide b1",
       "rationale": "new"
      },
      "frames": {
       "intro": "The question of {core} matters to many people today. This essay examines {shortA} and {shortB} and argues that {position}.",
       "bodyA": "The first key point is {facetA}. It works by {mechA}.{a1} We can see this clearly in {exA}.{a2} However, {nuanceA}, so this point has its limits.{a3}",
       "bodyB": "The second key point is {facetB}. It operates through {mechB}, and the effect is visible in {exB}.{b1} Even so, {nuanceB}, which is worth remembering.{b2}",
       "conclusion": "In conclusion, {positionR}. Taking {shortA} together with {shortB}, this is the most reasonable view, because {rationale}."
      },
      "frameSet": "Calculating Engine frame for Bands 6-7: its own introduction line + template.js b2-u-a / -b / -c",
      "extras": [
       {
        "anchor": "a2",
        "text": "The same cameras also help people to feel safe when they travel alone at night."
       },
       {
        "anchor": "b1",
        "text": "Being filmed all day may also stop some people from joining a peaceful protest."
       },
       {
        "anchor": "b2",
        "text": "A school, for example, can delete its videos after one week."
       }
      ],
      "facts": [],
      "nuance": {
       "A": "C3",
       "B": "C5"
      },
      "rules": {
       "type": "ADVANTAGE: Facet A = the main advantage · Nuance A = limit of the advantage · Facet B = the main disadvantage · Nuance B = how far it can be managed · Position = which side outweighs (the rubric says \"outweigh\")",
       "position": "\"the advantages outweigh the disadvantages\" + \"if\" + two conditions",
       "actor": "none (schools are places here) → the subject is the development: \"the advantages\", \"cameras\"",
       "modal": "no modal of obligation; verdict verb \"outweigh\"; restated with \"I believe … more good than harm\" (6), \"more beneficial than harmful\" (7), \"outweigh\" with new nouns (8)",
       "domain": "crime kit: surveillance cameras → camera surveillance, act as a deterrent → \"the deterrent effect\" (8), petty crime → theft; technology kit: data privacy → privacy, \"a data leak / breach\"",
       "reference": "\"The same cameras\" · \"this point\"",
       "band": "\"making it easier to catch criminals, so …\"; \"often\", \"can\", \"may\""
      }
     },
     "7": {
      "direction": "ADVANTAGE · the advantages outweigh, on a condition (A3)",
      "vars": {
       "core": "the growth of camera surveillance in schools and public places",
       "facetA": "the prevention of crime and the evidence that cameras provide for investigation",
       "mechA": "raising the chance that an offender is identified, which makes theft and violence less worth trying",
       "exA": "station car parks, where theft from vehicles tends to fall once cameras are installed",
       "nuanceA": "a determined offender simply moves to the nearest street without a camera",
       "facetB": "the loss of privacy and the acceptance of being watched all the time",
       "mechB": "building up records of where law-abiding people go, which can be leaked, sold or misused by whoever holds them",
       "exB": "a data leak that puts footage of private citizens online",
       "nuanceB": "strict limits on how long footage is kept and who may see it remove much of the danger",
       "position": "the advantages outweigh the disadvantages, as long as footage is kept only briefly and access to it is tightly controlled",
       "rationale": "the risk to privacy can be controlled by rules, while a crime that nobody recorded is much harder to solve"
      },
      "derived": {
       "shortA": "safety from crime",
       "shortB": "the loss of privacy",
       "positionR": "cameras are more beneficial than harmful, provided that recordings are deleted soon and seen by few people"
      },
      "source": {
       "core": "bank B2",
       "facetA": "bank B2",
       "mechA": "bank B2",
       "exA": "new",
       "nuanceA": "bank B2",
       "facetB": "bank B2",
       "mechB": "bank B2",
       "exB": "new",
       "nuanceB": "bank B2",
       "position": "bank B2",
       "rationale": "new"
      },
      "frames": {
       "intro": "The question of {core} matters to many people today. This essay examines {shortA} and {shortB} and argues that {position}.",
       "bodyA": "The first key point is {facetA}. It works by {mechA}.{a1} We can see this clearly in {exA}.{a2} However, {nuanceA}, so this point has its limits.{a3}",
       "bodyB": "The second key point is {facetB}. It operates through {mechB}, and the effect is visible in {exB}.{b1} Even so, {nuanceB}, which is worth remembering.{b2}",
       "conclusion": "In conclusion, {positionR}. Taking {shortA} together with {shortB}, this is the most reasonable view, because {rationale}."
      },
      "frameSet": "Calculating Engine frame for Bands 6-7: its own introduction line + template.js b2-u-a / -b / -c",
      "extras": [
       {
        "anchor": "a2",
        "text": "The same cameras also reassure people travelling alone at night."
       },
       {
        "anchor": "b1",
        "text": "Constant filming may also discourage peaceful protest."
       }
      ],
      "facts": [
       "A 40-year systematic review found the largest and most consistent effects of CCTV in car parks, mainly on vehicle and property crime."
      ],
      "nuance": {
       "A": "C3",
       "B": "C5"
      },
      "rules": {
       "type": "ADVANTAGE: Facet A = the main advantage · Nuance A = limit of the advantage · Facet B = the main disadvantage · Nuance B = how far it can be managed · Position = which side outweighs (the rubric says \"outweigh\")",
       "position": "the same + \"as long as\"",
       "actor": "none (schools are places here) → the subject is the development: \"the advantages\", \"cameras\"",
       "modal": "no modal of obligation; verdict verb \"outweigh\"; restated with \"I believe … more good than harm\" (6), \"more beneficial than harmful\" (7), \"outweigh\" with new nouns (8)",
       "domain": "crime kit: surveillance cameras → camera surveillance, act as a deterrent → \"the deterrent effect\" (8), petty crime → theft; technology kit: data privacy → privacy, \"a data leak / breach\"",
       "reference": "the same",
       "band": "\"raising the chance that …, which makes …\"; \"tends to\", \"may\""
      }
     },
     "8": {
      "direction": "ADVANTAGE · the advantages outweigh, on a condition (A3)",
      "vars": {
       "core": "the expansion of camera surveillance across schools and public spaces",
       "facetA": "the deterrent effect of cameras on theft and assault",
       "mechA": "raising the probability that an offender is identified, which makes theft and assault less worth attempting",
       "exA": "the station car park, where vehicle crime tends to fall once cameras are installed",
       "nuanceA": "a determined offender simply relocates to the nearest street without a camera",
       "facetB": "the erosion of privacy in everyday life",
       "mechB": "accumulating records of where law-abiding citizens go, which can be leaked, sold or misused by those who hold them",
       "exB": "a data breach that places footage of private citizens online",
       "nuanceB": "strict limits on how long footage is retained and who may view it remove much of the danger",
       "position": "the advantages outweigh the disadvantages, provided that footage is retained briefly and access to it is tightly controlled",
       "rationale": "a partial protection is still worth having when its main risk can be contained by rules"
      },
      "derived": {
       "shortA": "public safety",
       "shortB": "privacy",
       "positionR": "the benefits to safety outweigh the costs to privacy, so long as recordings are deleted promptly and seen by few"
      },
      "source": {
       "core": "bank C1",
       "facetA": "new",
       "mechA": "bank C1",
       "exA": "new",
       "nuanceA": "bank C1",
       "facetB": "new",
       "mechB": "bank C1",
       "exB": "new",
       "nuanceB": "bank C1",
       "position": "bank C1",
       "rationale": "new"
      },
      "frames": {
       "intro": "Assessments of {core} vary sharply. The gains centre on {shortA}; the costs centre on {shortB}. On balance, this essay argues that {position}.",
       "bodyA": "The foremost benefit is {facetA}. The gain stems from {mechA}.{a1} A telling case is {exA}.{a2} The benefit is not universal, since {nuanceA}.{a3}",
       "bodyB": "The principal cost, however, is {facetB}. The difficulty stems from {mechB}.{b1} The effect is visible in {exB}.{b2} Yet {nuanceB}, so the cost can be contained.{b3}",
       "conclusion": "Once the two are weighed against each other, {positionR}. The case rests on a simple principle: {rationale}."
      },
      "frameSet": "R8 lean frame (ADVANTAGE)",
      "extras": [
       {
        "anchor": "a2",
        "text": "This advantage extends to investigation: the same footage gives detectives evidence that witnesses often cannot supply."
       },
       {
        "anchor": "b2",
        "text": "Knowing that they are filmed, some citizens may also think twice before joining a lawful protest."
       }
      ],
      "facts": [
       "A 40-year systematic review found the largest and most consistent effects of CCTV in car parks, mainly on vehicle and property crime."
      ],
      "nuance": {
       "A": "C3",
       "B": "C5"
      },
      "rules": {
       "type": "ADVANTAGE: Facet A = the main advantage · Nuance A = limit of the advantage · Facet B = the main disadvantage · Nuance B = how far it can be managed · Position = which side outweighs (the rubric says \"outweigh\")",
       "position": "the same + \"provided that\"",
       "actor": "none (schools are places here) → the subject is the development: \"the advantages\", \"cameras\"",
       "modal": "no modal of obligation; verdict verb \"outweigh\"; restated with \"I believe … more good than harm\" (6), \"more beneficial than harmful\" (7), \"outweigh\" with new nouns (8)",
       "domain": "crime kit: surveillance cameras → camera surveillance, act as a deterrent → \"the deterrent effect\" (8), petty crime → theft; technology kit: data privacy → privacy, \"a data leak / breach\"",
       "reference": "\"This advantage\" · \"the same footage\"",
       "band": "\"raising the probability that …\"; one participle clause (\"Knowing that they are filmed, …\"); \"tends to\", \"often cannot\", \"may\""
      }
     }
    }
   }
  },
  "p-free-transport": {
   "type": "OPINION",
   "defaultDir": "O2",
   "think": {
    "strong": {
     "ok": "\"best\", \"completely\" and \"all\", in the statement",
     "wrong": [
      [
       "\"growing\", in the first sentence",
       "\"Growing\" describes the problem; it does not claim everything."
      ],
      [
       "\"many\", in the first sentence",
       "\"Many\" is already a limited word."
      ],
      [
       "\"some\", in the second sentence",
       "\"Some\" is already a limited word."
      ]
     ]
    },
    "actor": {
     "ok": "Governments",
     "wrong": [
      [
       "Passengers",
       "Passengers ride free in the statement; they are not asked to act."
      ],
      [
       "Bus companies",
       "The prompt never mentions them."
      ],
      [
       "Nobody: no one acts in this prompt",
       "Look at the words after \"for\": who would make the buses free?"
      ]
     ]
    }
   },
   "runs": {
    "O2": {
     "6": {
      "direction": "OPINION · largely disagree; the part accepted is conceded in Nuance A (O2)",
      "vars": {
       "core": "free buses and trains that are paid for by taxes",
       "facetA": "the weak effect of low prices on people who drive every day",
       "mechA": "bringing walkers onto buses while drivers, who care about time, keep driving",
       "exA": "a city where free buses fill with people who used to walk, while the roads stay full of cars",
       "nuanceA": "for poor workers the fare is a real cost, and free travel helps them",
       "facetB": "the use of tax money to end fares, not to improve services",
       "mechB": "paying for lost ticket money instead of more routes and more buses",
       "exB": "a city that makes its buses free and then has no money for new routes",
       "nuanceB": "a very rich city could pay for free fares and better services",
       "position": "this idea is mostly wrong: governments should keep fares low and improve services instead of ending fares",
       "rationale": "people leave cars for fast, reliable buses, not just cheap ones"
      },
      "derived": {
       "shortA": "the small effect of lower prices",
       "shortB": "a better use of tax money",
       "positionR": "I mostly disagree: cities should keep tickets cheap and make public transport better"
      },
      "source": {
       "core": "bank A2",
       "facetA": "bank A2",
       "mechA": "bank A2",
       "exA": "new",
       "nuanceA": "new",
       "facetB": "new",
       "mechB": "bank A2",
       "exB": "new",
       "nuanceB": "bank A2",
       "position": "bank A2 + stance head (tree B)",
       "rationale": "bank A2"
      },
      "frames": {
       "intro": "The question of {core} matters to many people today. This essay examines {shortA} and {shortB} and argues that {position}.",
       "bodyA": "The first key point is {facetA}. It works by {mechA}.{a1} We can see this clearly in {exA}.{a2} However, {nuanceA}, so this point has its limits.{a3}",
       "bodyB": "The second key point is {facetB}. It operates through {mechB}, and the effect is visible in {exB}.{b1} Even so, {nuanceB}, which is worth remembering.{b2}",
       "conclusion": "In conclusion, {positionR}. Taking {shortA} together with {shortB}, this is the most reasonable view, because {rationale}."
      },
      "frameSet": "Calculating Engine frame for Bands 6-7: its own introduction line + template.js b2-u-a / -b / -c",
      "extras": [
       {
        "anchor": "a1",
        "text": "In this way, the buses get fuller, but the roads stay just as busy."
       },
       {
        "anchor": "b1",
        "text": "Drivers change when the bus comes often and goes where they need to go."
       }
      ],
      "facts": [],
      "nuance": {
       "A": "C6",
       "B": "C4"
      },
      "rules": {
       "type": "OPINION, \"to what extent\": Facet A = reason 1 · Nuance A = its limit (the part accepted) · Facet B = reason 2 · Nuance B = its limit · Position = how far + what instead",
       "position": "extent head \"this idea is mostly wrong:\" + actor + should + alternative + \"instead of ending fares\"",
       "actor": "named doer \"governments\" → kept; restated as \"cities\" (6/7) and \"governments\" (8)",
       "modal": "should (recommendation); could (the concession in Nuance B)",
       "domain": "government kit: allocate public funds → \"public money / public funds\", public services → \"the service\", raise taxes → \"paid for by taxes / funded by taxation\"; \"opportunity cost\" (8)",
       "reference": "\"In this way\" · \"this idea\" · \"this point\"",
       "band": "bank A2: \"walkers\", \"ticket money\", \"a very rich city\""
      }
     },
     "7": {
      "direction": "OPINION · largely disagree; the part accepted is conceded in Nuance A (O2)",
      "vars": {
       "core": "the provision of free buses and trains paid for by taxes",
       "facetA": "the weak effect of price alone on the choices of regular car users",
       "mechA": "attracting people who already walk or cycle while leaving drivers, who care more about time than money, unmoved",
       "exA": "a city whose free buses fill with former pedestrians while its car traffic hardly changes",
       "nuanceA": "for commuters on low incomes the fare is a real barrier that free travel removes",
       "facetB": "the use of public money to abolish fares instead of improving the service",
       "mechB": "spending the budget on replacing lost ticket income rather than on the routes and frequency that pull drivers out of their cars",
       "exB": "a city that abolishes fares and then cannot afford the new routes that drivers want",
       "nuanceB": "a city with a large budget could in theory pay for both free fares and better services",
       "position": "this policy is largely mistaken: governments should keep fares low and spend on frequency and coverage rather than abolish fares",
       "rationale": "commuters leave their cars behind when public transport is fast and reliable, not just when it is cheap"
      },
      "derived": {
       "shortA": "the weak pull of price",
       "shortB": "the best use of tax money",
       "positionR": "I largely disagree: cities should keep tickets cheap and improve the service"
      },
      "source": {
       "core": "bank B2",
       "facetA": "bank B2",
       "mechA": "bank B2",
       "exA": "new",
       "nuanceA": "bank B2",
       "facetB": "bank B2",
       "mechB": "bank B2",
       "exB": "new",
       "nuanceB": "bank B2",
       "position": "bank B2 + stance head (tree B)",
       "rationale": "bank B2"
      },
      "frames": {
       "intro": "The question of {core} matters to many people today. This essay examines {shortA} and {shortB} and argues that {position}.",
       "bodyA": "The first key point is {facetA}. It works by {mechA}.{a1} We can see this clearly in {exA}.{a2} However, {nuanceA}, so this point has its limits.{a3}",
       "bodyB": "The second key point is {facetB}. It operates through {mechB}, and the effect is visible in {exB}.{b1} Even so, {nuanceB}, which is worth remembering.{b2}",
       "conclusion": "In conclusion, {positionR}. Taking {shortA} together with {shortB}, this is the most reasonable view, because {rationale}."
      },
      "frameSet": "Calculating Engine frame for Bands 6-7: its own introduction line + template.js b2-u-a / -b / -c",
      "extras": [],
      "facts": [],
      "nuance": {
       "A": "C6",
       "B": "C4"
      },
      "rules": {
       "type": "OPINION, \"to what extent\": Facet A = reason 1 · Nuance A = its limit (the part accepted) · Facet B = reason 2 · Nuance B = its limit · Position = how far + what instead",
       "position": "extent head \"this policy is largely mistaken:\" + actor + should + alternative + \"rather than abolish fares\"",
       "actor": "named doer \"governments\" → kept; restated as \"cities\" (6/7) and \"governments\" (8)",
       "modal": "should (recommendation); could (the concession in Nuance B)",
       "domain": "government kit: allocate public funds → \"public money / public funds\", public services → \"the service\", raise taxes → \"paid for by taxes / funded by taxation\"; \"opportunity cost\" (8)",
       "reference": "\"this policy\" · \"this point\"",
       "band": "bank B2: \"former pedestrians\", \"ticket income\", \"in theory\""
      }
     },
     "8": {
      "direction": "OPINION · largely disagree; the part accepted is conceded in Nuance A (O2)",
      "vars": {
       "core": "fare-free public transport funded by taxation",
       "facetA": "the limited influence of price alone on the choices of habitual car users",
       "mechA": "attracting passengers who already walk or cycle while leaving drivers, who value time above money, unmoved",
       "exA": "a city whose free buses fill with former pedestrians while its car traffic barely changes",
       "nuanceA": "for low-income commuters the fare is a genuine barrier that free travel removes",
       "facetB": "the diversion of public funds from service quality to the abolition of the fare",
       "mechB": "spending the budget on replacing lost fare revenue rather than on the routes and frequency that draw drivers from their cars",
       "exB": "a network that gains passengers when it opens new lines and shortens waiting times",
       "nuanceB": "a city with a large budget could in principle fund both free fares and improved services",
       "position": "this proposal is largely mistaken: governments should subsidise fares and invest in frequency and coverage rather than abolish fares entirely",
       "rationale": "commuters abandon their cars when public transport is fast and reliable, not merely when it is cheap"
      },
      "derived": {
       "shortA": "the weak pull of price on drivers",
       "shortB": "the opportunity cost of abolishing fares",
       "positionR": "governments should keep fares low rather than remove them, and put the money saved into faster, more frequent services"
      },
      "source": {
       "core": "bank C1, trimmed",
       "facetA": "bank C1",
       "mechA": "bank C1",
       "exA": "new",
       "nuanceA": "bank C1",
       "facetB": "bank C1",
       "mechB": "bank C1",
       "exB": "new",
       "nuanceB": "bank C1",
       "position": "bank C1 + stance head (tree B)",
       "rationale": "bank C1"
      },
      "frames": {
       "intro": "Calls for {core} have grown louder in recent years. Two considerations count against it: {shortA} and {shortB}. This essay argues that {position}.",
       "bodyA": "The first justification concerns {facetA}. The difficulty stems from {mechA}.{a1} A telling case is {exA}.{a2} Granted, {nuanceA}; the central point nevertheless stands.{a3}",
       "bodyB": "A second, arguably stronger, consideration is {facetB}. The damage is done by {mechB}.{b1} Instructive here is {exB}.{b2} The point holds even though {nuanceB}.{b3}",
       "conclusion": "It follows that {positionR}. The case rests on a simple principle: {rationale}."
      },
      "frameSet": "R8 lean frame (OPINION_AGAINST)",
      "extras": [
       {
        "anchor": "a1",
        "text": "Abolition may therefore fill buses without emptying roads."
       },
       {
        "anchor": "b2",
        "text": "Spent on service rather than on fares, the same budget is likely to move more drivers."
       }
      ],
      "facts": [],
      "nuance": {
       "A": "C6",
       "B": "C4"
      },
      "rules": {
       "type": "OPINION, \"to what extent\": Facet A = reason 1 · Nuance A = its limit (the part accepted) · Facet B = reason 2 · Nuance B = its limit · Position = how far + what instead",
       "position": "extent head \"this proposal is largely mistaken:\" + actor + should + alternative + \"rather than abolish fares entirely\" (the absolute is named and rejected)",
       "actor": "named doer \"governments\" → kept; restated as \"cities\" (6/7) and \"governments\" (8)",
       "modal": "should (recommendation); could (the concession in Nuance B)",
       "domain": "government kit: allocate public funds → \"public money / public funds\", public services → \"the service\", raise taxes → \"paid for by taxes / funded by taxation\"; \"opportunity cost\" (8)",
       "reference": "\"this proposal\" · \"the same budget\"",
       "band": "bank C1: \"habitual car users\", \"fare revenue\", \"in principle\"; one fronted participle (\"Spent on service …\"); hedges may / is likely to / could"
      }
     }
    }
   }
  },
  "p-youth-unemployment": {
   "type": "PROBLEM",
   "defaultDir": "P1",
   "think": {
    "strong": {
     "ok": "None: no word in this prompt claims everything",
     "wrong": [
      [
       "\"many\", in the first sentence",
       "\"Many\" is already a limited word."
      ],
      [
       "\"large\", in the first sentence",
       "\"Large numbers\" says how many; it does not claim everything."
      ],
      [
       "\"each\", in the first sentence",
       "\"Each year\" is about time; it does not claim that every graduate fails."
      ]
     ]
    },
    "actor": {
     "ok": "Nobody is named (\"could be taken\"), so governments and universities",
     "wrong": [
      [
       "Young people alone",
       "Graduates suffer the problem; the measures need someone with power over courses and jobs."
      ],
      [
       "Employers alone",
       "Employers complain in the prompt, but they cannot change what universities teach on their own."
      ],
      [
       "Parents",
       "The prompt never mentions them."
      ]
     ]
    }
   },
   "runs": {
    "P1": {
     "6": {
      "direction": "PROBLEM · cause 1 = the degrees on offer, cause 2 = the timing of the choice; measure 1 = matching places to vacancies, measure 2 = placements; actors: governments and universities (P1)",
      "vars": {
       "core": "the gap between graduates' degrees and the jobs that are open",
       "facetA": "the gap between university degrees and the skills employers need",
       "mechA": "pushing students into famous courses instead of courses with open jobs",
       "exA": "a country with too many law and business graduates but empty jobs in nursing",
       "nuanceA": "students pick a course years before they know which jobs will exist",
       "facetB": "the closer matching of university places and courses to the jobs needed",
       "mechB": "funding subjects that lead to jobs and adding work at a company to each course",
       "exB": "degree courses where students switch between classes and work at a company",
       "nuanceB": "guesses about future jobs are often wrong, and a course can soon be out of date",
       "position": "governments and universities must first plan courses around the jobs that exist and then add work practice to each course",
       "rationale": "the right skills get graduates hired, which general study cannot replace"
      },
      "derived": {
       "shortA": "degrees that do not match jobs",
       "shortB": "better course planning",
       "positionR": "universities must match their courses to real jobs first and then give students some time at a company"
      },
      "source": {
       "core": "bank A2",
       "facetA": "bank A2",
       "mechA": "bank A2",
       "exA": "new",
       "nuanceA": "bank A2 + second-cause pattern (tree C)",
       "facetB": "bank B1",
       "mechB": "new",
       "exB": "bank A2",
       "nuanceB": "new",
       "position": "new",
       "rationale": "bank A2"
      },
      "frames": {
       "intro": "The question of {core} matters to many people today. This essay examines {shortA} and {shortB} and argues that {position}.",
       "bodyA": "The root of the problem is {facetA}. It creates the problem by {mechA}.{a1} We can see the effect in {exA}.{a2} Unfortunately, a second cause makes this problem worse: {nuanceA}.{a3}",
       "bodyB": "The second key point is {facetB}. It operates through {mechB}, and the effect is visible in {exB}.{b1} Even so, {nuanceB}, which is worth remembering.{b2}",
       "conclusion": "In conclusion, {positionR}. Taking {shortA} together with {shortB}, this is the most reasonable view, because {rationale}."
      },
      "frameSet": "Calculating Engine frame for Bands 6-7: its own introduction line + template.js b2-u-a / -b / -c",
      "extras": [
       {
        "anchor": "b2",
        "text": "This is why a second measure is needed: work experience lets students see real jobs early."
       }
      ],
      "facts": [],
      "nuance": {
       "A": "C1",
       "B": "C2"
      },
      "rules": {
       "type": "PROBLEM, plural \"causes\" and \"measures\": Facet A = the main cause · Nuance A = a second cause · Facet B = the solution that answers it · Nuance B = its limit, plus a second measure · Position = what must happen first",
       "position": "actors + must + first … and then …",
       "actor": "no doer named (\"measures could be taken\") → default for work/education: \"governments and universities\"; restated as \"universities\"",
       "modal": "must (a precondition); \"could\" is the rubric's word and is kept for options, not for the Position",
       "domain": "work kit: career prospects, skilled labour → \"skills employers need / require\", the unemployment rate; education kit: higher education, vocational training → \"work placements\"; \"labour-market demand\" (8)",
       "reference": "\"This is why\" · \"this point\"",
       "band": "bank A2: \"famous courses\", \"open jobs\", \"pick a course\""
      }
     },
     "7": {
      "direction": "PROBLEM · cause 1 = the degrees on offer, cause 2 = the timing of the choice; measure 1 = matching places to vacancies, measure 2 = placements; actors: governments and universities (P1)",
      "vars": {
       "core": "the gap between the qualifications of graduates and the jobs on offer",
       "facetA": "the difference between the degrees universities produce and the skills employers need",
       "mechA": "pushing students into popular courses because of their prestige rather than the vacancies that exist",
       "exA": "a country with surplus law graduates beside unfilled jobs in nursing",
       "nuanceA": "families choose a course years before they can see which jobs will exist",
       "facetB": "the closer matching of university places and courses to the jobs the economy needs",
       "mechB": "directing money and places towards the fields with vacancies and building work placements into every course",
       "exB": "degree programmes in which students split their time between lectures and a partner company",
       "nuanceB": "forecasts of demand are unreliable, and a course built for today's vacancies may soon be out of date",
       "position": "governments and universities must fund places and design courses according to where the jobs are, with a placement for every student",
       "rationale": "a graduate whose skills match a vacancy gets hired, and no amount of general education replaces that fit"
      },
      "derived": {
       "shortA": "badly matched degrees",
       "shortB": "better course planning",
       "positionR": "universities must teach what employers are hiring for and add a placement to each course"
      },
      "source": {
       "core": "bank B2",
       "facetA": "bank B2",
       "mechA": "bank B2",
       "exA": "new",
       "nuanceA": "bank B2 + second-cause pattern (tree C)",
       "facetB": "bank B2",
       "mechB": "bank B2",
       "exB": "new",
       "nuanceB": "new",
       "position": "bank B2",
       "rationale": "bank B2"
      },
      "frames": {
       "intro": "The question of {core} matters to many people today. This essay examines {shortA} and {shortB} and argues that {position}.",
       "bodyA": "The root of the problem is {facetA}. It creates the problem by {mechA}.{a1} We can see the effect in {exA}.{a2} Unfortunately, a second cause makes this problem worse: {nuanceA}.{a3}",
       "bodyB": "The second key point is {facetB}. It operates through {mechB}, and the effect is visible in {exB}.{b1} Even so, {nuanceB}, which is worth remembering.{b2}",
       "conclusion": "In conclusion, {positionR}. Taking {shortA} together with {shortB}, this is the most reasonable view, because {rationale}."
      },
      "frameSet": "Calculating Engine frame for Bands 6-7: its own introduction line + template.js b2-u-a / -b / -c",
      "extras": [
       {
        "anchor": "b2",
        "text": "This is why the second measure matters: placements show students real jobs early."
       }
      ],
      "facts": [],
      "nuance": {
       "A": "C1",
       "B": "C2"
      },
      "rules": {
       "type": "PROBLEM, plural \"causes\" and \"measures\": Facet A = the main cause · Nuance A = a second cause · Facet B = the solution that answers it · Nuance B = its limit, plus a second measure · Position = what must happen first",
       "position": "bank B2: actors + must + two actions + \"with a placement for every student\" (no ordering word: see METHOD §10)",
       "actor": "no doer named (\"measures could be taken\") → default for work/education: \"governments and universities\"; restated as \"universities\"",
       "modal": "must (a precondition); \"could\" is the rubric's word and is kept for options, not for the Position",
       "domain": "work kit: career prospects, skilled labour → \"skills employers need / require\", the unemployment rate; education kit: higher education, vocational training → \"work placements\"; \"labour-market demand\" (8)",
       "reference": "the same",
       "band": "bank B2: \"prestige\", \"vacancies\", \"forecasts … are unreliable\""
      }
     },
     "8": {
      "direction": "PROBLEM · cause 1 = the degrees on offer, cause 2 = the timing of the choice; measure 1 = matching places to vacancies, measure 2 = placements; actors: governments and universities (P1)",
      "vars": {
       "core": "the mismatch between graduate qualifications and available employment",
       "facetA": "the divergence between the degrees universities produce and the skills employers require",
       "mechA": "channelling students into courses chosen for prestige rather than for the vacancies that exist",
       "exA": "an oversupply of graduates in business and law alongside unfilled posts in engineering and nursing",
       "nuanceA": "families must choose a course when they cannot yet see which jobs will exist",
       "facetB": "the closer alignment of university places and curricula with labour-market demand",
       "mechB": "steering funding and places towards the fields with vacancies and building work placements into each course",
       "exB": "cooperative degree programmes in which students alternate between lectures and a partner company",
       "nuanceB": "forecasts of demand are unreliable, and a course designed for today's vacancies may soon be out of date",
       "position": "governments and universities must first align places and curricula with labour-market demand, and then build a work placement into each course",
       "rationale": "a graduate whose skills match a vacancy is hired, and no amount of general education substitutes for that fit"
      },
      "derived": {
       "shortA": "poorly targeted degrees",
       "shortB": "closer alignment with demand",
       "positionR": "universities must begin by designing their courses around real vacancies, and then give each student time with an employer"
      },
      "source": {
       "core": "bank C1",
       "facetA": "bank C1",
       "mechA": "bank C1, trimmed",
       "exA": "bank C1, made indefinite",
       "nuanceA": "new",
       "facetB": "bank C1",
       "mechB": "bank C1 (\"every\" → \"each\")",
       "exB": "bank C1",
       "nuanceB": "new",
       "position": "new",
       "rationale": "bank C1"
      },
      "frames": {
       "intro": "The persistence of {core} demands explanation. The problem is rooted in {shortA}; the remedy lies in {shortB}. This essay argues that {position}.",
       "bodyA": "The principal driver of this problem is {facetA}. The cause operates by {mechA}.{a1} A telling case is {exA}.{a2} A second factor makes matters worse: {nuanceA}.{a3}",
       "bodyB": "The most promising response is {facetB}. The measure works by {mechB}.{b1} The effect is visible in {exB}.{b2} On its own, however, it falls short: {nuanceB}.{b3}",
       "conclusion": "It follows that {positionR}. The case rests on a simple principle: {rationale}."
      },
      "frameSet": "R8 lean frame (PROBLEM)",
      "extras": [
       {
        "anchor": "a3",
        "text": "Chosen at school, a degree meets a labour market that has since moved on."
       },
       {
        "anchor": "b3",
        "text": "Hence the second measure: a placement lets students test a career before it is too late to change."
       }
      ],
      "facts": [],
      "nuance": {
       "A": "C1",
       "B": "C2"
      },
      "rules": {
       "type": "PROBLEM, plural \"causes\" and \"measures\": Facet A = the main cause · Nuance A = a second cause · Facet B = the solution that answers it · Nuance B = its limit, plus a second measure · Position = what must happen first",
       "position": "actors + must + first … , and then …",
       "actor": "no doer named (\"measures could be taken\") → default for work/education: \"governments and universities\"; restated as \"universities\"",
       "modal": "must (a precondition); \"could\" is the rubric's word and is kept for options, not for the Position",
       "domain": "work kit: career prospects, skilled labour → \"skills employers need / require\", the unemployment rate; education kit: higher education, vocational training → \"work placements\"; \"labour-market demand\" (8)",
       "reference": "\"this problem\" (frame) · no sentence-initial linker",
       "band": "bank C1: \"channelling\", \"divergence\", \"curricula\"; one fronted participle (\"Chosen at school, …\"); hedge may"
      }
     }
    }
   }
  },
  "p-rural-youth": {
   "type": "TWOPART",
   "defaultDir": "T2",
   "think": {
    "strong": {
     "ok": "None: no word in this prompt claims everything",
     "wrong": [
      [
       "\"many\", in the first sentence",
       "\"Many\" is already a limited word."
      ],
      [
       "\"largest\", in the first sentence",
       "\"The largest cities\" names which cities; it does not claim everything."
      ],
      [
       "\"whole\", in the second question",
       "\"As a whole\" sets the scope (the country); it is not a claim to attack."
      ]
     ]
    },
    "actor": {
     "ok": "Nobody: the questions ask for reasons and a judgement, not a policy",
     "wrong": [
      [
       "Governments",
       "The prompt names no government and asks for no measure."
      ],
      [
       "Young people",
       "They are the subject of the facts, not actors asked to do something."
      ],
      [
       "Village schools",
       "The prompt never mentions them."
      ]
     ]
    }
   },
   "runs": {
    "T2": {
     "6": {
      "direction": "TWOPART · question 2 answered \"negative\", with a concession (T2)",
      "vars": {
       "core": "the move of young people from the countryside to big cities",
       "facetA": "the universities and skilled jobs found in only a few big cities",
       "mechA": "pulling ambitious students to the one place with the courses and jobs",
       "exA": "capitals that hold most of a country's universities, offices and hospitals",
       "nuanceA": "many young people go for city freedom as much as for work",
       "facetB": "empty villages and overcrowded cities that receive the newcomers",
       "mechB": "leaving villages to old people while city homes and buses overflow",
       "exB": "country towns whose school closed as the capital built more towers",
       "nuanceB": "money sent home and skills brought back partly make up for this",
       "position": "this move is mostly bad for the country, even if it helps the young people who leave",
       "rationale": "a country wastes talent when all its chances are in one city"
      },
      "derived": {
       "shortA": "the pull of city jobs and courses",
       "shortB": "empty villages and crowded cities",
       "positionR": "I believe that the country loses more than it gains from this change"
      },
      "source": {
       "core": "bank A2",
       "facetA": "bank A2",
       "mechA": "bank A2",
       "exA": "bank A2",
       "nuanceA": "bank A2",
       "facetB": "bank A2",
       "mechB": "bank A2",
       "exB": "bank A2",
       "nuanceB": "bank A2",
       "position": "new",
       "rationale": "bank A2"
      },
      "frames": {
       "intro": "The question of {core} matters to many people today. This essay examines {shortA} and {shortB} and argues that {position}.",
       "bodyA": "The first key point is {facetA}. It works by {mechA}.{a1} We can see this clearly in {exA}.{a2} However, {nuanceA}, so this point has its limits.{a3}",
       "bodyB": "The second key point is {facetB}. It operates through {mechB}, and the effect is visible in {exB}.{b1} Even so, {nuanceB}, which is worth remembering.{b2}",
       "conclusion": "In conclusion, {positionR}. Taking {shortA} together with {shortB}, this is the most reasonable view, because {rationale}."
      },
      "frameSet": "Calculating Engine frame for Bands 6-7: its own introduction line + template.js b2-u-a / -b / -c",
      "extras": [
       {
        "anchor": "a1",
        "text": "A student who wants to be an engineer often has no course near home."
       },
       {
        "anchor": "a3",
        "text": "In a big city, they can live in their own way."
       },
       {
        "anchor": "b1",
        "text": "A village with no young adults soon loses its shops and its clinic."
       }
      ],
      "facts": [],
      "nuance": {
       "A": "C1",
       "B": "C6"
      },
      "rules": {
       "type": "TWOPART (\"What are the reasons …? Is it a positive or a negative development …?\"): Facet A = answer to question 1 · Nuance A = limit of that answer (here: a second reason, because the rubric says \"reasons\") · Facet B = answer to question 2 · Nuance B = limit of that answer · Position = the direct answer to the evaluative question, with its scope",
       "position": "\"this move is mostly bad for the country\" + \"even if\" + concession",
       "actor": "none; no policy is asked for → the subject is the movement; no modal of obligation (Band 7 keeps the bank's \"governments should …\")",
       "modal": "none at 6 and 8; should at 7 (bank)",
       "domain": "government kit: an ageing population, public services → \"housing, transport and schools\", invest in infrastructure; culture kit: brain drain (not used: it names movement between countries)",
       "reference": "\"this move\" · \"this point\"",
       "band": "bank A2: \"empty villages\", \"old people\", \"make up for\""
      }
     },
     "7": {
      "direction": "TWOPART · question 2 answered \"negative\", with a concession (T2)",
      "vars": {
       "core": "the movement of young people from country areas to big cities",
       "facetA": "the concentration of universities and skilled jobs in a few big cities",
       "mechA": "pulling ambitious school leavers to the few places where the courses and careers they want actually exist",
       "exA": "capital cities that hold most of a country's universities, head offices and hospitals",
       "nuanceA": "many young people leave as much for the freedom of a city as for its opportunities",
       "facetB": "the emptying of country communities and the overloading of the cities that take them in",
       "mechB": "leaving villages with an ageing population and few workers, while city housing, transport and schools are stretched past their limits",
       "exB": "provincial towns where the school has closed while the capital builds more and more tower blocks",
       "nuanceB": "the money migrants send home and the skills some eventually bring back partly make up for the loss",
       "position": "the movement is a negative development overall, and governments should place universities, hospitals and employers in regional cities",
       "rationale": "a country that puts all its opportunity in one city wastes the talent of every region outside it"
      },
      "derived": {
       "shortA": "the pull of city universities and jobs",
       "shortB": "rural decline and urban crowding",
       "positionR": "this trend harms the country, so governments should spread good jobs across the regions"
      },
      "source": {
       "core": "bank B2",
       "facetA": "bank B2",
       "mechA": "new",
       "exA": "bank B2",
       "nuanceA": "bank B2",
       "facetB": "bank B2",
       "mechB": "new",
       "exB": "bank B2",
       "nuanceB": "bank B2",
       "position": "bank B2",
       "rationale": "bank B2"
      },
      "frames": {
       "intro": "The question of {core} matters to many people today. This essay examines {shortA} and {shortB} and argues that {position}.",
       "bodyA": "The first key point is {facetA}. It works by {mechA}.{a1} We can see this clearly in {exA}.{a2} However, {nuanceA}, so this point has its limits.{a3}",
       "bodyB": "The second key point is {facetB}. It operates through {mechB}, and the effect is visible in {exB}.{b1} Even so, {nuanceB}, which is worth remembering.{b2}",
       "conclusion": "In conclusion, {positionR}. Taking {shortA} together with {shortB}, this is the most reasonable view, because {rationale}."
      },
      "frameSet": "Calculating Engine frame for Bands 6-7: its own introduction line + template.js b2-u-a / -b / -c",
      "extras": [],
      "facts": [],
      "nuance": {
       "A": "C1",
       "B": "C6"
      },
      "rules": {
       "type": "TWOPART (\"What are the reasons …? Is it a positive or a negative development …?\"): Facet A = answer to question 1 · Nuance A = limit of that answer (here: a second reason, because the rubric says \"reasons\") · Facet B = answer to question 2 · Nuance B = limit of that answer · Position = the direct answer to the evaluative question, with its scope",
       "position": "bank B2: \"the movement is a negative development overall\" + a recommendation the rubric does not ask for (see METHOD §10)",
       "actor": "none; no policy is asked for → the subject is the movement; no modal of obligation (Band 7 keeps the bank's \"governments should …\")",
       "modal": "none at 6 and 8; should at 7 (bank)",
       "domain": "government kit: an ageing population, public services → \"housing, transport and schools\", invest in infrastructure; culture kit: brain drain (not used: it names movement between countries)",
       "reference": "\"this trend\" · \"this point\"",
       "band": "bank B2: \"concentration\", \"an ageing population\", \"stretched past their limits\""
      }
     },
     "8": {
      "direction": "TWOPART · question 2 answered \"negative\", with a concession (T2)",
      "vars": {
       "core": "the migration of young people from rural areas to major cities",
       "facetA": "the concentration of higher education and skilled employment in a few large cities",
       "mechA": "drawing ambitious school leavers to the few places where the courses and careers they want actually exist",
       "exA": "the capital that holds most of a country's universities, head offices and hospitals",
       "nuanceA": "many young people leave as much for the anonymity and freedom of a city as for its opportunities",
       "facetB": "the hollowing out of rural communities and the overloading of the cities that absorb them",
       "mechB": "leaving villages with an ageing population and few workers, while the city's housing, transport and schools are stretched beyond capacity",
       "exB": "provincial towns where the school has closed while the capital builds ever more tower blocks",
       "nuanceB": "the money migrants send home and the skills some eventually bring back partly offset the loss",
       "position": "this movement is, on balance, a negative development for the nation, even though it rewards many who leave",
       "rationale": "a country that concentrates opportunity in a single city wastes the potential of every region outside it"
      },
      "derived": {
       "shortA": "the concentration of opportunity",
       "shortB": "the cost to the regions",
       "positionR": "the country loses more from its ageing villages and overloaded cities than its migrants gain"
      },
      "source": {
       "core": "bank C1",
       "facetA": "bank C1",
       "mechA": "guide c1",
       "exA": "bank C1, singular",
       "nuanceA": "bank C1",
       "facetB": "bank C1",
       "mechB": "bank C1 (\"no workers\" → \"few workers\")",
       "exB": "bank C1",
       "nuanceB": "bank C1",
       "position": "new",
       "rationale": "bank C1"
      },
      "frames": {
       "intro": "Two questions follow from {core}. The answers lie in {shortA} and in {shortB} respectively. This essay argues that {position}.",
       "bodyA": "The first question turns on {facetA}. Its influence stems from {mechA}.{a1} A telling case is {exA}.{a2} This answer needs one qualification: {nuanceA}.{a3}",
       "bodyB": "On the second question, the answer turns on {facetB}. The harm operates through {mechB}.{b1} The effect is visible in {exB}.{b2} Yet {nuanceB}.{b3}",
       "conclusion": "On balance, {positionR}. The case rests on a simple principle: {rationale}."
      },
      "frameSet": "R8 lean frame (TWOPART_NEG)",
      "extras": [
       {
        "anchor": "a1",
        "text": "This trend tends to feed itself: each graduate who stays adds to the capital's pull."
       },
       {
        "anchor": "b2",
        "text": "Deprived of its young adults, a village loses those who would have run its shops and clinics."
       }
      ],
      "facts": [],
      "nuance": {
       "A": "C1",
       "B": "C6"
      },
      "rules": {
       "type": "TWOPART (\"What are the reasons …? Is it a positive or a negative development …?\"): Facet A = answer to question 1 · Nuance A = limit of that answer (here: a second reason, because the rubric says \"reasons\") · Facet B = answer to question 2 · Nuance B = limit of that answer · Position = the direct answer to the evaluative question, with its scope",
       "position": "\"this movement is, on balance, a negative development for the nation\" + \"even though\" + concession",
       "actor": "none; no policy is asked for → the subject is the movement; no modal of obligation (Band 7 keeps the bank's \"governments should …\")",
       "modal": "none at 6 and 8; should at 7 (bank)",
       "domain": "government kit: an ageing population, public services → \"housing, transport and schools\", invest in infrastructure; culture kit: brain drain (not used: it names movement between countries)",
       "reference": "\"This trend\" · \"This answer\" (frame)",
       "band": "bank C1: \"hollowing out\", \"beyond capacity\", \"offset\"; one fronted participle (\"Deprived of its young adults, …\"); hedge tends to"
      }
     }
    }
   }
  }
 },
 "bank": [
  {
   "card": 1,
   "signal": "type=DISCUSS",
   "variable": "position",
   "band": 6,
   "direction": "D3 combine on stated terms",
   "pattern": "{actor} should {verb1} and slowly {verb2}",
   "words": [
    "should",
    "and",
    "slowly",
    "the dirtiest",
    "the worst"
   ],
   "grammar": "present; one modal; two base verbs joined by \"and\"",
   "example": "cities should improve their buses and trains and slowly remove the dirtiest cars",
   "never": [
    "both views have good points",
    "it depends",
    "must",
    "all cars"
   ]
  },
  {
   "card": 1,
   "signal": "type=DISCUSS",
   "variable": "position",
   "band": 7,
   "direction": "D3 combine on stated terms",
   "pattern": "{actor} should {verb1} while {verb2-ing}",
   "words": [
    "should",
    "while",
    "gradually",
    "phasing out",
    "the most polluting",
    "the clearly harmful"
   ],
   "grammar": "\"while\" + -ing, same subject",
   "example": "councils should invest in public transport while phasing out the dirtiest vehicles",
   "never": [
    "while + base verb",
    "although ... but",
    "should to"
   ]
  },
  {
   "card": 1,
   "signal": "type=DISCUSS",
   "variable": "position",
   "band": 8,
   "direction": "D3 combine on stated terms",
   "pattern": "{actor} should {verb1} while {verb2-ing}, rather than {the prompt's total measure}",
   "words": [
    "should",
    "while",
    "rather than",
    "outright",
    "phase out",
    "subsidising"
   ],
   "grammar": "\"rather than\" + base verb; the absolute word only after \"rather than\"",
   "example": "city authorities should phase out the most polluting vehicles while expanding public transport, rather than ban cars outright",
   "never": [
    "may perhaps consider",
    "a ban on all cars",
    "it could be argued that both"
   ]
  },
  {
   "card": 2,
   "signal": "type=DISCUSS",
   "variable": "position",
   "band": 6,
   "direction": "D1/D2 favour one view",
   "pattern": "{favoured value} is more important: {actor} should {verb}, but {help for those who lose}",
   "words": [
    "is more important",
    "should",
    "but",
    "help"
   ],
   "grammar": "colon after the head; \"but\" joins two full clauses",
   "example": "",
   "never": [
    "I agree with the first view",
    "both are important"
   ]
  },
  {
   "card": 2,
   "signal": "type=DISCUSS",
   "variable": "position",
   "band": 7,
   "direction": "D1/D2 favour one view",
   "pattern": "{favoured value} should come first: {actor} should {verb}, with exemptions for {people in the other side's Nuance}",
   "words": [
    "should come first",
    "with exemptions for",
    "who have no"
   ],
   "grammar": "\"with\" + noun phrase + relative clause",
   "example": "cleaner air should come first: councils should close the busiest central streets to private cars, with exemptions for workers who have no other transport",
   "never": [
    "should come first, although the other view is also right"
   ]
  },
  {
   "card": 2,
   "signal": "type=DISCUSS",
   "variable": "position",
   "band": 8,
   "direction": "D1/D2 favour one view",
   "pattern": "{favoured value} must take priority: {actor} should {verb}, provided that {safeguard}",
   "words": [
    "must take priority",
    "provided that",
    "exempt",
    "those for whom"
   ],
   "grammar": "\"provided that\" + clause, present simple",
   "example": "",
   "never": [
    "undeniably",
    "the only solution",
    "without exception"
   ]
  },
  {
   "card": 3,
   "signal": "type=OPINION & extent=true",
   "variable": "position",
   "band": 6,
   "direction": "O2 disagree",
   "pattern": "this idea is mostly wrong: {actor} should {A} instead of {B-ing}",
   "words": [
    "mostly",
    "wrong",
    "should",
    "instead of"
   ],
   "grammar": "head clause (be + adjective), colon, actor + should + base verb; \"instead of\" + -ing",
   "example": "this idea is mostly wrong: governments should keep fares low and improve services instead of ending fares",
   "never": [
    "I totally disagree",
    "I completely disagree",
    "I disagree to some extent",
    "this is a bad idea"
   ]
  },
  {
   "card": 3,
   "signal": "type=OPINION & extent=true",
   "variable": "position",
   "band": 7,
   "direction": "O2 disagree",
   "pattern": "this policy is largely mistaken: {actor} should {A} rather than {B}",
   "words": [
    "largely",
    "mistaken",
    "should",
    "rather than"
   ],
   "grammar": "\"rather than\" + base verb",
   "example": "this policy is largely mistaken: governments should keep fares low and spend on frequency and coverage rather than abolish fares",
   "never": [
    "I totally disagree",
    "the best solution",
    "somewhat"
   ]
  },
  {
   "card": 3,
   "signal": "type=OPINION & extent=true",
   "variable": "position",
   "band": 8,
   "direction": "O2 disagree",
   "pattern": "this proposal is largely mistaken: {actor} should {A} rather than {B} entirely",
   "words": [
    "largely",
    "mistaken",
    "rather than",
    "entirely",
    "subsidise"
   ],
   "grammar": "the prompt's absolute word named after \"rather than\"",
   "example": "this proposal is largely mistaken: governments should subsidise fares and invest in frequency and coverage rather than abolish fares entirely",
   "never": [
    "utterly misguided",
    "I vehemently disagree"
   ]
  },
  {
   "card": 3,
   "signal": "type=OPINION & extent=true",
   "variable": "position",
   "band": 6,
   "direction": "O1 agree",
   "pattern": "this idea is mostly right: {actor} should {A}, because {B}",
   "words": [
    "mostly",
    "right",
    "should",
    "because"
   ],
   "grammar": "as above",
   "example": "",
   "never": [
    "I strongly agree with this statement",
    "this is the best solution"
   ]
  },
  {
   "card": 3,
   "signal": "type=OPINION & extent=true",
   "variable": "position",
   "band": 7,
   "direction": "O1 agree",
   "pattern": "this policy is largely right: {actor} should {A}, although {B}",
   "words": [
    "largely",
    "right",
    "although"
   ],
   "grammar": "\"although\" + clause",
   "example": "",
   "never": [
    "I totally agree"
   ]
  },
  {
   "card": 3,
   "signal": "type=OPINION & extent=true",
   "variable": "position",
   "band": 8,
   "direction": "O1 agree",
   "pattern": "this proposal is largely justified: {actor} should {A}, even though {B}",
   "words": [
    "largely",
    "justified",
    "even though"
   ],
   "grammar": "\"even though\" + clause",
   "example": "",
   "never": [
    "undeniably correct"
   ]
  },
  {
   "card": 3,
   "signal": "type=OPINION & extent=true",
   "variable": "position",
   "band": 6,
   "direction": "O3 partly agree",
   "pattern": "this idea is only partly right: {part accepted}, but {part rejected}",
   "words": [
    "only partly",
    "but"
   ],
   "grammar": "two full clauses joined by \"but\"",
   "example": "",
   "never": [
    "I partly agree",
    "more or less"
   ]
  },
  {
   "card": 3,
   "signal": "type=OPINION & extent=true",
   "variable": "position",
   "band": 7,
   "direction": "O3 partly agree",
   "pattern": "this policy is only partly right: {part accepted}, but {part rejected}",
   "words": [
    "only partly",
    "but"
   ],
   "grammar": "as above",
   "example": "",
   "never": [
    "somewhat",
    "to some extent (with no \"what\")"
   ]
  },
  {
   "card": 3,
   "signal": "type=OPINION & extent=true",
   "variable": "position",
   "band": 8,
   "direction": "O3 partly agree",
   "pattern": "this proposal is justified only in part: {part accepted}, but {part rejected}",
   "words": [
    "only in part",
    "but"
   ],
   "grammar": "as above",
   "example": "",
   "never": [
    "to a certain degree"
   ]
  },
  {
   "card": 3,
   "signal": "type=OPINION & extent=true",
   "variable": "position",
   "band": 6,
   "direction": "O4 agree with a condition",
   "pattern": "this idea is right only if {condition}",
   "words": [
    "only if"
   ],
   "grammar": "\"only if\" + present simple",
   "example": "",
   "never": [
    "it depends on the situation",
    "maybe"
   ]
  },
  {
   "card": 3,
   "signal": "type=OPINION & extent=true",
   "variable": "position",
   "band": 7,
   "direction": "O4 agree with a condition",
   "pattern": "this policy is right only if {condition}",
   "words": [
    "only if",
    "as long as"
   ],
   "grammar": "as above",
   "example": "",
   "never": [
    "it depends"
   ]
  },
  {
   "card": 3,
   "signal": "type=OPINION & extent=true",
   "variable": "position",
   "band": 8,
   "direction": "O4 agree with a condition",
   "pattern": "this proposal is justified only where {condition}",
   "words": [
    "only where",
    "provided that"
   ],
   "grammar": "\"only where\" + clause",
   "example": "",
   "never": [
    "in certain circumstances (unnamed)"
   ]
  },
  {
   "card": 4,
   "signal": "type=ADVANTAGE",
   "variable": "position",
   "band": 6,
   "direction": "A3 outweigh on a condition",
   "pattern": "the advantages outweigh the disadvantages if {condition 1} and {condition 2}",
   "words": [
    "outweigh",
    "if"
   ],
   "grammar": "plural subject + base form; present simple after \"if\"",
   "example": "the advantages outweigh the disadvantages if videos are kept for a short time and few people can see them",
   "never": [
    "the advantages may outweigh",
    "there are advantages and disadvantages",
    "outweight",
    "overweigh"
   ]
  },
  {
   "card": 4,
   "signal": "type=ADVANTAGE",
   "variable": "position",
   "band": 7,
   "direction": "A3 outweigh on a condition",
   "pattern": "the advantages outweigh the disadvantages, as long as {passive clause} and {passive clause}",
   "words": [
    "outweigh",
    "as long as",
    "only briefly",
    "tightly"
   ],
   "grammar": "present simple passive in the condition; no \"will\"",
   "example": "the advantages outweigh the disadvantages, as long as footage is kept only briefly and access to it is tightly controlled",
   "never": [
    "may outweigh",
    "will be kept"
   ]
  },
  {
   "card": 4,
   "signal": "type=ADVANTAGE",
   "variable": "position",
   "band": 8,
   "direction": "A3 outweigh on a condition",
   "pattern": "the advantages outweigh the disadvantages, provided that {passive clause} and {passive clause}",
   "words": [
    "outweigh",
    "provided that",
    "retained",
    "tightly controlled"
   ],
   "grammar": "as above",
   "example": "the advantages outweigh the disadvantages, provided that footage is retained briefly and access to it is tightly controlled",
   "never": [
    "far outweigh in every case"
   ]
  },
  {
   "card": 4,
   "signal": "type=ADVANTAGE",
   "variable": "position",
   "band": 6,
   "direction": "A1 advantages heavier",
   "pattern": "the advantages are clearly greater than the disadvantages",
   "words": [
    "clearly",
    "greater than"
   ],
   "grammar": "comparative",
   "example": "",
   "never": [
    "totally"
   ]
  },
  {
   "card": 4,
   "signal": "type=ADVANTAGE",
   "variable": "position",
   "band": 7,
   "direction": "A1 advantages heavier",
   "pattern": "the advantages clearly outweigh the disadvantages",
   "words": [
    "clearly",
    "outweigh"
   ],
   "grammar": "plural subject + base form",
   "example": "",
   "never": [
    "outweighs"
   ]
  },
  {
   "card": 4,
   "signal": "type=ADVANTAGE",
   "variable": "position",
   "band": 8,
   "direction": "A1 advantages heavier",
   "pattern": "the benefits clearly outweigh the costs",
   "words": [
    "benefits",
    "costs",
    "clearly"
   ],
   "grammar": "as above",
   "example": "",
   "never": [
    "far outweigh in every case"
   ]
  },
  {
   "card": 4,
   "signal": "type=ADVANTAGE",
   "variable": "position",
   "band": 6,
   "direction": "A2 disadvantages heavier",
   "pattern": "the disadvantages are greater than the advantages, because {clause}",
   "words": [
    "greater than",
    "because"
   ],
   "grammar": "comparative + reason clause",
   "example": "",
   "never": [
    "this development is bad"
   ]
  },
  {
   "card": 4,
   "signal": "type=ADVANTAGE",
   "variable": "position",
   "band": 7,
   "direction": "A2 disadvantages heavier",
   "pattern": "the disadvantages outweigh the advantages, because {clause}",
   "words": [
    "outweigh",
    "because"
   ],
   "grammar": "as above",
   "example": "",
   "never": [
    "is bad"
   ]
  },
  {
   "card": 4,
   "signal": "type=ADVANTAGE",
   "variable": "position",
   "band": 8,
   "direction": "A2 disadvantages heavier",
   "pattern": "the costs outweigh the benefits, since {clause}",
   "words": [
    "costs",
    "benefits",
    "since"
   ],
   "grammar": "as above",
   "example": "",
   "never": [
    "is detrimental in all respects"
   ]
  },
  {
   "card": 5,
   "signal": "type=PROBLEM",
   "variable": "position",
   "band": 6,
   "direction": "P order of measures",
   "pattern": "{actors} must first {verb1} and then {verb2}",
   "words": [
    "must",
    "first",
    "and then",
    "each"
   ],
   "grammar": "must + base verb; \"first ... then\"",
   "example": "governments and universities must first plan courses around the jobs that exist and then add work practice to each course",
   "never": [
    "the government should solve this problem",
    "could maybe"
   ]
  },
  {
   "card": 5,
   "signal": "type=PROBLEM",
   "variable": "position",
   "band": 7,
   "direction": "P order of measures",
   "pattern": "{actors} must {verb1} and {verb2}, with {measure 2}",
   "words": [
    "must",
    "according to",
    "with a ... for"
   ],
   "grammar": "must + two base verbs",
   "example": "governments and universities must fund places and design courses according to where the jobs are, with a placement for every student",
   "never": [
    "measures should be taken",
    "a solution that matches no cause"
   ]
  },
  {
   "card": 5,
   "signal": "type=PROBLEM",
   "variable": "position",
   "band": 8,
   "direction": "P order of measures",
   "pattern": "{actors} must first {verb1}, and then {verb2}",
   "words": [
    "must first",
    "and then",
    "align ... with",
    "build ... into"
   ],
   "grammar": "must + base; comma before \"and then\"",
   "example": "governments and universities must first align places and curricula with labour-market demand, and then build a work placement into each course",
   "never": [
    "it is imperative that",
    "a multi-pronged approach",
    "could"
   ]
  },
  {
   "card": 6,
   "signal": "type=TWOPART & evaluative question",
   "variable": "position",
   "band": 6,
   "direction": "T2 negative",
   "pattern": "this {move} is mostly bad for {scope}, even if it helps {who}",
   "words": [
    "mostly",
    "bad for",
    "even if"
   ],
   "grammar": "be + adjective; present simple",
   "example": "this move is mostly bad for the country, even if it helps the young people who leave",
   "never": [
    "it has both positive and negative sides",
    "it might be negative",
    "a bad thing"
   ]
  },
  {
   "card": 6,
   "signal": "type=TWOPART & evaluative question",
   "variable": "position",
   "band": 7,
   "direction": "T2 negative",
   "pattern": "this {movement} is a negative development overall, although it benefits {who}",
   "words": [
    "a negative development",
    "overall",
    "although"
   ],
   "grammar": "a + adjective + development",
   "example": "",
   "never": [
    "it might be negative"
   ]
  },
  {
   "card": 6,
   "signal": "type=TWOPART & evaluative question",
   "variable": "position",
   "band": 8,
   "direction": "T2 negative",
   "pattern": "this {movement} is, on balance, a negative development for {scope}, even though it rewards {who}",
   "words": [
    "on balance",
    "for the nation",
    "even though",
    "rewards"
   ],
   "grammar": "the scope reworded; \"even though\" + clause",
   "example": "this movement is, on balance, a negative development for the nation, even though it rewards many who leave",
   "never": [
    "unequivocally detrimental"
   ]
  },
  {
   "card": 6,
   "signal": "type=TWOPART & evaluative question",
   "variable": "position",
   "band": 6,
   "direction": "T1 positive",
   "pattern": "this {change} is mostly good for {scope}, if {condition}",
   "words": [
    "mostly",
    "good for",
    "if"
   ],
   "grammar": "as above",
   "example": "",
   "never": [
    "it is totally positive"
   ]
  },
  {
   "card": 6,
   "signal": "type=TWOPART & evaluative question",
   "variable": "position",
   "band": 7,
   "direction": "T1 positive",
   "pattern": "this {change} is a positive development overall, as long as {condition}",
   "words": [
    "overall",
    "as long as"
   ],
   "grammar": "as above",
   "example": "",
   "never": [
    "progress cannot be stopped"
   ]
  },
  {
   "card": 6,
   "signal": "type=TWOPART & evaluative question",
   "variable": "position",
   "band": 8,
   "direction": "T1 positive",
   "pattern": "this {change} is, on balance, a positive development for {scope}, provided that {condition}",
   "words": [
    "on balance",
    "provided that"
   ],
   "grammar": "as above",
   "example": "",
   "never": [
    "an unqualified good"
   ]
  },
  {
   "card": 6,
   "signal": "type=TWOPART & evaluative question",
   "variable": "position",
   "band": 6,
   "direction": "T3 mixed, with a condition",
   "pattern": "this {change} is good for {A} but bad for {B} unless {condition}",
   "words": [
    "but",
    "unless"
   ],
   "grammar": "\"unless\" + present simple",
   "example": "",
   "never": [
    "it depends",
    "there are two sides"
   ]
  },
  {
   "card": 6,
   "signal": "type=TWOPART & evaluative question",
   "variable": "position",
   "band": 7,
   "direction": "T3 mixed, with a condition",
   "pattern": "this {change} benefits {A} but harms {B} unless {condition}",
   "words": [
    "benefits",
    "harms",
    "unless"
   ],
   "grammar": "as above",
   "example": "",
   "never": [
    "it depends"
   ]
  },
  {
   "card": 6,
   "signal": "type=TWOPART & evaluative question",
   "variable": "position",
   "band": 8,
   "direction": "T3 mixed, with a condition",
   "pattern": "this {change} serves {A} at the expense of {B} unless {condition}",
   "words": [
    "serves",
    "at the expense of",
    "unless"
   ],
   "grammar": "as above",
   "example": "",
   "never": [
    "a double-edged sword"
   ]
  },
  {
   "card": 7,
   "signal": "absolute.word in {entirely, completely, fully, outright}",
   "variable": "nuance (on that side)",
   "band": 6,
   "direction": "*",
   "pattern": "real {noun} needs {noun}, and {what goes wrong}",
   "words": [
    "real",
    "needs",
    "and",
    "from an early age"
   ],
   "grammar": "present simple; two clauses joined by \"and\"",
   "example": "real choice needs good information, and adverts shape what children like from an early age",
   "never": [
    "always",
    "never",
    "nobody is free",
    "but"
   ]
  },
  {
   "card": 7,
   "signal": "absolute.word in {entirely, completely, fully, outright}",
   "variable": "nuance (on that side)",
   "band": 7,
   "direction": "*",
   "pattern": "real {noun} depends on {noun}, while {what goes wrong}",
   "words": [
    "depends on",
    "while",
    "only when",
    "as long as",
    "unless"
   ],
   "grammar": "present simple; \"while\" for contrast",
   "example": "real choice depends on good information, while advertising shapes taste from early childhood",
   "never": [
    "definitely",
    "obviously",
    "yet"
   ]
  },
  {
   "card": 7,
   "signal": "absolute.word in {entirely, completely, fully, outright}",
   "variable": "nuance (on that side)",
   "band": 8,
   "direction": "*",
   "pattern": "a {noun} is {adjective} only where {clause}, and {passive clause}",
   "words": [
    "only where",
    "only when",
    "provided that",
    "are shaped by"
   ],
   "grammar": "\"only where\" + clause; one passive",
   "example": "a choice is free only where the chooser is informed, and tastes are shaped by advertising from early childhood",
   "never": [
    "presupposes",
    "conditioned by marketing",
    "in no way"
   ]
  },
  {
   "card": 8,
   "signal": "total measure (ban, abolish, replace) or absolute.word in {all, every, everyone, wherever}",
   "variable": "nuance (on that side)",
   "band": 6,
   "direction": "*",
   "pattern": "a full {noun} {verb} {people} who have no {noun} | too much {noun} leads to {harm}",
   "words": [
    "a full",
    "too much",
    "who have no",
    "leads to"
   ],
   "grammar": "present simple",
   "example": "a full ban hurts workers who have no good bus or train",
   "never": [
    "all workers",
    "everyone suffers",
    "a ban is bad"
   ]
  },
  {
   "card": 8,
   "signal": "total measure (ban, abolish, replace) or absolute.word in {all, every, everyone, wherever}",
   "variable": "nuance (on that side)",
   "band": 7,
   "direction": "*",
   "pattern": "a full {noun} creates problems for {people} with no {noun} | unlimited {noun} builds up into {harm}",
   "words": [
    "a full",
    "a total",
    "unlimited",
    "with no",
    "creates problems for"
   ],
   "grammar": "present simple; \"with no\" + noun phrase",
   "example": "a full ban creates problems for workers with no good bus or train service",
   "never": [
    "cannot work at all",
    "completely useless"
   ]
  },
  {
   "card": 8,
   "signal": "total measure (ban, abolish, replace) or absolute.word in {all, every, everyone, wherever}",
   "variable": "nuance (on that side)",
   "band": 8,
   "direction": "*",
   "pattern": "an outright {noun} would {verb} {people} for whom no {noun} is available | unrestricted {noun} tends to produce {harm}",
   "words": [
    "an outright",
    "unrestricted",
    "would",
    "tends to",
    "strand",
    "for whom"
   ],
   "grammar": "would + base verb; \"for whom\" relative clause",
   "example": "an outright ban would strand commuters for whom no bus or train is available",
   "never": [
    "abandons",
    "compounding gridlock",
    "inevitably"
   ]
  },
  {
   "card": 9,
   "signal": "actors.doer = governments",
   "variable": "position (subject)",
   "band": 6,
   "direction": "*",
   "pattern": "{actor} + should / must + base verb",
   "words": [
    "governments",
    "the government",
    "cities"
   ],
   "grammar": "plural subject + modal + base verb",
   "example": "cities should improve their buses and trains and slowly remove the dirtiest cars",
   "never": [
    "the country",
    "leaders",
    "politicians",
    "they"
   ]
  },
  {
   "card": 9,
   "signal": "actors.doer = governments",
   "variable": "position (subject)",
   "band": 7,
   "direction": "*",
   "pattern": "{actor} + should / must + base verb",
   "words": [
    "governments",
    "the state",
    "councils"
   ],
   "grammar": "as above",
   "example": "councils should invest in public transport while phasing out the dirtiest vehicles",
   "never": [
    "the country",
    "the authority"
   ]
  },
  {
   "card": 9,
   "signal": "actors.doer = governments",
   "variable": "position (subject)",
   "band": 8,
   "direction": "*",
   "pattern": "{actor} + should / must + base verb",
   "words": [
    "governments",
    "policymakers",
    "city authorities",
    "cities"
   ],
   "grammar": "as above",
   "example": "city authorities should phase out the most polluting vehicles while expanding public transport, rather than ban cars outright",
   "never": [
    "municipalities",
    "mayors"
   ]
  },
  {
   "card": 10,
   "signal": "plural.causes = true",
   "variable": "nuanceA",
   "band": 6,
   "direction": "*",
   "pattern": "a second cause is that {clause}",
   "words": [
    "a second cause is that"
   ],
   "grammar": "\"that\" + full clause; present simple",
   "example": "a second cause is that students pick a course years before they know which jobs will exist",
   "never": [
    "Secondly,",
    "Another reason,",
    "many causes"
   ]
  },
  {
   "card": 10,
   "signal": "plural.causes = true",
   "variable": "nuanceA",
   "band": 7,
   "direction": "*",
   "pattern": "a second cause is that {clause}",
   "words": [
    "a second cause is that"
   ],
   "grammar": "as above",
   "example": "a second cause is that families choose a course years before they can see which jobs will exist",
   "never": [
    "Moreover,",
    "In addition,"
   ]
  },
  {
   "card": 10,
   "signal": "plural.causes = true",
   "variable": "nuanceA",
   "band": 8,
   "direction": "*",
   "pattern": "{subject} must {verb} when they cannot yet {verb} (after the frame's \"A second factor makes matters worse:\")",
   "words": [
    "must",
    "when",
    "cannot yet"
   ],
   "grammar": "plain clause; the frame names the second factor",
   "example": "families must choose a course when they cannot yet see which jobs will exist",
   "never": [
    "Furthermore,",
    "a plethora of factors"
   ]
  },
  {
   "card": 10,
   "signal": "plural.measures = true",
   "variable": "extra sentence after nuanceB",
   "band": 6,
   "direction": "*",
   "pattern": "This is why a second measure is needed: {clause}.",
   "words": [
    "This is why",
    "a second measure"
   ],
   "grammar": "colon + clause",
   "example": "This is why a second measure is needed: work experience lets students see real jobs early.",
   "never": [
    "Secondly,",
    "a measure that answers no cause"
   ]
  },
  {
   "card": 10,
   "signal": "plural.measures = true",
   "variable": "extra sentence after nuanceB",
   "band": 7,
   "direction": "*",
   "pattern": "This is why the second measure matters: {clause}.",
   "words": [
    "This is why",
    "the second measure"
   ],
   "grammar": "as above",
   "example": "This is why the second measure matters: placements show students real jobs early.",
   "never": [
    "Moreover,"
   ]
  },
  {
   "card": 10,
   "signal": "plural.measures = true",
   "variable": "extra sentence after nuanceB",
   "band": 8,
   "direction": "*",
   "pattern": "Hence the second measure: {clause}.",
   "words": [
    "Hence",
    "the second measure"
   ],
   "grammar": "\"Hence\" + noun phrase + colon",
   "example": "Hence the second measure: a placement lets students test a career before it is too late to change.",
   "never": [
    "Furthermore,"
   ]
  },
  {
   "card": 11,
   "signal": "mechanism.direction = less",
   "variable": "mechanism",
   "band": 6,
   "direction": "*",
   "pattern": "{verb-ing} {thing} that {people} {verb} | making {X} cost more so people buy less of it",
   "words": [
    "cutting",
    "making ... cost more",
    "so",
    "less"
   ],
   "grammar": "-ing phrase; \"so\" + clause",
   "example": "cutting the fumes that people breathe in busy streets",
   "never": [
    "by cutting",
    "a cut in fumes",
    "make pollution less"
   ]
  },
  {
   "card": 11,
   "signal": "mechanism.direction = less",
   "variable": "mechanism",
   "band": 7,
   "direction": "*",
   "pattern": "{verb-ing} {thing} {relative clause} | making {X} cost more until people clearly buy less of them",
   "words": [
    "cutting",
    "reducing",
    "until",
    "clearly"
   ],
   "grammar": "-ing + relative clause; \"until\" + clause",
   "example": "making unhealthy products cost more until people clearly buy less of them",
   "never": [
    "curtailing",
    "reduce (base form)",
    "because it reduces"
   ]
  },
  {
   "card": 11,
   "signal": "mechanism.direction = less",
   "variable": "mechanism",
   "band": 8,
   "direction": "*",
   "pattern": "{verb-ing} {exact noun} from {place} | raising the price of {X} until {buyers} buy noticeably fewer of them",
   "words": [
    "removing",
    "reducing",
    "raising the price of",
    "until",
    "noticeably"
   ],
   "grammar": "-ing; \"fewer\" with countable nouns",
   "example": "raising the price of unhealthy products until shoppers buy noticeably fewer of them",
   "never": [
    "the marginal cost",
    "measurably shifts",
    "sharply reducing"
   ]
  },
  {
   "card": 12,
   "signal": "mechanism.direction = moved",
   "variable": "mechanism",
   "band": 6,
   "direction": "*",
   "pattern": "{verb-ing} {who} while {who else} {verb} | paying for {A} instead of {B}",
   "words": [
    "bringing",
    "pulling",
    "paying for",
    "while",
    "instead of"
   ],
   "grammar": "-ing phrase",
   "example": "bringing walkers onto buses while drivers, who care about time, keep driving",
   "never": [
    "every student",
    "attract (base form)"
   ]
  },
  {
   "card": 12,
   "signal": "mechanism.direction = moved",
   "variable": "mechanism",
   "band": 7,
   "direction": "*",
   "pattern": "attracting {A} while leaving {B}, who ..., unmoved | spending the budget on {A} rather than on {B}",
   "words": [
    "attracting",
    "leaving ... unmoved",
    "spending ... on",
    "directing ... towards",
    "rather than on"
   ],
   "grammar": "non-defining \"who\" clause between commas; parallel \"on ... rather than on ...\"",
   "example": "attracting people who already walk or cycle while leaving drivers, who care more about time than money, unmoved",
   "never": [
    "every ambitious school leaver",
    "really exist"
   ]
  },
  {
   "card": 12,
   "signal": "mechanism.direction = moved",
   "variable": "mechanism",
   "band": 8,
   "direction": "*",
   "pattern": "drawing / steering / channelling {A} to {B}",
   "words": [
    "attracting",
    "drawing",
    "steering",
    "channelling",
    "rather than for"
   ],
   "grammar": "as above",
   "example": "channelling students into courses chosen for prestige rather than for the vacancies that exist",
   "never": [
    "funnelling the entirety of",
    "on the basis of prestige rather than of"
   ]
  },
  {
   "card": 13,
   "signal": "example.status != checked fact",
   "variable": "example",
   "band": 6,
   "direction": "*",
   "pattern": "a {place} where {present simple} | {place}, where {subject} often {verb}",
   "words": [
    "a city where",
    "a parent who",
    "often",
    "once"
   ],
   "grammar": "present simple in the \"where\" clause",
   "example": "station car parks, where thieves often stay away once cameras go up",
   "never": [
    "in many cities",
    "research shows",
    "a percentage",
    "crime fell"
   ]
  },
  {
   "card": 13,
   "signal": "example.status != checked fact",
   "variable": "example",
   "band": 7,
   "direction": "*",
   "pattern": "a {place} whose {noun} {present simple} while ... | {place}, where {noun} tends to {verb} once ...",
   "words": [
    "a city whose",
    "tends to",
    "once",
    "hardly"
   ],
   "grammar": "\"whose\"; \"tends to\" + base verb",
   "example": "a city whose free buses fill with former pedestrians while its car traffic hardly changes",
   "never": [
    "rose sharply",
    "studies have proved",
    "around the world"
   ]
  },
  {
   "card": 13,
   "signal": "example.status != checked fact",
   "variable": "example",
   "band": 8,
   "direction": "*",
   "pattern": "the {named kind}, which {present simple} | the same hypothetical with an exact verb",
   "words": [
    "the ..., which",
    "tends to",
    "barely",
    "once"
   ],
   "grammar": "singular generic \"the\"; non-defining \"which\"",
   "example": "the low-emission zone, which bars the most polluting engines from central districts",
   "never": [
    "has been conclusively demonstrated",
    "an unchecked figure"
   ]
  },
  {
   "card": 14,
   "signal": "tension = who pays (individual-collective)",
   "variable": "nuance",
   "band": 6,
   "direction": "*",
   "pattern": "these {noun} take a bigger part of {group's} {noun}",
   "words": [
    "these",
    "a bigger part of",
    "poor families"
   ],
   "grammar": "present simple",
   "example": "these taxes take a bigger part of poor families' money",
   "never": [
    "all poor people",
    "the poors",
    "unfair"
   ]
  },
  {
   "card": 14,
   "signal": "tension = who pays (individual-collective)",
   "variable": "nuance",
   "band": 7,
   "direction": "*",
   "pattern": "these {noun} take a much larger share of {noun} from {group}",
   "words": [
    "a much larger share of",
    "the poorest families"
   ],
   "grammar": "present simple",
   "example": "these taxes take a much larger share of income from the poorest families",
   "never": [
    "a lot more",
    "regressive"
   ]
  },
  {
   "card": 14,
   "signal": "tension = who pays (individual-collective)",
   "variable": "nuance",
   "band": 8,
   "direction": "*",
   "pattern": "such a {noun} tends to take a larger share of {noun} from {group}",
   "words": [
    "such a",
    "tends to",
    "the poorest households"
   ],
   "grammar": "\"tends to\" + base verb",
   "example": "such a tax tends to take a larger share of income from the poorest households",
   "never": [
    "extracting a disproportionate share",
    "invariably"
   ]
  },
  {
   "card": 15,
   "signal": "type=ADVANTAGE (how far the harm can be managed)",
   "variable": "nuanceB",
   "band": 6,
   "direction": "*",
   "pattern": "strict rules on {noun clause} and {noun clause} reduce the danger",
   "words": [
    "strict rules on",
    "how long",
    "who may",
    "reduce"
   ],
   "grammar": "long plural subject + plural verb",
   "example": "strict rules on how long video is kept and who may see it reduce the danger",
   "never": [
    "solve the problem completely",
    "there is no danger"
   ]
  },
  {
   "card": 15,
   "signal": "type=ADVANTAGE (how far the harm can be managed)",
   "variable": "nuanceB",
   "band": 7,
   "direction": "*",
   "pattern": "strict limits on {noun clause} and {noun clause} remove much of the danger",
   "words": [
    "strict limits on",
    "remove much of"
   ],
   "grammar": "as above",
   "example": "strict limits on how long footage is kept and who may see it remove much of the danger",
   "never": [
    "remove all the danger"
   ]
  },
  {
   "card": 15,
   "signal": "type=ADVANTAGE (how far the harm can be managed)",
   "variable": "nuanceB",
   "band": 8,
   "direction": "*",
   "pattern": "strict limits on {noun clause} and {noun clause} remove much of the danger",
   "words": [
    "strict limits on",
    "retained",
    "view",
    "remove much of"
   ],
   "grammar": "as above",
   "example": "strict limits on how long footage is retained and who may view it remove much of the danger",
   "never": [
    "eliminate",
    "fully mitigate"
   ]
  },
  {
   "card": 15,
   "signal": "nuance pattern = offset",
   "variable": "nuance",
   "band": 6,
   "direction": "*",
   "pattern": "{A} and {B} partly make up for this",
   "words": [
    "partly",
    "make up for"
   ],
   "grammar": "plural subject + base verb",
   "example": "money sent home and skills brought back partly make up for this",
   "never": [
    "totally"
   ]
  },
  {
   "card": 15,
   "signal": "nuance pattern = offset",
   "variable": "nuance",
   "band": 7,
   "direction": "*",
   "pattern": "{A} and {B} partly make up for the loss",
   "words": [
    "partly",
    "make up for"
   ],
   "grammar": "as above",
   "example": "the money migrants send home and the skills some eventually bring back partly make up for the loss",
   "never": [
    "totally compensate"
   ]
  },
  {
   "card": 15,
   "signal": "nuance pattern = offset",
   "variable": "nuance",
   "band": 8,
   "direction": "*",
   "pattern": "{A} and {B} partly offset the loss",
   "words": [
    "partly",
    "offset"
   ],
   "grammar": "as above",
   "example": "the money migrants send home and the skills some eventually bring back partly offset the loss",
   "never": [
    "negate",
    "fully mitigate"
   ]
  },
  {
   "card": 16,
   "signal": "position is written",
   "variable": "rationale",
   "band": 6,
   "direction": "*",
   "pattern": "good {noun} must {A} and {B} | {X} is only real when {clause}",
   "words": [
    "good ... must",
    "only ... when",
    "not just"
   ],
   "grammar": "present simple; a general subject",
   "example": "good city rules must protect the air and let people travel",
   "never": [
    "because",
    "a new example",
    "a statistic"
   ]
  },
  {
   "card": 16,
   "signal": "position is written",
   "variable": "rationale",
   "band": 7,
   "direction": "*",
   "pattern": "{X} only means something when {clause} | {A} can be controlled, while {B}",
   "words": [
    "has to",
    "only ... when",
    "while",
    "not just when"
   ],
   "grammar": "present simple; \"while\" for contrast",
   "example": "choice only means something when a cheap and healthy option is actually available nearby",
   "never": [
    "since",
    "in my opinion"
   ]
  },
  {
   "card": 16,
   "signal": "position is written",
   "variable": "rationale",
   "band": 8,
   "direction": "*",
   "pattern": "{X} is {adjective} only where {clause} | neither {A} nor {B} {verb} both",
   "words": [
    "only where",
    "not merely when",
    "neither ... nor",
    "still worth having when"
   ],
   "grammar": "present simple",
   "example": "a city owes its residents both clean air and the means to move, and neither an outright ban nor unrestricted driving provides both",
   "never": [
    "which the market has not supplied",
    "the only way"
   ]
  },
  {
   "card": 17,
   "signal": "extra sentence follows an action",
   "variable": "extra sentence (opener)",
   "band": 6,
   "direction": "*",
   "pattern": "Doing so {verb} ...",
   "words": [
    "Doing so",
    "In this way,"
   ],
   "grammar": "reference phrase first; no linker",
   "example": "Doing so turns a fast-food meal from a daily habit into a treat.",
   "never": [
    "Moreover,",
    "Also,",
    "It (after two nouns)"
   ]
  },
  {
   "card": 17,
   "signal": "extra sentence follows an action",
   "variable": "extra sentence (opener)",
   "band": 7,
   "direction": "*",
   "pattern": "Doing so {verb} ...",
   "words": [
    "Doing so",
    "In this way,"
   ],
   "grammar": "as above",
   "example": "Doing so turns a fast-food meal from a daily habit into a treat.",
   "never": [
    "Moreover,",
    "In addition,"
   ]
  },
  {
   "card": 17,
   "signal": "extra sentence follows an action",
   "variable": "extra sentence (opener)",
   "band": 8,
   "direction": "*",
   "pattern": "Doing so is likely to {verb} ...",
   "words": [
    "Doing so",
    "is likely to"
   ],
   "grammar": "reference + hedge",
   "example": "Doing so is likely to mean fewer breathing problems for residents.",
   "never": [
    "Furthermore,"
   ]
  },
  {
   "card": 17,
   "signal": "extra sentence follows a ban",
   "variable": "extra sentence (opener)",
   "band": 6,
   "direction": "*",
   "pattern": "Such a ban could {verb} ...",
   "words": [
    "Such a ban",
    "could"
   ],
   "grammar": "\"such\" + a + noun",
   "example": "Such a ban could leave a nurse on a night shift with no way to get to the hospital.",
   "never": [
    "Such ban",
    "This ban policy"
   ]
  },
  {
   "card": 17,
   "signal": "extra sentence follows a ban",
   "variable": "extra sentence (opener)",
   "band": 7,
   "direction": "*",
   "pattern": "Such a ban could {verb} ...",
   "words": [
    "Such a ban",
    "could"
   ],
   "grammar": "as above",
   "example": "Such a ban could leave a nurse on a night shift with no way to reach the hospital.",
   "never": [
    "Such ban"
   ]
  },
  {
   "card": 17,
   "signal": "extra sentence follows a ban",
   "variable": "extra sentence (opener)",
   "band": 8,
   "direction": "*",
   "pattern": "Such a ban might {verb} ...",
   "words": [
    "Such a ban",
    "might"
   ],
   "grammar": "as above",
   "example": "Such a ban might leave a nurse on a night shift with no means of reaching the hospital.",
   "never": [
    "Such ban"
   ]
  }
 ]
};
