const motions = [
  ["rise-fade","Rise Fade","ready","INTRODUCE · ATTENTION","A new actor or claim needs a clean entrance.","The audience must compare two states simultaneously.","rise"],
  ["line-mask-reveal","Line Mask Reveal","ready","REVEAL · RESOLUTION","A sentence or hierarchy should unfold line by line.","Speed matters more than the order of reading.","mask"],
  ["stagger-sequence","Stagger Sequence","ready","SEQUENCE · HIERARCHY","Items have a deliberate order or dependency.","The items are truly equal and simultaneous.","stagger"],
  ["clash-impact","Clash Impact","ready","CONTRAST · CONFLICT","Two forces or claims must visibly collide.","The difference is subtle or requires calm inspection.","clash"],
  ["before-after-wipe","Before / After Wipe","ready","COMPARISON · TRANSFORMATION","The same subject changes from one state to another.","The two states use unrelated frames or scales.","wipe"],
  ["metric-count-up","Metric Count Up","ready","GROWTH · EVIDENCE","A number is the payoff and direction matters.","The exact value must be read instantly.","count"],
  ["svg-draw","SVG Draw","ready","SEQUENCE · JOURNEY","A route, mechanism, or shape should be constructed.","The path is decoration rather than explanation.","draw"],
  ["path-travel","Path Travel","ready","JOURNEY · CONTINUITY","One actor moves through a known process.","The steps have no spatial relationship.","travel"],
  ["hero-morph","Hero Morph","ready","CONTINUITY · TRANSFORMATION","One core object changes identity across scenes.","The source and destination share no visual anchor.","morph"],
  ["circular-reveal","Circular Reveal","ready","REVEAL · CHAPTER SHIFT","A chapter needs a focused theatrical opening.","A simple cut would communicate the same thing.","circle"],
  ["flip-mosaic","Flip Mosaic","ready","RESTRUCTURE · COMPARISON","Many cards reorganize into a new system.","The audience needs to track one specific item.","flip"],
  ["spotlight-focus","Spotlight Focus","ready","FOCUS · EVIDENCE","One detail inside a dense field deserves inspection.","Everything on screen is equally important.","spot"],
  ["iceberg-depth-scroll","Iceberg Depth Scroll","ready","HIDDEN DEPTH · SCALE","Visible symptoms sit above deeper causes.","The layers do not have a real depth relationship.","depth"],
  ["scale-zoom","Scale Zoom","ready","SCALE · CONTEXT","The audience must move between detail and system.","Scale does not change the interpretation.","zoom"],
  ["data-drilldown","Data Drilldown","recipe","DRILL DOWN · EVIDENCE","A headline metric must open into its drivers.","The source data cannot support the detail.","bars"],
  ["causal-chain","Causal Chain","ready","CAUSE · SEQUENCE","A sequence of causes must light up in order.","The relationship is correlation, not causation.","chain"],
  ["branch-diverge","Branch Diverge","recipe","DIVERGENCE · CHOICE","One decision creates meaningful alternative paths.","The options are cosmetic variations.","branch"],
  ["funnel-converge","Funnel Converge","recipe","CONVERGENCE · SELECTION","Many inputs narrow into a defensible choice.","Important rejected alternatives need equal attention.","funnel"],
  ["particle-converge","Particle Converge","ready","EMERGENCE · SCALE","Many small units become one recognizable whole.","The units do not actually contribute to the whole.","particles"],
  ["constellation-connect","Constellation Connect","ready","NETWORK · RELATIONSHIP","Separate actors form a meaningful network.","Connections are unknown or speculative.","network"],
  ["flow-field","Flow Field","recipe","FLOW · SYSTEM","Continuous movement through a system is the point.","The system is better explained as discrete steps.","flow"],
  ["shader-wipe","Shader Wipe","recipe","CHAPTER SHIFT · ATMOSPHERE","A major act change deserves a tonal transition.","The wipe would distract from factual continuity.","shader"],
  ["glitch-warning","Glitch Warning","ready","WARNING · BREAKDOWN","A failure or contradiction must interrupt the rhythm.","The problem is routine rather than exceptional.","glitch"],
  ["scramble-typewriter","Scramble Typewriter","recipe","REVEAL · PROCESS","A name, prompt, or diagnosis is being generated.","Accessibility or instant readability is essential.","type"],
  ["live-proof-control","Live Proof Control","recipe","LIVE PROOF · TRUST","The audience should see a real controllable artifact.","The demo is staged, unreliable, or cannot recover.","control"],
  ["morph-svg","Morph SVG","recipe","TRANSFORMATION · REFRAME","One concept becomes another through shared geometry.","The shapes have no semantic relationship.","svg"],
  ["scroll-pinned-story","Scroll Pinned Story","recipe","SEQUENCE · DRILL DOWN","A long argument needs one persistent visual anchor.","The story can be understood in a single frame.","scroll"],
  ["lottie-micro-scene","Lottie Micro Scene","external","CHARACTER · FEEDBACK","A small scene gives human feedback or state.","It becomes decorative character theatre.","character"],
  ["rive-state-character","Rive State Character","external","CHARACTER · LIVE PROOF","A character must respond to real state changes.","The states are predetermined and non-interactive.","character"],
  ["three-camera-dive","Three Camera Dive","external","SCALE · SPATIAL HIERARCHY","Depth and spatial nesting carry the explanation.","A flat diagram would be clearer and faster.","camera"],
  ["theatre-timeline","Theatre Timeline","external","CHOREOGRAPHY · CHAPTER SHIFT","Multiple cues need synchronized stage timing.","The sequence has only one simple transition.","timeline"],
  ["audio-reactive","Audio Reactive","recipe","AUDIO SYNC · EMERGENCE","Sound is the real structural signal.","Audio is optional, absent, or purely ambient.","audio"]
];

const grid = document.querySelector("#motion-grid");
const inspector = {
  number: document.querySelector(".inspector-number"),
  state: document.querySelector(".inspector-state"),
  demo: document.querySelector("#inspector-demo"),
  title: document.querySelector("#inspector-title"),
  role: document.querySelector("#inspector-role"),
  best: document.querySelector("#inspector-best"),
  avoid: document.querySelector("#inspector-avoid")
};

function miniMarkup(type) {
  const counts = {stagger:3,clash:2,flip:3,bars:3,chain:3,branch:2};
  return `<div class="mini fx-${type}">${"<i></i>".repeat(counts[type] || 1)}</div>`;
}

function render(filter="all") {
  grid.innerHTML = "";
  motions.forEach((m,index) => {
    if (filter !== "all" && m[2] !== filter) return;
    const card = document.createElement("article");
    card.className = `motion-card${index === 0 ? " selected" : ""}`;
    card.tabIndex = 0;
    card.dataset.index = index;
    card.innerHTML = `<div class="card-head"><span>${String(index+1).padStart(2,"0")}</span><span class="card-state" data-state="${m[2]}">${m[2].toUpperCase()}</span></div>${miniMarkup(m[6])}<p class="card-name">${m[1]}</p>`;
    card.addEventListener("click",()=>select(index,card));
    card.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();select(index,card)}});
    grid.appendChild(card);
  });
}

function select(index,card) {
  const m = motions[index];
  document.querySelectorAll(".motion-card").forEach(el=>el.classList.remove("selected"));
  card?.classList.add("selected");
  inspector.number.textContent = String(index+1).padStart(2,"0");
  inspector.state.textContent = m[2].toUpperCase();
  inspector.state.className = `inspector-state state-${m[2]}`;
  inspector.demo.className = `inspector-demo mini fx-${m[6]}`;
  inspector.demo.innerHTML = "<i></i>".repeat(({stagger:3,clash:2,flip:3,bars:3,chain:3,branch:2})[m[6]] || 1);
  inspector.title.textContent = m[1];
  inspector.role.textContent = m[3];
  inspector.best.textContent = m[4];
  inspector.avoid.textContent = m[5];
}

document.querySelectorAll(".filter").forEach(button=>{
  button.addEventListener("click",()=>{
    document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));
    button.classList.add("active");
    render(button.dataset.filter);
  });
});
document.querySelector(".theme-switch").addEventListener("click",()=>{
  const light = document.body.classList.toggle("light");
  document.querySelectorAll("img[data-dark]").forEach(img=>{
    img.src = light ? img.dataset.light : img.dataset.dark;
  });
});
render();
select(0,document.querySelector(".motion-card"));
