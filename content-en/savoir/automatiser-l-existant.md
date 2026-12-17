---
id: "automatiser-l-existant"
titre: "Automating the as-is"
resume: "Bolting agents onto a process designed for humans. Tasks get faster, the queues and handoffs stay, and the end-to-end result barely moves."
secteur: ""
---

## Symptoms

- The target process has the same steps, the same handoffs and the same queues as the as-is, with “agent” written in every box.
- One agent per role or per department: “tier-1 agent”, “tier-2 agent”, “back-office agent”.
- Agents fill in forms designed for humans and wait for approvals whose purpose nobody remembers.
- Handling time falls; end-to-end lead time hardly at all.
- The business case multiplies a “time saved per task” by a volume.

## Why it happens

- **It is politically painless.** No scope changes, no director loses a team.
- **The as-is is documented, the target is not.** People start from what they have.
- **The diagnosis measured the tasks, not the waiting.**
- **Reinvention requires a process owner** whose authority reaches beyond their silo. Often there is none.

## Consequences

The gain is capped by the share of actual work. At Voxalis, of a 31-hour resolution time, 41% is waiting between tier 1 and tier 2 and 18% is waiting on the customer. Perfectly automating the handling (18%) and the manual data gathering (23%) would therefore still leave 59% of the lead time, more than 18 hours. The pilot came down to 14.5 hours because queues were removed, not accelerated.

Add to that controls designed for human errors the agent does not make, no controls for the errors it does make, and handoffs between agents that reproduce those between departments.

## How to get out of it

1. **Break the end-to-end lead time down** into waiting and work; see [process mapping](/frameworks/cartographie-processus). If waiting dominates, stop optimising tasks.
2. **Start again from the expected outcome** (at Voxalis, “a customer restored and informed”) and ask of every step: what constraint justified it? Does it still hold when an agent reads six systems in a minute?
3. **Split the flow by case type**, according to risk and complexity, not by hierarchical level. The three lanes at Voxalis (autonomous, assisted, expert) did not exist in the original organisation.
4. **Own the organisational consequences**: roles, responsibilities, managers' KPIs, in the [target operating model](/templates/modele-operationnel-cible).

## How to avoid it

- Measure the lead-time breakdown from the diagnosis onwards, in the [as-is process sheet](/templates/fiche-processus-existant).
- At gate G3, reject a target with as many handoffs as the as-is.
- Ask the [zero-based reinvention](/frameworks/reinvention-zero-base) question: if we were creating this activity today, with agents, would we build it this way?
- Bring in the HR director before drawing anything. A target the organisation cannot absorb will be dragged back to the as-is.
- Name the constraints that remain, regulatory or contractual, so you do not reinvent against them.

See also: [rethinking a process](/guides/repenser-un-processus), [AI-Native target process](/templates/processus-cible-ai-native), [task decomposition](/frameworks/decomposition-taches), the [Process redesign](/outils/redesign-processus) workshop.
