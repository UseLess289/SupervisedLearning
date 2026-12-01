> [!quote] YOU

please use the teacher skill to improve my knowledge and understanding about SGBD optimisations


> [!question] Question
> Which part of SGBD optimization do you most want to understand?
>
> I found the course chapter `S7/SystemeGestionBaseDonnee/sources/optimisationdesBDD.md`, covering I/O cost, indexes/B+ trees, join algorithms, query-plan rewrites, and `EXPLAIN`.
>
> 1. How to choose an efficient query plan (Recommended)
> 2. Indexes and selection cost
> 3. Join algorithms and their costs
> 4. The whole optimization chapter


> [!example] Answer
> 4. The whole optimization chapter


> [!question] Quiz
> Course probe — what is the cost model used in this chapter for query complexity?
>
> Choose the claim that best matches the course. Add your confidence (sure / unsure / guessed) in the note field.
>
> 1. Count the comparisons performed; ignore disk and memory traffic.
> 2. Count the tuples examined; ignore page transfers.
> 3. Count the pages loaded or saved; ignore work within a page.


> [!success] Quiz — correct ✓
> Your answer: 3. Count the pages loaded or saved; ignore work within a page.
> Correct answer: 3
>
> Note: unsure
>
> Correct: the chapter measures cost by the number of pages loaded or saved and neglects operations internal to each page (`optimisationdesBDD.pdf`, p. 2). A full scan of a relation therefore costs $|R|$ page reads (`optimisationdesBDD.pdf`, p. 3).


> [!question] Quiz
> Course probe — for `SELECT * FROM R WHERE C = 4`, which claim matches the chapter's comparison?
>
> Choose the claim that best matches the course. Add your confidence (sure / unsure / guessed) in the note field.
>
> 1. A full scan costs $|R|$ pages; sorted data allows about $\log_2 |R|$ page reads; an index can target matching records.
> 2. A full scan costs $|R|$ pages; sorted data allows about $\log_2 |R|$ reads; an index is useful only for ranges.
> 3. A full scan costs $\log_2 |R|$ pages; sorted data costs $|R|$ page reads; an index targets matching records.


> [!success] Quiz — correct ✓
> Your answer: 1. A full scan costs $|R|$ pages; sorted data allows about $\log_2 |R|$ page reads; an index can target matching records.
> Correct answer: 1
>
> Note: unsure
>
> The course states that a full scan reads all $|R|$ pages, sorted data permits binary search in about $\log_2 |R|$ reads, and an index enables efficient access to matching records (`optimisationdesBDD.pdf`, pp. 3–5). The index is not limited to range predicates; equality lookup is also an intended use.


> [!question] Quiz
> Course probe — what is the page-I/O cost of a page-oriented nested-loop join, and what does a buffer holding $k$ pages of $R$ change?
>
> Choose the claim that matches the course's formulas. Add your confidence (sure / unsure / guessed) in the note field.
>
> 1. The basic cost is $|R|+|R|T_R|M|$; buffering $k$ pages of $R$ gives $|R|+k|M|$.
> 2. The basic cost is $|R|+|M|$; buffering $k$ pages of $R$ gives $|R|/k+|M|$.
> 3. The basic cost is $|R|+|R||M|$; buffering $k$ pages of $R$ gives $|R|+(|R|/k)|M|$.


> [!failure] Quiz — incorrect ✗
> Your answer: 2. The basic cost is $|R|+|M|$; buffering $k$ pages of $R$ gives $|R|/k+|M|$.
> Correct answer: 3
>
> For page nested loops, the course gives $|R|+|R||M|$, then $|R|+(|R|/k)|M|$ when $k$ pages of $R$ are buffered (`optimisationdesBDD.pdf`, pp. 13–14). The expression with $T_R$ belongs to tuple-oriented nested loops, a more expensive strategy because it can reread pages of $M$ for each tuple of $R.


> [!question] Quiz
> Course probe — the previous answer used a linear cost. Under which condition does this chapter give a join cost of $|R|+|M|$?
>
> This checks whether the earlier choice was a one-off mix-up or a broader confusion about join methods. Add confidence (sure / unsure / guessed) in the note field.
>
> 1. Each tuple of $R$ scans every tuple of $M$ and checks for a match.
> 2. An index exists on the join attribute of $M$ and each tuple of $R$ probes it.
> 3. Both relations are sorted on the join attribute and scanned in parallel.


> [!success] Quiz — correct ✓
> Your answer: 3. Both relations are sorted on the join attribute and scanned in parallel.
> Correct answer: 3
>
> Note: unsure
>
> The linear $|R|+|M|$ join cost applies when both tables are sorted by the join attribute so they can be advanced through in parallel: this is sort-merge joining (`optimisationdesBDD.pdf`, p. 15). An index join is given a cost involving $C_M$, and tuple nested loops multiply the inner work by the number of outer tuples (`optimisationdesBDD.pdf`, pp. 12, 16).


> [!question] Quiz
> Course probe — in a query joining `R` and `M`, with filters `R.IdB = 100` and `M.niveau > 5`, why might applying filters before the join reduce cost?
>
> Choose the explanation most consistent with the course's plans. Add confidence (sure / unsure / guessed) in the note field.
>
> 1. Filters always reduce page cost, even if applied after the join.
> 2. The filters make the join condition unnecessary, so the join can be skipped.
> 3. The join may process fewer rows, shrinking intermediate results before more work is done.


> [!success] Quiz — correct ✓
> Your answer: 3. The join may process fewer rows, shrinking intermediate results before more work is done.
> Correct answer: 3
>
> Note: sure
>
> Pushing selections toward their input relations can reduce the number of rows that reach the join and later operators. The course compares plans that select before versus after the join and estimates intermediate sizes to choose a plan (`optimisationdesBDD.pdf`, “Optimisation” and “Plans 1–3,” pp. 18–21). Selection is not free: a scan may still touch all pages of the relation, and the join is not generally removable.


> [!question] Quiz
> Course probe — what information does the SGBD use to estimate the cost of alternative plans?
>
> Choose the course-supported claim. Add confidence (sure / unsure / guessed) in the note field.
>
> 1. The exact runtime of every possible plan on the current data.
> 2. Only the SQL text and the number of operators in each plan.
> 3. Table row/page counts and index metadata such as key count, index size, height, and key bounds.


> [!success] Quiz — correct ✓
> Your answer: 3. Table row/page counts and index metadata such as key count, index size, height, and key bounds.
> Correct answer: 3
>
> Note: unsure
>
> The course says cost estimation needs estimated operation values and intermediate-result sizes; the SGBD stores relation row/page counts and index-catalog information including key counts, size, height, and minimum/maximum keys (`optimisationdesBDD.pdf`, “Evaluation du meilleur plan,” p. 22).


> [!question] Quiz
> Course probe — what does the course say distinguishes its B+ tree description from a generic B-tree?
>
> Choose the claim matching the course's index discussion. Add confidence (sure / unsure / guessed) in the note field.
>
> 1. Records are in leaves, each node holds between $n$ and $2n$ keys, and leaves are linked.
> 2. Records are stored in a flat sorted array, with no internal nodes or linked leaves.
> 3. Records are only in internal nodes, each node has at most three keys, and leaves are unlinked.


> [!failure] Quiz — incorrect ✗
> Your answer: 2. Records are stored in a flat sorted array, with no internal nodes or linked leaves.
> Correct answer: 1
>
> The chapter describes B+ trees as storing data in leaves, with between $n$ and $2n$ keys per node and linked leaves to facilitate scans (`optimisationdesBDD.pdf`, “Arbre B+,” p. 11). The earlier 2–3–4 tree reminder describes a different node structure (`optimisationdesBDD.pdf`, pp. 6–10).


> [!question] Quiz
> Course probe — according to the course, where does a secondary index point?
>
> This follows up on the B+ tree question to locate whether the gap is specifically about leaf structure or how indexes connect to table records. Add confidence (sure / unsure / guessed) in the note field.
>
> 1. It points directly to the root node of the primary index.
> 2. It points to records in the primary index's B-tree.
> 3. It stores a complete copy of every table record in each leaf.


> [!failure] Quiz — incorrect ✗
> Your answer: 3. It stores a complete copy of every table record in each leaf.
> Correct answer: 2
>
> Note: unsure
>
> The course says primary-index leaves contain the records, while secondary-index B-trees point to the records in the primary B-tree (`optimisationdesBDD.pdf`, “Index primaire et secondaire,” p. 12).


> [!question] Quiz
> Course probe — what does `EXPLAIN` let you do, as presented in the chapter?
>
> Choose the course-supported claim. Add confidence (sure / unsure / guessed) in the note field.
>
> 1. Return exact page-I/O counts for every possible plan before execution.
> 2. Ask the SGBD to show its execution plan for a SQL query.
> 3. Force the SGBD to use the lowest-cost plan without displaying it.


> [!success] Quiz — correct ✓
> Your answer: 2. Ask the SGBD to show its execution plan for a SQL query.
> Correct answer: 2
>
> Note: sure
>
> The chapter says you can ask the SGBD to show its execution plan with `EXPLAIN`; its sample output lists operations such as aggregation, hash join, scans, and filters (`optimisationdesBDD.pdf`, “Explain,” pp. 23–24). It does not claim that `EXPLAIN` forces the best plan or enumerates exact I/O for all alternatives.


## Plan

We’ll build up from the course’s cost model: it counts page reads and writes, while ignoring work within a page (`optimisationdesBDD.pdf`, p. 2). From there, we’ll discover why scans, indexes, and different join algorithms have different costs. Then we’ll connect those choices to query plans: moving a filter earlier can shrink the data a join processes, and the SGBD uses stored information to estimate which plan is cheaper. We’ll finish by reading what `EXPLAIN` reveals about a plan.

Your answers suggest we should pause on **page-versus-tuple join costs** and **B+ trees / secondary indexes**. You identified the benefit of pushing filters before a join and what `EXPLAIN` shows; you got the page-I/O and index questions right but marked them unsure, so we’ll verify those foundations as well.

```mermaid
graph TD
    A["Count page I/O"]
    B["Compare scan and index access"]
    C["Compare join algorithms"]
    D["Estimate data touched and intermediate sizes"]
    E["Choose a query plan"]
    F["Inspect the plan with EXPLAIN"]
    A --> B
    A --> C
    B --> D
    C --> D
    D --> E
    E --> F
```


### 1. Cost model: our measuring stick

Before comparing two query plans, we need a way to say which one costs less. The chapter gives us a simplified measuring stick: **count page loads and saves; ignore the work done within each page.** It defines $|R|$ as the number of pages needed to store relation $R$ (`optimisationdesBDD.pdf`, p. 2).

That’s a model for comparing plans—not a claim that page traffic is the only thing that affects real elapsed time. Under this model, scanning all of $R$ costs $|R|$ page reads (`optimisationdesBDD.pdf`, p. 3). This gives us a first connection: query cost is tied to how much data the plan must touch.

**Check the foundation:** Which statement matches the chapter’s cost model? Add your confidence—sure, unsure, or guessed—in the note field.


> [!quote] YOU

what are the statements


> [!question] Quiz
> Which statement matches the chapter’s cost model?
>
> Add your confidence—sure, unsure, or guessed—in the note field.
>
> 1. Cost counts pages loaded or saved and ignores work within each page.
> 2. Cost counts tuples examined and ignores page transfers.
> 3. Cost counts comparisons performed and ignores page transfers.


> [!success] Quiz — correct ✓
> Your answer: 1. Cost counts pages loaded or saved and ignores work within each page.
> Correct answer: 1
>
> The course measures query complexity by the number of pages loaded or saved, and neglects operations within each page (`optimisationdesBDD.pdf`, p. 2). Under this model, scanning all of relation $R$ costs $|R|$ page reads (`optimisationdesBDD.pdf`, p. 3).


> [!abstract] PI

### 2. Selection: can we avoid scanning every page?

The scan gave us a baseline: checking every record means visiting every page. If those records are kept in order, we might narrow the search repeatedly instead of checking pages one by one. The course calls this binary search. Let’s check what that changes.


> [!question] Quiz
> Course probe — if $R$ is sorted on column $C$, what page-read cost does the chapter give for finding the value $C=4$?
>
> Choose the course's claim. Add your confidence—sure, unsure, or guessed—in the note field.
>
> 1. Exactly $|R|$ page reads by scanning every page.
> 2. About $|R|^2$ page reads by checking page pairs.
> 3. About $\log_2 |R|$ page reads by binary search.


> [!success] Quiz — correct ✓
> Your answer: 3. About $\log_2 |R|$ page reads by binary search.
> Correct answer: 3
>
> Note: guessed
>
> When the table is sorted, the chapter says we can use binary search in about $\log_2 |R|$ page reads (`optimisationdesBDD.pdf`, p. 4). This compares with scanning all $|R|$ pages when no useful ordering/access path is used (`optimisationdesBDD.pdf`, p. 3).


> [!abstract] PI

Good—you found the sorted-search improvement, though you marked it as a guess. The course’s next step is to add an index on the searched column: it gives the SGBD another way to find matching records (`optimisationdesBDD.pdf`, p. 5). So selection has three access paths in this chapter: scan the pages, binary-search a sorted table, or use an index. Which option best captures the index’s role?


> [!question] Quiz
> Course check — what does an index on `R.C` provide for the selection `R.C = 4`?
>
> Choose the claim best supported by the course. Add your confidence—sure, unsure, or guessed—in the note field.
>
> 1. It removes the need to test whether any record matches.
> 2. It can provide efficient access to records matching the indexed value.
> 3. It guarantees that every page of $R$ must still be read.


> [!success] Quiz — correct ✓
> Your answer: 2. It can provide efficient access to records matching the indexed value.
> Correct answer: 2
>
> Note: guessed
>
> The course says that an index on `R.C` lets the SGBD access the desired records efficiently (`optimisationdesBDD.pdf`, p. 5). It does not say an index guarantees a full scan or removes the need to verify matching records.


> [!abstract] PI

### 3. Why indexes use B+ trees

An index is useful only if it can guide us to a record without walking the whole table. A search tree does that by letting each page narrow which part of the key space to follow; keeping the tree balanced prevents the search path from growing arbitrarily long. The course’s B+ tree description adds two useful features: records are stored in leaves, and the leaves are linked for efficient sequential traversal (`optimisationdesBDD.pdf`, pp. 13–14).

Let’s first check the structure. Which description matches the course’s B+ tree?


> [!question] Quiz
> Course check — which description matches the B+ tree in the chapter?
>
> Choose the course's description. Add your confidence—sure, unsure, or guessed—in the note field.
>
> 1. Data is stored in leaves, and the leaves are linked for traversal.
> 2. Data is stored only in internal nodes, and leaves are unlinked.
> 3. Data is stored in a flat sorted array with no tree nodes.


> [!success] Quiz — correct ✓
> Your answer: 1. Data is stored in leaves, and the leaves are linked for traversal.
> Correct answer: 1
>
> The course says that B+ tree data is stored in leaves, and that leaves are chained together to facilitate traversal (`optimisationdesBDD.pdf`, p. 13). It also gives a node key-capacity and a small-height example on that page.


> [!abstract] PI

Good. The course also distinguishes **primary** from **secondary** indexes, which matters because an index may point to records rather than contain them. In the storage model used here, the primary B-tree’s leaves contain the records; a secondary B-tree points to records in the primary tree (`optimisationdesBDD.pdf`, p. 15). This is a course-specific model to learn for this chapter. Which statement matches it?


> [!question] Quiz
> Course check — in the storage model presented, what does a secondary index point to?
>
> Choose the course's claim. Add your confidence—sure, unsure, or guessed—in the note field.
>
> 1. A full duplicate of every table record in each secondary leaf.
> 2. Records stored in the primary index's B-tree.
> 3. Only the root node of the primary index's B-tree.


> [!success] Quiz — correct ✓
> Your answer: 2. Records stored in the primary index's B-tree.
> Correct answer: 2
>
> The chapter says the primary index's B-tree leaves contain the records, while secondary-index B-trees point to records in that primary tree (`optimisationdesBDD.pdf`, p. 15). Treat this as the course's stated storage model.


> [!abstract] PI

### 4. Join costs: count page reloads, not just comparisons

A join can compare every tuple pair, but our cost model counts **page accesses**. The key question is how often the algorithm has to reload the pages of the inner relation. The chapter starts with a tuple-oriented nested loop: for each tuple of $R$, scan tuples in $M$ (`optimisationdesBDD.pdf`, p. 18).

Suppose $R$ occupies $|R|$ pages and has $T_R$ tuples per page. If each tuple of $R$ triggers a full scan of $M$, what page-I/O cost should we expect?


> [!question] Quiz
> Course probe — for tuple-oriented nested loops, what cost follows if each tuple of $R$ scans all pages of $M$?
>
> Choose the formula matching the algorithm. Add your confidence—sure, unsure, or guessed—in the note field.
>
> 1. $|R|+|R||M|$ page accesses.
> 2. $|R|+|R|T_R|M|$ page accesses.
> 3. $|R|+|M|$ page accesses.


> [!failure] Quiz — incorrect ✗
> Your answer: 1. $|R|+|R||M|$ page accesses.
> Correct answer: 2
>
> First read $R$: $|R|$ page accesses. It contains $|R|T_R$ tuples; for each tuple, scanning $M$ costs $|M|$ pages. So the total is $|R|+|R|T_R|M|$ (`optimisationdesBDD.pdf`, p. 18). The $|R|+|R||M|$ formula is for page-oriented nested loops (`optimisationdesBDD.pdf`, p. 19); $|R|+|M|$ is the course's sorted merge pass (`optimisationdesBDD.pdf`, p. 20).


> [!abstract] PI

That formula is a real one—but it belongs to the **page-oriented** version. In the algorithm we just described, $M$ is scanned once **per tuple** of $R$, and there are $|R|T_R$ such tuples. If we instead scan $M$ once per **page** of $R$, the factor becomes $|R|$ rather than $|R|T_R$ (`optimisationdesBDD.pdf`, pp. 18–19).

Let’s pin down that distinction: what does buffering $k$ pages of $R$ change in the page-oriented version?


> [!question] Quiz
> Course probe — for page-oriented nested loops, what cost does the course give when $k$ pages of $R$ fit in the buffer?
>
> This checks whether the distinction is clear: the buffer reuses a group of outer pages while scanning $M$. Add your confidence—sure, unsure, or guessed—in the note field.
>
> 1. $|R|+(|R|/k)|M|$ page accesses.
> 2. $|R|+|R|T_R|M|$ page accesses.
> 3. $|R|+|M|$ page accesses.


> [!success] Quiz — correct ✓
> Your answer: 1. $|R|+(|R|/k)|M|$ page accesses.
> Correct answer: 1
>
> With $k$ pages of $R$ buffered, each batch of $k$ pages scans $M$ once. There are $|R|/k$ batches, so the course gives $|R|+(|R|/k)|M|$ (`optimisationdesBDD.pdf`, p. 19). The $T_R$ factor is for rescanning $M$ once per tuple, while $|R|+|M|$ is the sorted merge pass under its assumptions.


> [!abstract] PI

The distinction is about reuse: keeping several outer pages in memory means fewer full passes over the inner relation. Let’s test it with numbers before comparing other join algorithms. With $R$ on 10 pages (100 tuples per page) and $M$ on 30 pages, what is the page-oriented nested-loop cost when one page of $R$ is buffered?


> [!question] Quiz
> Calculate the page-oriented nested-loop cost when $|R|=10$, $T_R=100$, $|M|=30$, and $k=1$.
>
> Use the course formula for page-oriented nested loops. Add your confidence—sure, unsure, or guessed—in the note field.
>
> 1. $310$ page accesses.
> 2. $30{,}010$ page accesses.
> 3. $40$ page accesses.


> [!failure] Quiz — incorrect ✗
> Your answer: 3. $40$ page accesses.
> Correct answer: 1
>
> With $k=1$, the page-oriented formula is $|R|+(|R|/k)|M|$. Substituting gives $10+(10/1)\cdot30=310$ (`optimisationdesBDD.pdf`, p. 19). $30{,}010$ is the tuple-oriented cost $10+10\cdot100\cdot30$ (`optimisationdesBDD.pdf`, p. 18). $40$ is the idealized merge-pass cost $|R|+|M|$ when both tables are already sorted on the join key (`optimisationdesBDD.pdf`, p. 20).


> [!abstract] PI

You chose $40$, which is the **sort-merge** pass cost, not the page nested-loop cost. The important distinction is that $|R|+|M|$ only applies when the inputs are already ordered appropriately. Let’s check which condition earns that linear cost.


> [!question] Quiz
> Course probe — what condition justifies the join cost $|R|+|M|$?
>
> Choose the condition from the course's sort-merge discussion. Add your confidence—sure, unsure, or guessed—in the note field.
>
> 1. An index exists on the join attribute of $M$.
> 2. Several pages of $R$ fit in the buffer.
> 3. Both relations are sorted on the join attribute.


> [!failure] Quiz — incorrect ✗
> Your answer: 1. An index exists on the join attribute of $M$.
> Correct answer: 3
>
> The course gives a merge cost of $|R|+|M|$ when both tables are sorted on their join attributes and can be traversed in parallel (`optimisationdesBDD.pdf`, p. 20). An index uses the indexed join method (p. 21), while buffering outer pages improves page nested loops (p. 19).


> [!abstract] PI

We’ve found the mix-up: **an index and sorted inputs are different access paths.** In the course’s formulas:

- **Page nested loops**, with $k$ outer pages buffered: $|R|+(|R|/k)|M|$.
- **Sort-merge**, if both inputs are already sorted on the join key: $|R|+|M|$. If sorting is needed, that sorting adds cost; the course estimates about $2|R|\log_n |R|$ page accesses to sort $R$ with an $n$-page buffer.
- **Index join**, with an index on $M.C$: $|R|+|R|T_R C_M$, where $C_M$ is the cost of using the index to find matching records.

So an index does **not** by itself justify the linear merge cost. The merge gets that cost from scanning two already-sorted inputs in parallel; the index join pays for a lookup for each outer tuple (`optimisationdesBDD.pdf`, pp. 19–21).

**Check:** which cost formula belongs to the index join? Add your confidence in the note field.


> [!question] Quiz
> Course check — which cost formula belongs to the join that uses an index on $M.C$?
>
> Choose the formula for indexed lookups from tuples of $R$. Add your confidence—sure, unsure, or guessed—in the note field.
>
> 1. $|R|+|M|$ page accesses.
> 2. $|R|+(|R|/k)|M|$ page accesses.
> 3. $|R|+|R|T_R C_M$ page accesses.


> [!failure] Quiz — incorrect ✗
> Your answer: 1. $|R|+|M|$ page accesses.
> Correct answer: 3
>
> For an index on $M.C$, the course probes the index for each tuple of $R$. It gives the cost $|R|+|R|T_R C_M$, where $C_M$ is the cost to retrieve matching records from $M$ (`optimisationdesBDD.pdf`, p. 21). The linear $|R|+|M|$ is sort-merge when both inputs are sorted (p. 20); the formula with $k$ is buffered page nested loops (p. 19).


> [!abstract] PI

You picked the merge formula again. Let’s separate the **trigger** for each strategy, not just memorize its formula: an index on $M.C$ supports probing $M$ for each tuple of $R$; sorted merge requires both inputs to be ordered on the join key. With an index on $M.C$ but no assumption that both relations are sorted, which method does the course’s indexed-join algorithm use?


> [!question] Quiz
> Course probe — with an index on $M.C$, which join procedure matches the course's indexed-join algorithm?
>
> Focus on what the algorithm does for each tuple of $R$. Add your confidence—sure, unsure, or guessed—in the note field.
>
> 1. Probe the index on $M.C$ for matches for each tuple of $R$.
> 2. Advance through both relations in parallel by their sorted join keys.
> 3. Scan every page of $M$ for every page of $R$.


> [!failure] Quiz — incorrect ✗
> Your answer: 2. Advance through both relations in parallel by their sorted join keys.
> Correct answer: 1
>
> The course's indexed join says: for each tuple $r$ in $R$, retrieve the matching tuples in $M$ through the index on $M.C$ (`optimisationdesBDD.pdf`, p. 21). Parallel advancement requires both relations sorted on the join key and is sort-merge (`optimisationdesBDD.pdf`, p. 20).


> [!abstract] PI

I’m seeing a persistent mix-up: you’re assigning **sort-merge’s** behavior to the **indexed join**.

| Strategy | What it needs | What it does |
|---|---|---|
| Sort-merge | Both inputs sorted on the join key | Walk through both inputs in parallel; cost $|R|+|M|$ when already sorted |
| Indexed join | An index on $M.C$ | For each tuple in $R$, look up its matches in $M$; cost $|R|+|R|T_R C_M$ |

An index is a **lookup route**; sorted merge is a **parallel walk**. The mere presence of an index does not mean the two relations are sorted (`optimisationdesBDD.pdf`, pp. 20–21).

**Try the distinction in a concrete case:** $R$ has keys 3 and 8; $M$ is not sorted, but has an index on $M.C$. How does the indexed-join algorithm find the matches?


> [!question] Quiz
> Course check — $R$ has keys 3 and 8; $M$ is unsorted but has an index on $M.C$. How does the indexed-join algorithm find matches?
>
> Pick the mechanism that uses the available index without assuming sorted inputs. Add your confidence—sure, unsure, or guessed—in the note field.
>
> 1. Use $M$'s index to look up matches for each tuple in $R$.
> 2. Sort both relations, then advance through them in parallel.
> 3. Scan all pages of $M$ once for every page of $R$.


> [!question] Quiz — I don't know
> Your answer: I don't know
> Correct answer: 1
>
> Note: /quit
>
> The course's index join probes the index on $M.C$ for each tuple in $R$ (`optimisationdesBDD.pdf`, p. 21). Sort-merge requires both inputs sorted on the join attribute (`optimisationdesBDD.pdf`, p. 20); the scenario gives no such assumption.
