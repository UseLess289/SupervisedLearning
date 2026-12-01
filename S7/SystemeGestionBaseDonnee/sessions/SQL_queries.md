> 	[!quote] YOU

Call the teacher skill to bring my knowledge and understanding of SQL queries
 deeper.


> [!question] Question
> Should I use the course folder `S7/SystemeGestionBaseDonnee` for this SQL session?
>
> That is the matching subject folder in this vault; I’ll use its syllabus, course materials, and mastery state if you confirm.
>
> 1. Yes, use it (Recommended)
> 2. No, teach SQL generally


> [!example] Answer
> 1. Yes, use it (Recommended)


> [!quote] YOU

Call the teacher skill to bring my knowledge and understanding of SQL queries
 deeper.



> [!question] Quiz
> For `SELECT code_postal FROM clients WHERE code_postal IS NOT NULL;`, which best describes the result?
>
> Assume `code_postal` may repeat across clients.
>
> 1. One row per qualifying client; postal codes may repeat
> 2. One row per distinct qualifying postal code
> 3. One row per client whose postal code is NULL


> [!success] Quiz — correct ✓
> Your answer: 1. One row per qualifying client; postal codes may repeat
> Correct answer: 1
>
> `WHERE` selects rows whose postal code is not NULL; selecting one column does not by itself remove duplicate rows. The course makes duplicate removal explicit with `SELECT DISTINCT`. Source: `S7/SystemeGestionBaseDonnee/sources/cours.md`, “select : Projection et Sélection simples” (PDF p. 25), “Supprimer des doublons” (p. 28), and “Clause WHERE (1)” (p. 32).


> [!question] Quiz
> Given `clients(id, name)` with `(1, 'Ana')` and `(2, 'Bo')`, and `invoices(id, client_id)` with `(10, 1)`, `(11, 1)`, `(12, 99)`, what does this return?
> ```sql
> SELECT c.name, i.id
> FROM clients c INNER JOIN invoices i ON i.client_id = c.id;
> ```
>
> Focus on how many result rows each matching client–invoice pair creates.
>
> 1. Ana appears twice; Bo appears once; invoice 12 appears once
> 2. Ana appears twice; Bo and invoice 12 do not appear
> 3. Ana appears once; Bo and invoice 12 do not appear
> 4. Ana appears twice; Bo appears once; invoice 12 does not appear


> [!success] Quiz — correct ✓
> Your answer: 2. Ana appears twice; Bo and invoice 12 do not appear
> Correct answer: 2
>
> An inner join emits a row for each pair satisfying the `ON` condition. Ana has two matching invoices, while Bo and invoice 12 have no matching partner and are omitted. Source: `S7/SystemeGestionBaseDonnee/sources/cours.md`, “Jointures internes (1–2)” (PDF pp. 38–39), which relates a join to selection over a Cartesian product.


> [!question] Quiz
> `clients` contains Ana and Bo. Ana has invoices `10` (year 2025) and `11` (year 2024); Bo has none. What rows does this query return?
> ```sql
> SELECT c.name, i.id
> FROM clients c LEFT JOIN invoices i ON i.client_id = c.id
> WHERE i.year = 2025;
> ```
>
> Compare the role of the `LEFT JOIN` with the later `WHERE` filter.
>
> 1. `(Ana, 10)`
> 2. `(Ana, 10)`, `(Ana, 11)`, `(Bo, NULL)`
> 3. No rows
> 4. `(Ana, 10)`, `(Bo, NULL)`


> [!success] Quiz — correct ✓
> Your answer: 1. `(Ana, 10)`
> Correct answer: 1
>
> Note: note really sure for this one
>
> The `LEFT JOIN` first keeps Bo with NULL invoice columns, but the `WHERE i.year = 2025` condition then filters rows. Bo's NULL year does not satisfy that condition; Ana's 2024 invoice also fails. Only `(Ana, 10)` remains. This follows by combining “Jointure externe” (PDF pp. 43–45), where unmatched rows are completed with NULL, with “Clause WHERE” (p. 32), where `WHERE` selects rows. Source: `S7/SystemeGestionBaseDonnee/sources/cours.md`.


> [!question] Quiz
> Using a `LEFT JOIN`, which placement of `i.year = 2025` keeps every client while matching only 2025 invoices?
>
> Assume the query starts from `clients c` and joins `invoices i`.
>
> 1. Add `i.year = 2025` to the join's `ON` condition
> 2. Add `i.year = 2025` to a `WHERE` condition after the join
> 3. Use an `INNER JOIN` with `i.year = 2025` in its `ON` condition


> [!failure] Quiz — incorrect ✗
> Your answer: 2. Add `i.year = 2025` to a `WHERE` condition after the join
> Correct answer: 1
>
> A left join preserves every left-side client only when no later `WHERE` predicate removes its NULL-extended row. Put the invoice-year restriction in `ON` so it limits which invoices match, rather than filtering clients afterward. Source: `S7/SystemeGestionBaseDonnee/sources/cours.md`, “Jointure externe” and “Jointures externes (3)” (PDF pp. 43–45), together with “Clause WHERE” (p. 32).


> [!question] Quiz
> `clients` contains Ana and Bo. Invoice 10 belongs to Ana in 2025; invoice 11 belongs to Bo in 2024. What rows does this query return?
> ```sql
> SELECT c.name, i.id
> FROM clients c LEFT JOIN invoices i
>   ON i.client_id = c.id AND i.year = 2025;
> ```
>
> The year restriction is part of the join condition.
>
> 1. `(Ana, 10)`
> 2. `(Ana, 10)`, `(Bo, NULL)`
> 3. `(Ana, 10)`, `(Bo, 11)`


> [!failure] Quiz — incorrect ✗
> Your answer: 1. `(Ana, 10)`
> Correct answer: 2
>
> The left join retains Bo even though his 2024 invoice fails the `ON` condition for 2025; that non-match produces NULL invoice columns. This is the behavior described for outer joins. Source: `S7/SystemeGestionBaseDonnee/sources/cours.md`, “Jointure externe” and “Jointures externes (3)” (PDF pp. 43–45).


> [!question] Quiz
> With Ana and Bo in `clients`, and one invoice for Ana only, what rows come from a basic left join?
> ```sql
> SELECT c.name, i.id
> FROM clients c LEFT JOIN invoices i ON i.client_id = c.id;
> ```
>
> There is no invoice row matching Bo.
>
> 1. Ana with her invoice, and Bo with NULL invoice columns
> 2. Ana's invoice paired with both clients
> 3. Ana with her invoice, and no row for Bo


> [!success] Quiz — correct ✓
> Your answer: 1. Ana with her invoice, and Bo with NULL invoice columns
> Correct answer: 1
>
> A left outer join preserves every row from the left table (`clients`); a client without a match appears with NULLs in the invoice columns. Source: `S7/SystemeGestionBaseDonnee/sources/cours.md`, “Jointure externe” and “Jointures externes (3)” (PDF pp. 43–45).


> [!question] Quiz
> For `invoices(client, amount)` with rows `(1,50)`, `(1,70)`, `(2,100)`, what does this query produce?
> ```sql
> SELECT client, COUNT(*) AS n
> FROM invoices
> GROUP BY client;
> ```
>
> Ignore row ordering.
>
> 1. Two rows: client 1 has 2; client 2 has 1
> 2. One row with a total count of 3
> 3. Three rows, one for each invoice


> [!success] Quiz — correct ✓
> Your answer: 1. Two rows: client 1 has 2; client 2 has 1
> Correct answer: 1
>
> `GROUP BY client` forms one group for each distinct client value, and `COUNT(*)` counts rows in each group. Source: `S7/SystemeGestionBaseDonnee/sources/cours.md`, “Requêtes de regroupement (1)” (PDF p. 50).


> [!question] Quiz
> `orders(customer, year)` contains `('A',2025)`, `('A',2025)`, `('A',2024)`, `('B',2025)`, `('C',2024)`, `('C',2024)`. What does this return?
> ```sql
> SELECT customer, COUNT(*) AS n
> FROM orders
> WHERE year = 2025
> GROUP BY customer
> HAVING COUNT(*) >= 2;
> ```
>
> Ignore row ordering.
>
> 1. `('A', 2)`, `('B', 1)`
> 2. `('A', 2)`
> 3. `('A', 3)`, `('C', 2)`


> [!success] Quiz — correct ✓
> Your answer: 2. `('A', 2)`
> Correct answer: 2
>
> `WHERE` first keeps only 2025 rows; grouping then produces A:2 and B:1; `HAVING` finally keeps only groups whose count is at least 2. Source: `S7/SystemeGestionBaseDonnee/sources/cours.md`, “Requêtes de regroupement (3)” (PDF p. 52), which distinguishes row selection by `WHERE` from group selection by `HAVING`.


> [!question] Quiz
> A client has no invoice. What values does this grouped query produce for that client?
> ```sql
> SELECT c.id, COUNT(*) AS star_count, COUNT(i.id) AS invoice_count
> FROM clients c LEFT JOIN invoices i ON i.client_id = c.id
> GROUP BY c.id;
> ```
>
> Assume `i.id` is non-NULL for every real invoice.
>
> 1. `star_count = 0`, `invoice_count = 0`
> 2. `star_count = 1`, `invoice_count = 1`
> 3. `star_count = 1`, `invoice_count = 0`
> 4. `star_count = 0`, `invoice_count = 1`


> [!success] Quiz — correct ✓
> Your answer: 3. `star_count = 1`, `invoice_count = 0`
> Correct answer: 3
>
> The left join produces one NULL-extended row for the client. `COUNT(*)` counts that row, while `COUNT(i.id)` counts only non-NULL `i.id` values, so it counts no invoices. The course’s example uses `COUNT(no_factures)` after a left join for exactly this kind of count. Source: `S7/SystemeGestionBaseDonnee/sources/cours.md`, “Agrégation” (PDF pp. 48–49) and “Requêtes de regroupement (1)” (p. 50).


> [!question] Quiz
> Assume one client has invoices with different amounts. Is this query valid under the course's grouping rule?
> ```sql
> SELECT client, amount, COUNT(*)
> FROM invoices
> GROUP BY client;
> ```
>
> There is no key dependency that makes `amount` uniquely determined by `client`.
>
> 1. Yes; it returns one row for each invoice in every group
> 2. No; `amount` is neither grouped nor aggregated
> 3. Yes; one amount is chosen from each client group


> [!success] Quiz — correct ✓
> Your answer: 2. No; `amount` is neither grouped nor aggregated
> Correct answer: 2
>
> After grouping by `client`, the output has one row per client group. Since a group may contain different `amount` values, SQL cannot choose one `amount` for that row unless it is grouped or aggregated. Source: `S7/SystemeGestionBaseDonnee/sources/cours.md`, “Requêtes de regroupement (2)” (PDF p. 51), which says selected attributes not inside aggregates must appear in `GROUP BY` (with a PostgreSQL primary-key exception not applicable here).


> [!question] Quiz
> `clients.id` is a primary key. Under PostgreSQL, is this query accepted as written?
> ```sql
> SELECT c.id, c.name, COUNT(i.id)
> FROM clients c LEFT JOIN invoices i ON i.client_id = c.id
> GROUP BY c.id;
> ```
>
> The only grouped attribute is `c.id`.
>
> 1. No, PostgreSQL requires `c.name` in `GROUP BY`
> 2. No, PostgreSQL requires `i.id` in `GROUP BY`
> 3. Yes, PostgreSQL accepts it


> [!success] Quiz — correct ✓
> Your answer: 3. Yes, PostgreSQL accepts it
> Correct answer: 3
>
> PostgreSQL allows this because the grouped primary key `c.id` functionally determines the other selected attributes of that same table. The exception does not let us select an ungrouped amount from a group of invoices. Source: `S7/SystemeGestionBaseDonnee/sources/cours.md`, “Requêtes de regroupement (2)” (PDF p. 51).


> [!question] Quiz
> One client has 2 invoices and 3 phone rows. Each table is joined to that client by `client_id`. What count does this query return for the client?
> ```sql
> SELECT c.id, COUNT(i.id)
> FROM clients c
> JOIN invoices i ON i.client_id = c.id
> JOIN phones p ON p.client_id = c.id
> GROUP BY c.id;
> ```
>
> Assume every invoice and phone row belongs to this same client.
>
> 1. `3`
> 2. `6`
> 3. `2`
> 4. `1`


> [!failure] Quiz — incorrect ✗
> Your answer: 3. `2`
> Correct answer: 2
>
> The joined rows are invoice–phone pairs: each of 2 invoices pairs with each of 3 phone rows, so the group has 6 rows. `COUNT(i.id)` counts the invoice ID once in each joined row, producing 6. This follows from the Cartesian-product basis of joins and then aggregation. Source: `S7/SystemeGestionBaseDonnee/sources/cours.md`, “Produit cartésien” and “Jointures internes (1–2)” (PDF pp. 37–39), and “Requêtes de regroupement (1)” (p. 50).


> [!question] Quiz
> There is 1 invoice for client 7 and 3 phone rows for client 7. How many rows does this join produce?
> ```sql
> SELECT i.id, p.number
> FROM invoices i JOIN phones p ON p.client_id = i.client_id;
> ```
>
> All three phone rows match the invoice's client.
>
> 1. 3 rows, with the invoice ID repeated
> 2. 0 rows, because the join requires one-to-one matches
> 3. 1 row, with the invoice ID appearing once


> [!success] Quiz — correct ✓
> Your answer: 1. 3 rows, with the invoice ID repeated
> Correct answer: 1
>
> Each matching invoice–phone pair contributes one row. Here the one invoice pairs with all three phone rows, so its ID repeats three times. This is the product-and-selection view of a join. Source: `S7/SystemeGestionBaseDonnee/sources/cours.md`, “Produit cartésien” and “Jointures internes (1–2)” (PDF pp. 37–39).


> [!question] Quiz
> In that join result, the same non-NULL `i.id` appears in 3 rows. What does `COUNT(i.id)` return?
>
> The join contains 3 rows because the invoice matches 3 phone rows.
>
> 1. `0`
> 2. `1`
> 3. `3`


> [!success] Quiz — correct ✓
> Your answer: 3. `3`
> Correct answer: 3
>
> `COUNT(i.id)` counts non-NULL occurrences in the joined rows; it does not make the values distinct. To count unique values one would need an explicit distinct operation, but the course’s aggregation section describes `COUNT` as counting non-null rows. Source: `S7/SystemeGestionBaseDonnee/sources/cours.md`, “Agrégation” (PDF pp. 48–49); compare “Supprimer des doublons” (p. 28).


> [!question] Quiz
> One client has 2 invoices, and the same client has 3 phones. How many rows result from joining the invoices to the phones on `client_id`?
>
> Count matching invoice–phone pairs before any grouping or aggregation.
>
> 1. 5 rows
> 2. 6 rows
> 3. 3 rows
> 4. 2 rows


> [!success] Quiz — correct ✓
> Your answer: 2. 6 rows
> Correct answer: 2
>
> Every invoice matches every phone for that client, so the result contains `2 × 3 = 6` pairs. Grouping afterward does not undo those repeated pairs. Source: `S7/SystemeGestionBaseDonnee/sources/cours.md`, “Produit cartésien” and “Jointures internes (1–2)” (PDF pp. 37–39).


> [!question] Quiz
> What does this query ask for?
> ```sql
> SELECT * FROM articles
> WHERE price >= (
>   SELECT MAX(price) FROM articles WHERE color = 'blue'
> );
> ```
>
> Interpret the inner query first, then the outer condition.
>
> 1. All blue articles, regardless of price
> 2. Articles priced at least as high as the priciest blue article
> 3. Articles priced at least as high as some blue article


> [!success] Quiz — correct ✓
> Your answer: 2. Articles priced at least as high as the priciest blue article
> Correct answer: 2
>
> The subquery returns one value: the maximum price among blue articles. The outer query keeps articles whose price is at least that value. Source: `S7/SystemeGestionBaseDonnee/sources/cours.md`, “Requêtes imbriquées (1)” (PDF p. 55).


> [!question] Quiz
> What does this correlated `EXISTS` query return?
> ```sql
> SELECT c.name FROM clients c
> WHERE EXISTS (
>   SELECT * FROM invoices i
>   WHERE i.client_id = c.id
> );
> ```
>
> The subquery refers to `c.id` from the outer query.
>
> 1. Invoices with at least one matching client
> 2. Clients with no matching invoice
> 3. Clients with at least one matching invoice


> [!success] Quiz — correct ✓
> Your answer: 3. Clients with at least one matching invoice
> Correct answer: 3
>
> For each outer client, the correlated subquery checks whether the matching-invoice result is nonempty; `EXISTS` keeps that client when at least one row exists. Source: `S7/SystemeGestionBaseDonnee/sources/cours.md`, “Requêtes imbriquées (4)” (PDF p. 58), which describes `EXISTS` and references from the outer query.


> [!question] Quiz
> An inner query returns the prices `10` and `20`. Which outer articles pass `WHERE price >= ALL (inner_query)`?
>
> Assume the inner query has exactly those two values.
>
> 1. Articles priced exactly `15`
> 2. Articles priced at least `10`
> 3. Articles priced at least `20`


> [!success] Quiz — correct ✓
> Your answer: 3. Articles priced at least `20`
> Correct answer: 3
>
> `>= ALL` requires the comparison to hold against every returned value. With 10 and 20, a price must be at least the larger value, 20. By contrast, `>= SOME` requires it to hold for at least one value. Source: `S7/SystemeGestionBaseDonnee/sources/cours.md`, “Requêtes imbriquées (3)” (PDF p. 57).


> [!question] Quiz
> The inner query below returns two prices, `10` and `20`. In PostgreSQL, what happens with the scalar comparison?
> ```sql
> WHERE price >= (SELECT price FROM blue_articles)
> ```
>
> Assume the subquery returns one column and two rows.
>
> 1. The query keeps rows whose price is at least one of the values
> 2. The query keeps rows whose price is at least both values
> 3. The query errors because the scalar subquery returns multiple rows


> [!success] Quiz — correct ✓
> Your answer: 3. The query errors because the scalar subquery returns multiple rows
> Correct answer: 3
>
> Parentheses alone do not mean `ALL` or `SOME`: a scalar comparison requires the subquery to provide a single value. When it returns multiple rows, PostgreSQL raises a cardinality error; to compare against a set, use an explicit operator such as `ALL` or `SOME`. The course distinguishes a one-row subquery as a value from `ALL`/`SOME` comparisons. Source: `S7/SystemeGestionBaseDonnee/sources/cours.md`, “Requêtes imbriquées (1)” (PDF p. 55) and “Requêtes imbriquées (3)” (p. 57).


> [!question] Question
> Which SQL capability would make this session most valuable to you?
>
> Your answers show solid basics in filtering, grouping, and subqueries, with the most useful frontier appearing around join multiplicity and outer-join filtering. Choose a focus or use Other to name a different goal.
>
> 1. Avoid incorrect counts across multiple joins (Recommended)
> 2. Use LEFT JOIN correctly with filters
> 3. Build grouped or nested queries from requirements
> 4. Something else


> [!example] Answer
> 3. Build grouped or nested queries from requirements


> [!question] Question
> Within that goal, which should we center the session on: grouped queries, nested queries, or an integrated example using both?
>
> Your probe results are already strong on basic `GROUP BY`/`HAVING` and the subquery forms shown in the course, so choosing the target will tell me where to probe harder.
>
> 1. Grouped queries
> 2. Nested queries
> 3. An integrated example using both (Recommended)


> [!example] Answer
> 3. An integrated example using both (Recommended)


> [!question] Quiz
> Complete this query so it returns clients with at least 2 invoices overall and at least one invoice from 2025. `n` must count all invoices for each client.
> ```sql
> SELECT i.client_id, COUNT(*) AS n
> FROM invoices i
> GROUP BY i.client_id
> HAVING COUNT(*) >= 2
>    AND EXISTS (
>      SELECT 1 FROM invoices i2
>      WHERE <condition>
>    );
> ```
>
> Choose the condition that tests for a 2025 invoice belonging to the same client group.
>
> 1. `i2.client_id = i.client_id AND i2.year = 2025`
> 2. `i2.client_id <> i.client_id AND i2.year = 2025`
> 3. `i2.client_id = i.client_id AND i2.year <> 2025`
> 4. `i2.year = 2025`


> [!success] Quiz — correct ✓
> Your answer: 1. `i2.client_id = i.client_id AND i2.year = 2025`
> Correct answer: 1
>
> The outer query groups and counts all invoice rows for each client. The `EXISTS` subquery must be correlated on the group’s `client_id` and separately require `year = 2025`; otherwise it tests another client's invoices or any client’s invoices. This combines grouping (PDF p. 50) with a correlated `EXISTS` (p. 58). Source: `S7/SystemeGestionBaseDonnee/sources/cours.md`.


> [!question] Quiz
> There are 3 invoices for client A, 3 for client B, and 1 for client C. What rows does this return?
> ```sql
> SELECT client_id, COUNT(*) AS n
> FROM invoices
> GROUP BY client_id
> HAVING COUNT(*) >= ALL (
>   SELECT COUNT(*) FROM invoices GROUP BY client_id
> );
> ```
>
> The inner grouped query returns one count per client.
>
> 1. `(A, 3)` only
> 2. `(A, 3)`, `(B, 3)`, and `(C, 1)`
> 3. No rows
> 4. `(A, 3)` and `(B, 3)`


> [!success] Quiz — correct ✓
> Your answer: 4. `(A, 3)` and `(B, 3)`
> Correct answer: 4
>
> The subquery returns `{3, 3, 1}`. `>= ALL` keeps an outer group when its count is at least every count in that set, so both tied maximum groups qualify. The `GROUP BY` produces the per-client counts and `ALL` compares each outer count against the whole subquery result. Source: `S7/SystemeGestionBaseDonnee/sources/cours.md`, “Requêtes de regroupement” (PDF pp. 50–52) and “Requêtes imbriquées (3)” (p. 57).


> [!quote] YOU

ok now, continue the probe phase but you can make some research on internet (verifying with researcher agent) to ask more complex questions


> [!abstract] PI

I’ll keep this in the probe phase. Your current edge looks close to composing aggregates with multi-table joins and subqueries; I’ll verify advanced SQL semantics with the researcher before I raise the difficulty.


> [!abstract] PI

I’m keeping the session in probe mode. The researcher is checking advanced SQL cases; I’ll use the verified results to choose the next diagnostic question.
