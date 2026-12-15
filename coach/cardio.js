// Macchine cardio: voce di catalogo a parte (non viene dall'app), quindi vive in un file suo
// e sopravvive alla rigenerazione di catalogue.js. `cardio:1` → minuti + note, niente serie/kg.
window.AETHEL_CATALOGUE = (window.AETHEL_CATALOGUE||[]).concat([
  {id:'cardio_treadmill', it:'Tapis roulant', en:'Treadmill',       emoji:'🏃', cat:'cardio', m:[], img:1, cardio:1},
  {id:'cardio_stairs',    it:'Scala (StairMaster)', en:'Stair Climber', emoji:'🪜', cat:'cardio', m:[], img:1, cardio:1},
  {id:'cardio_bike',      it:'Cyclette',      en:'Exercise Bike',   emoji:'🚴', cat:'cardio', m:[], img:1, cardio:1},
  {id:'cardio_rower',     it:'Vogatore',      en:'Rowing Machine',  emoji:'🚣', cat:'cardio', m:[], img:1, cardio:1},
  {id:'cardio_elliptical',it:'Ellittica',     en:'Elliptical',      emoji:'🏃', cat:'cardio', m:[], img:1, cardio:1},
  {id:'cardio_airbike',   it:'Air bike',      en:'Air Bike',        emoji:'🚴', cat:'cardio', m:[], img:1, cardio:1},
]);
