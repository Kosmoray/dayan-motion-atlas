<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/dayan-mark-on-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="assets/dayan-mark.svg">
    <img src="assets/dayan-mark.svg" width="112" alt="Dayan">
  </picture>
</p>

<h1 align="center">DAYAN MOTION ATLAS</h1>

<p align="center"><strong>32 motion patterns. One rule: meaning first.</strong></p>

<p align="center">
  A visual decision system for AI-built presentations.<br>
  Pick what the audience must understand—then pick the motion.
</p>

<p align="center">
  <a href="https://kosmoray.github.io/dayan-motion-atlas/"><strong>OPEN THE LIVE ATLAS</strong></a>
  ·
  <a href="contracts.json">READ THE CONTRACTS</a>
</p>

<p align="center">
  <a href="https://kosmoray.github.io/dayan-motion-atlas/">
    <img src="previews/motion-atlas-hero.gif" alt="Dayan Motion Atlas live preview">
  </a>
</p>

## Why this exists

Most AI presentation tools decide layout first and sprinkle animation on top. Motion Atlas reverses that order. It starts with the audience’s cognitive job—reveal, compare, connect, scale, focus, prove—then routes the scene to a motion contract with an explicit use case and an explicit “avoid when” condition.

This is not a bag of transitions. It is a directing layer for turning static AI output into a staged argument.

## Open it

No build step and no dependency install:

```bash
git clone https://github.com/Kosmoray/dayan-motion-atlas.git
cd dayan-motion-atlas
open index.html
```

Or use the [live GitHub Pages atlas](https://kosmoray.github.io/dayan-motion-atlas/).

## What is inside

| Status | Count | Meaning |
| --- | ---: | --- |
| **Ready** | 18 | A browser demo and complete semantic contract are included |
| **Recipe** | 10 | A visual sketch and production implementation route are included |
| **External** | 4 | A visual sketch is included; the production effect needs Lottie, Rive, Three.js, or Theatre.js |

Every contract records:

- the meaning the motion carries;
- when to use it;
- when it becomes noise;
- its trigger, fallback, reduced-motion behavior, dependencies, and primary sources.

The machine-readable source is [`contracts.json`](contracts.json).

## Three ways to see the idea

| Motion atlas | Prompt → stage | Before / after |
| --- | --- | --- |
| [Browse all 32](https://kosmoray.github.io/dayan-motion-atlas/) | [Watch the nine-second transformation](https://kosmoray.github.io/dayan-motion-atlas/concept-b-prompt-stage.html) | [Drag the comparison](https://kosmoray.github.io/dayan-motion-atlas/concept-c-before-after.html) |

## The decision rule

```text
What must change in the audience's mind?
        ↓
Name the semantic role
        ↓
Choose the smallest motion that explains it
        ↓
Verify comprehension; delete spectacle
```

## Selected contracts

| Intent | Pattern | Use it when |
| --- | --- | --- |
| Reveal | Line Mask Reveal | A sentence or hierarchy should unfold line by line |
| Compare | Before / After Wipe | The same subject changes from one state to another |
| Explain cause | Causal Chain | A sequence of causes must light up in order |
| Show hidden depth | Iceberg Depth Scroll | Visible symptoms sit above deeper causes |
| Prove in public | Live Proof Control | The audience should see a real controllable artifact |
| Change scale | Three Camera Dive | Spatial nesting carries the explanation |

## Scope

Motion Atlas is a semantic reference and browser gallery. It does not claim to be a presentation editor, a rendering engine, or a drop-in animation package. “Ready” means the repository contains a working browser demonstration and a complete decision contract—not that every pattern is production-ready for every framework.

## Contributing

Open an issue with:

1. the audience change you need to explain;
2. why an existing contract does not cover it;
3. the smallest motion that would make the relationship clearer;
4. its fallback and reduced-motion state.

Decorative effects without a semantic reason will not be added.

## License

[MIT](LICENSE). Source links in `contracts.json` point to their respective owners and documentation.

---

Built by Dayan for people who want AI decks to feel **directed—not decorated**.
