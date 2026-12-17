---
id: "memoire-connaissance"
titre: "Memory and knowledge"
resume: "An agent's types of memory, the retrieval pipeline (indexing, chunking, hybrid search, reranking) and what really decides its quality: a knowledge base that is accurate, fresh and well kept."
origine: "In-house"
---

## In short

An agent only knows what it is given. Its memory is a design decision: what it keeps during a task, between tasks, and what it goes to fetch from a knowledge base. Document retrieval (often called RAG, Retrieval-Augmented Generation) is an engineering pipeline, not a box to tick. But no pipeline makes up for a wrong knowledge base: **an out-of-date article, retrieved well, produces an answer that is wrong and convincing.**

For an FDE, knowledge quality is measured from the diagnosis onwards. It is often the project's real critical path.

## When to use it

- In the [Diagnose](/methode/diagnostiquer) phase, to audit the client's document base: volume, freshness, owners, access rights.
- In the [Design](/methode/concevoir) phase, to specify the “knowledge and context” section of each [agent sheet](/templates/fiche-agent).
- When an agent answers correctly in form but wrongly in substance: the cause lies first in the knowledge base or the retrieval.

## How to apply it

### 1. Choose the useful memories, and only those

| Type | Content | Duration | Main risk |
| --- | --- | --- | --- |
| **Working** | Context of the current step | One step | Saturation |
| **Task** | Checks done, hypotheses, decisions | The life of the case | Loss during compaction |
| **Episodic** | Similar past cases and their outcome | Long | Repeating a past mistake |
| **Semantic** | Lasting facts about a customer or a piece of equipment | Long | Stale facts, personal data kept without a legal basis |
| **Documentary** | Procedures, reference data, policies | That of the knowledge base | Obsolescence |

Rule: no long-term memory without an owner, a retention period and the DPO's approval.

### 2. Build the retrieval pipeline

1. **Index with metadata**: product, reason, validation date, owner, confidentiality level. No metadata, no filter.
2. **Chunk along the structure**: one procedure, one section, one whole table. Fixed-size chunking cuts procedures in half.
3. **Search in hybrid mode**: lexical search finds error codes and equipment references, vector search finds similar phrasings. Combine the two.
4. **Filter, then rerank**: apply metadata filters (freshness, product, rights) before reranking, then keep only the best passages.
5. **Cite**: every passage returned carries its identifier, so the answer cites it and any error can be traced.

### 3. Keep the knowledge base accurate

One owner per article, a validation date, a review cycle. Articles that have not been reviewed leave the index; they do not stay “just in case”. Feedback from the agents (article contradicted by the facts, missing article) feeds the review.

### 4. Respect access rights

Access rights are applied at retrieval time, with the identity of the user or the case. An agent must never retrieve a document that the person being served would not be entitled to read.

### 5. Evaluate retrieval separately

Build a set of real queries with the expected passages, annotated by the experts. Measure recall (is the right passage among the top results?) and precision. Always separate retrieval errors from generation errors: they are not fixed in the same place.

## Example

The Voxalis diagnosis revealed a base of 2,300 articles, 35% of them out of date, i.e. about 800 articles describing withdrawn offers, replaced equipment or abandoned procedures. Plugging an agent into this base would have industrialised the error.

Decisions taken before the build:

- **Prioritisation by value.** The articles covering the 12 recurring reasons (58% of incidents) were reviewed first by the two seconded tier-2 experts.
- **Freshness filter.** `kb.rechercher` only returns articles validated within the last 12 months; the rest is out of the index.
- **Mandatory metadata.** Reason, product, owner and validation date, without which an article is not indexed.
- **Hybrid search.** Essential for the equipment references and alarm codes quoted in tickets.
- **Improvement loop.** The Quality Agent flags articles contradicted by closed cases; updating them remains a human decision.
- **Bounded memory.** The Diagnostic Agent has no memory between cases; the customer history goes through `crm.lire_ticket`, subject to access rights.

## Pitfalls to avoid

- **Indexing the whole base in one go.** Countermeasure: first clean the scope that carries the value.
- **Tuning retrieval on made-up questions.** Countermeasure: queries drawn from real tickets.
- **Long-term memory by default.** Countermeasure: every memory justified, time-bounded, approved by the DPO.
- **Rights applied after generation.** The information has already leaked into the answer. Countermeasure: filter before retrieval.
- **Fixing the prompt when the knowledge base is wrong.** Countermeasure: measure retrieval separately.

## Going further

- Frameworks: [context engineering](/frameworks/context-engineering), [evaluating an agent](/frameworks/evaluation-agents), [agent security](/frameworks/securite-agents)
- Templates: [data and IT systems review](/templates/revue-donnees-si), [agent sheet](/templates/fiche-agent)
- Case: [the Voxalis mission](/guides/cas-fil-rouge)
