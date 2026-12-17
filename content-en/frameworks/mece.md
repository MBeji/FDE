---
id: "mece"
titre: "MECE: splitting with no gaps and no overlaps"
resume: "The consulting firms' splitting principle: mutually exclusive and collectively exhaustive parts, to analyse a problem without double counting or blind spots."
origine: "Strategy consulting practice"
---

## In short

MECE stands for “mutually exclusive, collectively exhaustive”: each item falls into one branch and one only (no overlap), and the branches together cover the whole topic (no gap). A non-MECE split produces double counting, duplicated analyses and blind spots that the client will find before you do.

For an FDE, MECE serves three times: to structure the problem, to break down an indicator to know where to act, and to order an executive message.

## When to use it

- To build the question tree of [hypothesis-driven problem solving](/frameworks/probleme-hypotheses).
- To break down an indicator (lead time, cost, volume) before looking for where value is created.
- To structure a decision deck following the [pyramid principle](/frameworks/pyramide-scqa).

An imperfect split is enough when the overlap does not change the decision: a brainstorm, a list of risks, an interview guide. Demand MECE rigour on the first two levels of a tree, not beyond.

## How to apply it

### 1. Choose the splitting logic

| Logic | Principle | Example | Watch point |
| --- | --- | --- | --- |
| **Formula** | The components of a calculation | Cost = volume × unit cost | The most robust: exhaustive by construction |
| **Process** | The successive steps of a flow | Receipt, qualification, diagnosis, resolution, closure | Define the start and end of the flow |
| **Segments** | A partition of a population | By reason, by customer segment, by channel | A single segmentation criterion per level |
| **Opposites** | A dichotomy | Internal or external, imposed or chosen | Simple, but explains little on its own |

Prefer the formula whenever one exists, then the process. Never mix two logics at the same level.

### 2. Split on two levels, no more to begin with

Three to five branches per level. Beyond that, group; below that, the split teaches you nothing.

### 3. Run the MECE test

1. **Exclusivity**: take ten real items (ten tickets, ten euros of cost) and check that each falls into a single branch.
2. **Exhaustiveness**: do the branches add up to 100% of the total? If an “Other” branch exceeds 10%, the split needs reworking.
3. **Usefulness**: does each branch correspond to a distinct lever for action? A split that is correct but does not separate the levers is useless.

### 4. Quantify each branch

This is what turns a structure into a diagnosis.

## Example

At Voxalis, the first split proposed in a workshop to explain the 31 h MTTR (mean time to resolution) was: “tools, process, skills, organisation”. It fails the test: an advisor waiting for an answer from tier 2 falls under both process and organisation, and no branch can be measured.

The team chose a formula split: each hour in a ticket's life, rebuilt from the timestamps of 12 months of tickets, is assigned to a single state.

| Branch (ticket state) | Share of MTTR | Hours |
| --- | --- | --- |
| Waiting between tier 1 and tier 2 | 41% | 12.7 h |
| Information gathering and manual diagnosis across 6 tools | 23% | 7.1 h |
| Waiting for the customer | 18% | 5.6 h |
| Actual handling | 18% | 5.6 h |
| **Total** | **100%** | **31 h** |

Exclusive by construction (a ticket is in a single state at any given moment), exhaustive (the sum is 31 h), useful (each branch calls for a different lever). The reading is immediate: 64% of the time is lost in internal waiting and information gathering, where a chatbot would have changed nothing.

## Pitfalls to avoid

- **Mixing logics at the same level.** “Frequent reasons, West region, tool problems”: three criteria, guaranteed overlaps. Countermeasure: one criterion per level.
- **The bloated “Other” branch.** It often hides what matters. Countermeasure: above 10%, split again.
- **Cosmetic MECE.** Branches that cannot be measured. Countermeasure: define the data that quantifies each branch.
- **Perfectionism.** Spending a day making the fourth level of a tree MECE. Countermeasure: rigour on the first two levels, pragmatism after that.

## Going further

- Template: [hypothesis tree](/templates/arbre-hypotheses)
- Frameworks: [hypothesis-driven problem solving](/frameworks/probleme-hypotheses), [pyramid principle and SCQA](/frameworks/pyramide-scqa), [80/20 analysis](/frameworks/analyse-80-20) to rank the branches, [value tree](/frameworks/arbre-de-valeur) for a financial split
- Reference: Barbara Minto, “The Pyramid Principle” — MECE grouping of ideas.
