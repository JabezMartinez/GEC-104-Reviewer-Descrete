const TYPES={Compute:"Find a value (floor, mod, factorization, degree).",Identify:"Classify or recognize (Eulerian? which method? what is the contrapositive?).",Counterexample:"Disprove a 'for all' claim with one example.",Proof:"Fill in or order the steps of a proof.",Application:"Word problem: choose the right tool.",Concept:"Definitions and true/false ideas."};
const D=[
{n:"Divisibility (4.4)",
sum:["d | n means n = d·k for some integer k. So 21 is divisible by 3 because 21 = 3·7.","Every nonzero k divides 0 (0 = k·0). The only divisors of 1 are 1 and −1.","A prime is an integer n > 1 whose only positive divisors are 1 and n.","Unique Factorization (Fundamental Theorem of Arithmetic): every integer > 1 is prime or a product of primes, unique except for order."],
fm:[["Definition","d | n ⇔ ∃ k ∈ ℤ, n = dk"],["Transitivity","a | b and b | c ⇒ a | c (c = bs = (ar)s = a(rs))"],["Standard factored form","n = p₁^e₁ · p₂^e₂ ··· pₖ^eₖ, with p₁ < p₂ < … < pₖ"],["Not dividing","d ∤ n ⇔ n/d is not an integer"]],
tips:[["Compute","write n = d·k, or factor into primes"],["Proof","name the integer you build (e.g. rs is an integer)"],["Counterexample","try b = −a for mutual divisibility"]],
qs:[
{t:"Identify",q:"Is 32 a multiple of −16?",o:["Yes, 32 = (−16)(−2)","No, −16 is negative","No, 32 is not divisible by 16","Only if 32 is prime"],a:0,w:"Multiples can be negative: 32 = (−16)·(−2)."},
{t:"Compute",q:"Write 3,300 in standard factored form.",o:["2²·3·5²·11","2·3·5·11","2²·3·5·11²","4·3·25·11"],a:0,w:"3,300 = 100·33 = 4·25·3·11 = 2²·3·5²·11, with primes in ascending order."},
{t:"Counterexample",q:"Disprove: for all integers a, b, if a | b and b | a then a = b. Which pair is a counterexample?",o:["a = 3, b = −3","a = 3, b = 3","a = 0, b = 0","a = 1, b = 2"],a:0,w:"3 | −3 and −3 | 3, but 3 ≠ −3. In general, h·k = 1 forces h, k = ±1, so b = −a is possible."},
{t:"Proof",q:"In the proof of transitivity, after c = (ar)s = a(rs), what finishes the proof?",o:["rs is an integer (product of integers), so a | c","a, b, c are all positive","r and s are prime","c = b"],a:0,w:"c is a times an integer, which is the definition of a | c."},
{t:"Concept",q:"If k is a nonzero integer, does k divide 0?",o:["Yes, 0 = k·0","No, you cannot divide into 0","Only if k > 0","Only if k = 1"],a:0,w:"Divisibility only needs some integer multiplier, and 0 works."},
{t:"Application",q:"8·7·6·5·4·3·2·m = 17·16·15·14·13·12·11·10. Why must 17 | m?",o:["17 is a prime factor of the right side but of no factor on the left, so by unique factorization it is in m","17 is odd","m is the largest number","17 divides 16"],a:0,w:"Unique factorization: the prime 17 must appear on both sides, and only m can supply it."}]},
{n:"Floor & Ceiling (4.6)",
sum:["Floor ⌊x⌋ rounds down to the nearest integer at or below x. Ceiling ⌈x⌉ rounds up to the nearest integer at or above x.","Negatives trip people up: ⌊−3.1⌋ = −4 (down is more negative).","Use ceiling when a partial unit still needs a whole one (buses, boxes). Use floor when only complete units count (full buses, units made).","div and mod come from floor: n div d is the quotient, n mod d is the remainder (always 0 ≤ r < d)."],
fm:[["Floor","⌊x⌋ = n ⇔ n ≤ x < n + 1"],["Ceiling","⌈x⌉ = n ⇔ n − 1 < x ≤ n"],["Integer shift (Thm 4.6.1)","⌊x + m⌋ = ⌊x⌋ + m for integer m"],["Half of n (Thm 4.6.2)","⌊n/2⌋ = n/2 if n even; (n−1)/2 if n odd"],["div / mod","n div d = ⌊n/d⌋;  n mod d = n − d·⌊n/d⌋"],["Division theorem (4.6.3)","n = dq + r, 0 ≤ r < d"],["Not true in general","⌊x + y⌋ ≠ ⌊x⌋ + ⌊y⌋ (x = y = 0.5)"],["Day of week (Jan 1 of year n)","(n + ⌊(n−1)/4⌋ − ⌊(n−1)/100⌋ + ⌊(n−1)/400⌋) mod 7, with 0 = Sunday"]],
tips:[["Compute","place x between two consecutive integers on a number line"],["Application","partial allowed → ceiling; full only → floor"],["Counterexample","for floor claims, try 0.5 and 0.5"]],
qs:[
{t:"Compute",q:"Find ⌊−3.1⌋.",o:["−4","−3","3","−3.1"],a:0,w:"−4 ≤ −3.1 < −3, so the floor is −4."},
{t:"Compute",q:"Find ⌈−2.01⌉.",o:["−2","−3","−2.01","−1"],a:0,w:"−3 < −2.01 ≤ −2, so the ceiling is −2."},
{t:"Compute",q:"Compute ⌊17/4⌋ and ⌈17/4⌉.",o:["4 and 5","4 and 4","5 and 4","4.25 and 5"],a:0,w:"17/4 = 4.25, between 4 and 5."},
{t:"Compute",q:"Find 3,850 div 17 and 3,850 mod 17.",o:["226 and 8","226 and 17","227 and 8","8 and 226"],a:0,w:"⌊3850/17⌋ = ⌊226.47⌋ = 226. Then 3850 − 17·226 = 3850 − 3842 = 8."},
{t:"Compute",q:"For n = −51 and d = 7, find q and r in n = dq + r.",o:["q = −8, r = 5","q = −7, r = −2","q = −8, r = −5","q = −7, r = 5"],a:0,w:"q = ⌊−51/7⌋ = ⌊−7.29⌋ = −8. r = −51 − 7(−8) = 5. Check: 7(−8) + 5 = −51."},
{t:"Application",q:"1,370 students, 40 per bus. One partly filled bus is allowed. How many buses?",o:["35","34","34.25","36"],a:0,w:"⌈1370/40⌉ = ⌈34.25⌉ = 35. (Full buses only would be ⌊34.25⌋ = 34.)"},
{t:"Application",q:"Boxes hold 36 units. Which expression gives the boxes needed for n units?",o:["⌈n/36⌉","⌊n/36⌋","⌊n/36⌋ − 1","n mod 36"],a:0,w:"A leftover partial box still needs a box, so use the ceiling."},
{t:"Counterexample",q:"Which values disprove ⌊x + y⌋ = ⌊x⌋ + ⌊y⌋ for all reals?",o:["x = 0.5, y = 0.5","x = 1, y = 2","x = 0.2, y = 0.3","x = −1, y = 1"],a:0,w:"⌊1⌋ = 1 but ⌊0.5⌋ + ⌊0.5⌋ = 0."},
{t:"Compute",q:"Using the day-of-week formula, what day is Jan 1, 1995? (0 = Sunday)",o:["Sunday","Monday","Saturday","Friday"],a:0,w:"1995 + 498 − 19 + 4 = 2478, and 2478 mod 7 = 0, which is Sunday. April 9 is 98 days later, and 98 is a multiple of 7, so April 9, 1995 is also Sunday."}]},
{n:"Contradiction & Contraposition (4.7)",
sum:["Proof by contradiction: assume the statement is false (its negation is true), show that leads to something impossible, conclude the statement is true.","Proof by contraposition: to prove p → q, prove ~q → ~p directly. They are logically equivalent (same truth table).","Try direct proof first, then a counterexample, then contradiction or contraposition."],
fm:[["Contradiction","Suppose not (¬S) ⇒ … ⇒ contradiction ⇒ S"],["Contrapositive","p → q ≡ ~q → ~p"],["Negation of an if-then","~(p → q) ≡ p ∧ ~q"],["Odd integer squared","(2k+1)² = 4k² + 4k + 1 = 2(2k² + 2k) + 1"],["Rational number","a/b with a, b ∈ ℤ, b ≠ 0"]],
tips:[["Identify","'There is no…' or 'is irrational' hints at contradiction"],["Identify","'if p then q' with easy ~q hints at contraposition"],["Proof","start with “Suppose not.”"]],
qs:[
{t:"Identify",q:"Contrapositive of: “For every integer n, if n² is even then n is even.”",o:["If n is odd, then n² is odd.","If n² is odd, then n is even.","If n is even, then n² is even.","If n² is even, then n is odd."],a:0,w:"p → q becomes ~q → ~p: not even = odd on both sides."},
{t:"Proof",q:"To prove “There is no greatest integer” by contradiction, you start with…",o:["Suppose there is a greatest integer N.","Suppose N + 1 is the greatest.","Let N be any integer.","Suppose every integer is even."],a:0,w:"Assume the negation. Then M = N + 1 is an integer larger than N, a contradiction."},
{t:"Proof",q:"Contradiction start for “for every n, if n² is even then n is even”:",o:["Suppose some n has n² even and n odd.","Suppose n is even and n² is odd.","Suppose n² is odd.","Suppose n is any integer."],a:0,w:"Negate p → q to get p ∧ ~q."},
{t:"Proof",q:"In the “no integer is both even and odd” proof, 2a = 2b + 1 gives a − b = ½. Why is that a contradiction?",o:["a − b must be an integer, and ½ is not","½ is negative","a and b are equal","2 divides 1"],a:0,w:"Integers are closed under subtraction."},
{t:"Identify",q:"Best method for “the sum of any rational and any irrational is irrational”?",o:["Contradiction: suppose r + s is rational, then s = (r + s) − r would be rational","Direct computation with decimals","Truth table","Counterexample"],a:0,w:"Subtracting rationals gives a rational, so s would be rational, contradicting that s is irrational."},
{t:"Concept",q:"Which statement is logically equivalent to p → q?",o:["~q → ~p","q → p","~p → ~q","p ∧ ~q"],a:0,w:"Only the contrapositive is equivalent. The converse and inverse are not."},
{t:"Compute",q:"If n = 2k + 1, then n² equals…",o:["2(2k² + 2k) + 1","4k² + 1","2(k² + 1)","4k + 1"],a:0,w:"(2k+1)² = 4k² + 4k + 1 = 2(2k² + 2k) + 1, which is odd."}]},
{n:"√2 & Primes (4.8)",
sum:["√2 is irrational. Suppose √2 = m/n in lowest terms. Then m² = 2n², so m is even (Thm 4.7.4), m = 2k, then n² = 2k², so n is even too. Both even contradicts lowest terms.","1 + 3√2 is irrational: if it equaled a/b then √2 = (a − b)/(3b) would be rational.","There are infinitely many primes (Euclid). Assume a largest prime p, let N = 2·3·5···p + 1. Some prime q divides N, but q is among the listed primes, so q divides the product, and then q ∤ N. Contradiction."],
fm:[["Key step","√2 = m/n (lowest terms) ⇒ m² = 2n²"],["Prop 4.8.3","if p | a then p ∤ (a + 1)"],["Euclid's number","N = p₁·p₂···pₖ + 1"],["Shift trick","√2 = (a − b)/(3b) if 1 + 3√2 = a/b"]],
tips:[["Proof","say “in simplest form” so the contradiction is clear"],["Identify","irrational + rational ⇒ reduce to √2"],["Concept","N need not be prime; it only needs a prime divisor"]],
qs:[
{t:"Proof",q:"What do we assume to start the proof that √2 is irrational?",o:["√2 = m/n for integers m, n, n ≠ 0, in lowest terms","√2 = 1.414","√2 is an integer","√2 is even"],a:0,w:"Assume rational, written in lowest terms so a common factor of 2 gives the contradiction."},
{t:"Proof",q:"From m² = 2n², we conclude m is even. Which result justifies this?",o:["If n² is even then n is even (Prop 4.7.4)","Every integer is even","√2 is irrational","Transitivity of divisibility"],a:0,w:"m² = 2n² is even, so m is even."},
{t:"Identify",q:"If 1 + 3√2 = a/b, then √2 equals…",o:["(a − b)/(3b)","(a + b)/(3b)","a/(3b) + 1","3(a − b)/b"],a:0,w:"3√2 = a/b − b/b = (a − b)/b, divide by 3. It is a ratio of integers (3b ≠ 0), so √2 would be rational."},
{t:"Concept",q:"In Euclid's proof, why can the prime q not divide N = (2·3···p) + 1?",o:["q divides the product, so it cannot also divide the product + 1 (Prop 4.8.3)","N is prime","q is larger than p","N is even"],a:0,w:"If q divided both, q would divide their difference, which is 1."},
{t:"Compute",q:"Which pair illustrates Prop 4.8.3 (p | a ⇒ p ∤ a + 1)?",o:["7 | 21 and 7 ∤ 22","2 | 4 and 2 | 5","3 | 9 and 3 | 10","5 | 10 and 5 | 11"],a:0,w:"A prime dividing a cannot divide the next integer a + 1."}]},
{n:"Graphs & Euler (Ch. 6)",law:true,
sum:["A graph is vertices (dots) joined by edges. Edges can be multiple (parallel) or loops. Connected means one piece. Complete means every pair of vertices has an edge.","Equivalent graphs have the same connections, however they are drawn.","The degree of a vertex is the number of edges meeting there.","Euler circuit: closed path using every edge exactly once. Euler path: uses every edge once but need not return."],
fm:[["Eulerian Graph Theorem","connected graph has an Euler circuit ⇔ every vertex has even degree"],["Euler Path Theorem","connected graph has an Euler path ⇔ exactly two odd vertices; start at one, end at the other"],["Handshake check","sum of all degrees = 2 × (number of edges)"],["Complete graph Kₙ","edges = n(n − 1)/2; each vertex has degree n − 1"]],
tips:[["Identify","count degrees first: 0 odd → circuit, 2 odd → path only, 4+ odd → neither"],["Application","roads or bridges = edges, cities or land = vertices"],["Compute","list edges as pairs (AC, AE…) to compare graphs"]],
qs:[
{t:"Identify",q:"Königsberg graph degrees: A = 5, B = 3, C = 3, D = 3. What follows?",o:["No Euler circuit and no Euler path","Euler circuit exists","Euler path only","Euler path from B to C"],a:0,w:"Four odd vertices. A path needs exactly two odd vertices, a circuit needs none."},
{t:"Identify",q:"Figure 6.5 has degrees A2, B4, C2, D4, E4, F2, G4, H2. Is it Eulerian?",o:["Yes, all degrees are even","No, A is odd","Only an Euler path exists","No, it has loops"],a:0,w:"All even and connected, so an Euler circuit exists (e.g. B–D–F–G–H–E–C–B–A–D–G–E–B)."},
{t:"Identify",q:"A connected graph has odd vertices C and D only. What exists?",o:["An Euler path from C to D, but no circuit","An Euler circuit","Neither","A path from any vertex"],a:0,w:"Exactly two odd vertices gives an Euler path that starts at one and ends at the other."},
{t:"Application",q:"A photographer wants to drive every road once, not returning to the start. Only Alameda and Dover have odd degree. Is it possible, and where to start?",o:["Yes, start at Alameda or Dover","Yes, start anywhere","No, roads would repeat","No, it needs a circuit"],a:0,w:"Two odd vertices gives an Euler path, and it must start at one odd vertex and end at the other."},
{t:"Compute",q:"The study-group graph has Amber with 3 edges, Matt 2, Laura 2, Oscar 2, Kayla 1. Who has just one study group in common?",o:["Kayla","Amber","Laura","Matt"],a:0,w:"Degree 1 means one edge. Amber has the highest degree (3)."},
{t:"Concept",q:"Which graph is complete with 5 vertices (K₅)?",o:["All 10 pairs joined; every degree is 4","5 vertices, no edges","A single path of 5 vertices","Two separate pieces"],a:0,w:"K₅ has 5·4/2 = 10 edges and all degrees 4 (even), so it is Eulerian."},
{t:"Concept",q:"Two graphs are equivalent when…",o:["They have the same connections among vertices","They look the same when drawn","They have the same number of loops only","They are both connected"],a:0,w:"Layout is irrelevant. Compare edge lists."}]}
];
const EX=[
["Is 54 divisible by 6? 54 = 6·9 and 9 is an integer, so 6 | 54.","3 | 12 and 12 | 36. Write 12 = 3·4 and 36 = 12·3. Then 36 = (3·4)·3 = 3·(4·3) = 3·12, so 3 | 36.","3,300 = 100·33 = 4·25·3·11 = 2²·3·5²·11 (primes in ascending order).","Does 5 divide 42? 42/5 = 8.4 is not an integer, so 5 ∤ 42."],
["⌊−3.1⌋: −4 ≤ −3.1 < −3, so the floor is −4. Also ⌊2.9⌋ = 2 and ⌊−3⌋ = −3.","⌈2.2⌉: 2 < 2.2 ≤ 3, so 3. ⌈−2.01⌉: −3 < −2.01 ≤ −2, so −2. ⌈2⌉ = 2.","⌊−7.29⌋ = ⌊−7 + (−0.29)⌋ = −7 + ⌊−0.29⌋ = −7 + (−1) = −8.","n = 8 (even): ⌊8/2⌋ = 8/2 = 4. n = 7 (odd): ⌊7/2⌋ = (7−1)/2 = 3.","51 div 16 = ⌊3.1875⌋ = 3. 51 mod 16 = 51 − 16·3 = 3. Also 17 mod 4 = 17 − 4·4 = 1.","n = −51, d = 7. q = ⌊−7.29⌋ = −8. r = −51 − 7(−8) = −51 + 56 = 5. Check: 7(−8) + 5 = −51 and 0 ≤ 5 < 7.","x = y = 0.5: ⌊x + y⌋ = ⌊1⌋ = 1, but ⌊x⌋ + ⌊y⌋ = 0 + 0 = 0. Since 1 ≠ 0, the claim is false.","n = 1995: ⌊1994/4⌋ = 498, ⌊1994/100⌋ = 19, ⌊1994/400⌋ = 4. 1995 + 498 − 19 + 4 = 2478. 2478 mod 7 = 0, so Sunday."],
["Claim: no greatest integer. Suppose N is the greatest. Let M = N + 1. M is an integer and M > N, contradicting that N is greatest. So the claim is true.","Statement: if n² is even then n is even. Contrapositive: if n is odd then n² is odd. Let n = 2k + 1. Then n² = 4k² + 4k + 1 = 2(2k² + 2k) + 1, which is odd. Done.","Negation of “if n² is even then n is even” is “there is an n with n² even and n odd.” Start a contradiction proof from that.","n = 2k + 1 gives n² = 4k² + 4k + 1 = 2(2k² + 2k) + 1. Since 2k² + 2k is an integer j, n² = 2j + 1.","0.75 = 3/4 with a = 3, b = 4, b ≠ 0, so it is rational. 3/0 is not allowed."],
["Suppose √2 = m/n in lowest terms. Squaring: m² = 2n², so m² is even, so m is even, m = 2k. Then 4k² = 2n², so n² = 2k², so n is even. Both even contradicts lowest terms. So √2 is irrational.","p = 7, a = 21: 7 | 21, so 7 ∤ 22. Why: if p | a and p | a + 1, then p | (a + 1) − a = 1, impossible since p ≥ 2.","2·3·5·7·11 + 1 = 2311. None of 2, 3, 5, 7, 11 divides 2311 (each leaves remainder 1), so a prime outside the list exists.","Suppose 1 + 3√2 = a/b. Then 3√2 = a/b − b/b = (a − b)/b, so √2 = (a − b)/(3b). That is a ratio of integers with 3b ≠ 0, making √2 rational. Contradiction."],
["Figure 6.5 degrees: 2, 4, 2, 4, 4, 2, 4, 2. All even, so an Euler circuit exists, e.g. B–D–F–G–H–E–C–B–A–D–G–E–B.","Photographer map: only Alameda (A) and Dover (D) are odd. An Euler path exists, starting at A and ending at D: A–B–C–D–B–F–A–G–F–E–D.","Königsberg: degrees 5 + 3 + 3 + 3 = 14, so there are 14 ÷ 2 = 7 edges. Four odd vertices means no Euler circuit and no Euler path.","K₅: edges = 5·4/2 = 10. Each vertex has degree 4 (even), so K₅ has an Euler circuit."]
];
const PF=[
[["Transitivity of divisibility (Ex 4.4.6)","For all integers a, b, c: if a | b and b | c, then a | c.",["Suppose a, b, c are integers with a | b and b | c.","By definition of divides, b = ar and c = bs for some integers r and s.","Substitute: c = bs = (ar)s.","By the associative law, c = a(rs).","rs is an integer (a product of integers), so c = a·(an integer). Hence a | c. ∎"]],
["Disproof by counterexample (Ex 4.4.7)","“For all integers a, b, if a | b and b | a then a = b” is false.",["Idea: b = ha and a = kb give b = (hk)b, so hk = 1, so h, k are both 1 or both −1. Taking h = k = −1 gives b = −a.","Let a = 2 and b = −2.","2 | −2 because −2 = 2·(−1), and −2 | 2 because 2 = (−2)·(−1).","But 2 ≠ −2, so the statement is false. ∎"]],
["3a + 3b is divisible by 3 (Ex 4.4.3)","If a and b are integers, then 3 | (3a + 3b).",["Distributive law: 3a + 3b = 3(a + b).","a + b is an integer (sum of integers).","So 3a + 3b = 3·(an integer), hence 3 | (3a + 3b). ∎"]]],
[["Floor shifts by integers (Thm 4.6.1)","For every real x and integer m, ⌊x + m⌋ = ⌊x⌋ + m.",["Let x be real and m an integer. Let n = ⌊x⌋.","By definition of floor, n ≤ x < n + 1.","Add m to every part: n + m ≤ x + m < (n + m) + 1.","n + m is an integer, so by definition ⌊x + m⌋ = n + m.","Since n = ⌊x⌋, ⌊x + m⌋ = ⌊x⌋ + m. ∎"]],
["⌊k⌋ and ⌊k + ½⌋ for integer k (Ex 4.6.3)","If k is an integer, then ⌊k⌋ = k and ⌊k + 1/2⌋ = k.",["k ≤ k < k + 1, so by definition ⌊k⌋ = k.","k ≤ k + 1/2 < k + 1, so by definition ⌊k + 1/2⌋ = k. ∎"]],
["Floor of n/2 (Thm 4.6.2), by cases","⌊n/2⌋ = n/2 if n is even, and (n − 1)/2 if n is odd.",["Case n even: n = 2k, so n/2 = k is an integer and ⌊n/2⌋ = k = n/2.","Case n odd: n = 2k + 1, so n/2 = k + 1/2 and k ≤ n/2 < k + 1. Thus ⌊n/2⌋ = k = (n − 1)/2. ∎"]]],
[["No greatest integer (Thm 4.7.1), contradiction","There is no greatest integer.",["Suppose not: there is a greatest integer N, so N ≥ n for every integer n.","Let M = N + 1. M is an integer.","But M > N, contradicting that N is greatest.","Therefore there is no greatest integer. ∎"]],
["No integer is both even and odd (Thm 4.7.2), contradiction","There is no integer that is both even and odd.",["Suppose not: some integer n is both even and odd.","Then n = 2a and n = 2b + 1 for some integers a, b.","So 2a = 2b + 1, hence 2(a − b) = 1 and a − b = 1/2.","But a − b is an integer and 1/2 is not. Contradiction. ∎"]],
["Rational + irrational (Ex 4.7.3), contradiction","The sum of any rational number and any irrational number is irrational.",["Suppose not: r is rational, s is irrational, and r + s is rational.","Then r = a/b and r + s = c/d with integers a, b, c, d and b, d ≠ 0.","s = c/d − a/b = (bc − ad)/(bd).","bc − ad and bd are integers and bd ≠ 0, so s is rational. Contradiction. ∎"]],
["If n² is even then n is even (Prop 4.7.4), contraposition","For every integer n, if n² is even then n is even.",["Contrapositive: if n is odd then n² is odd.","Let n be odd: n = 2k + 1 for some integer k.","n² = (2k + 1)² = 4k² + 4k + 1 = 2(2k² + 2k) + 1.","2k² + 2k is an integer j, so n² = 2j + 1 is odd. The contrapositive holds, so the original statement is true. ∎"]]],
[["√2 is irrational (Thm 4.8.1), contradiction","√2 is irrational.",["Suppose not: √2 = m/n in lowest terms, m, n integers, n ≠ 0.","Square both sides: 2 = m²/n², so m² = 2n².","m² is even, so m is even (Prop 4.7.4). Write m = 2k.","Then 4k² = 2n², so n² = 2k², n² is even, and n is even. Write n = 2j.","Then m/n = 2k/2j, which is not in lowest terms. Contradiction. ∎"]],
["1 + 3√2 is irrational (Prop 4.8.2), contradiction","1 + 3√2 is irrational.",["Suppose 1 + 3√2 = a/b for integers a, b, b ≠ 0.","3√2 = a/b − b/b = (a − b)/b, so √2 = (a − b)/(3b).","a − b and 3b are integers and 3b ≠ 0, so √2 would be rational.","This contradicts Thm 4.8.1. ∎"]],
["p | a implies p ∤ a + 1 (Prop 4.8.3), contradiction","For any integer a and prime p, if p | a then p ∤ (a + 1).",["Suppose p | a and p | (a + 1). Then a = pk and a + 1 = pj for integers k, j.","1 = (a + 1) − a = pj − pk = p(j − k).","So p | 1, meaning p = 1 or p = −1.","But a prime satisfies p ≥ 2. Contradiction. ∎"]],
["Infinitely many primes (Thm 4.8.4), contradiction","The set of prime numbers is infinite.",["Suppose not: the primes are 2, 3, 5, 7, 11, …, p, with p the largest.","Let N = 2·3·5·7·11···p + 1. Then N > 1, so some prime q divides N (Thm 4.4.4).","q is prime, so q is one of 2, 3, …, p, and therefore q divides the product 2·3·5···p.","By Prop 4.8.3, q ∤ (2·3·5···p + 1) = N.","Now q | N and q ∤ N. Contradiction. So there are infinitely many primes. ∎"]]],
[["Why an Euler circuit needs every degree even","If a connected graph has an Euler circuit, every vertex has even degree.",["Suppose an Euler circuit exists. It uses every edge exactly once.","Each time the circuit passes through a vertex, it arrives on one edge and leaves on a different edge.","So the edges at a vertex are used in arrive/leave pairs. At the start vertex, the first departure pairs with the final return.","Each edge is used once, so deg(v) = 2 × (number of visits to v), which is even. ∎"]],
["Why an Euler path has exactly two odd vertices","If a connected graph has an Euler path that is not a circuit, exactly two vertices have odd degree: the start and the end.",["Every vertex in the middle of the path is entered and left equally often, so its degree is even.","The start vertex has one departure with no matching arrival, so its degree is odd.","The end vertex has one arrival with no matching departure, so its degree is odd.","Hence exactly two odd vertices, and the path starts at one and ends at the other. ∎"]]]
];
D.push({n:"MAT 104 Final (Dec 2026)",exam:[
["1 (5 pts). Let n = 8424. (a) Prime factorization of n. (b) Of n². (c) Least positive m so that 8424·m is a perfect square.",[
"8424 = 2·4212 = 2·2·2106 = 2·2·2·1053, and 1053 = 81·13.",
"(a) n = 2³·3⁴·13",
"(b) Double every exponent: n² = 2⁶·3⁸·13²",
"(c) A square needs all even exponents. 2 and 13 have odd exponents, so m = 2·13 = 26. Check: 8424·26 = 219,024 = 468²."]],
["2 (8 pts). Find ⌊x⌋ and ⌈x⌉ for: (a) 37.999 (b) 17/4 (c) −14.00001 (d) −32/5.",[
"(a) 37 ≤ 37.999 ≤ 38, so ⌊x⌋ = 37 and ⌈x⌉ = 38.",
"(b) 17/4 = 4.25, so ⌊x⌋ = 4 and ⌈x⌉ = 5.",
"(c) −15 ≤ −14.00001 ≤ −14, so ⌊x⌋ = −15 and ⌈x⌉ = −14.",
"(d) −32/5 = −6.4, so ⌊x⌋ = −7 and ⌈x⌉ = −6."]],
["3 (4 pts). Using (n + ⌊(n−1)/4⌋ − ⌊(n−1)/100⌋ + ⌊(n−1)/400⌋) mod 7, with 0 = Sunday, find the day of January 1 of (a) 2027 (b) 2030.",[
"(a) n = 2027: ⌊2026/4⌋ = 506, ⌊2026/100⌋ = 20, ⌊2026/400⌋ = 5.",
"2027 + 506 − 20 + 5 = 2518 = 7·359 + 5. Remainder 5, so Friday.",
"(b) n = 2030: ⌊2029/4⌋ = 507, ⌊2029/100⌋ = 20, ⌊2029/400⌋ = 5.",
"2030 + 507 − 20 + 5 = 2522 = 7·360 + 2. Remainder 2, so Tuesday."]],
["4 (4 pts). Using the formula in number 3, what day is December 14, 2027?",[
"From 3(a), January 1, 2027 is day 5 (Friday).",
"Days from Jan 1 to Dec 14: Jan to Nov has 334 days (2027 is not a leap year), plus 13, gives 347.",
"347 = 7·49 + 4.",
"(5 + 4) mod 7 = 2, so Tuesday."]],
["5a (6 pts for 5a and 5b). Prove by contradiction: for every integer n, if n² is even then n is even.",[
"Suppose not: there is an integer n such that n² is even and n is odd.",
"Since n is odd, n = 2k + 1 for some integer k.",
"n² = 4k² + 4k + 1 = 2(2k² + 2k) + 1.",
"2k² + 2k is an integer, so n² is odd. This contradicts that n² is even.",
"Therefore, if n² is even then n is even. ∎"]],
["5b. Prove the same statement by contraposition.",[
"Contrapositive: for every integer n, if n is odd then n² is odd.",
"Let n be any odd integer. Then n = 2k + 1 for some integer k.",
"n² = (2k + 1)² = 2(2k² + 2k) + 1.",
"2k² + 2k is an integer, so n² is odd.",
"The contrapositive is true, so the original statement is true. ∎"]],
["6 (5 pts). Prove that √2 is irrational.",[
"Suppose not: √2 is rational. Then √2 = a/b, where a and b are integers, b ≠ 0, with no common factor other than 1.",
"Squaring gives a² = 2b², so a² is even, and therefore a is even (number 5).",
"Write a = 2k. Then 4k² = 2b², so b² = 2k².",
"So b² is even, and therefore b is even.",
"Then 2 divides both a and b, contradicting that they have no common factor. Hence √2 is irrational. ∎"]],
["7a (10 pts for 7a and 7b). For any integer a and prime p, if p | a then p ∤ (a + 1).",[
"Suppose not: p | a and p | (a + 1).",
"Then a = pr and a + 1 = ps for some integers r and s.",
"1 = (a + 1) − a = ps − pr = p(s − r).",
"s − r is an integer, so p | 1, which forces p = 1 or p = −1.",
"This contradicts that p is prime (p > 1). Hence p ∤ (a + 1). ∎"]],
["7b. Prove that the set of prime numbers is infinite.",[
"Suppose not: there are finitely many primes p₁, p₂, …, pₖ.",
"Let N = p₁·p₂···pₖ + 1. Since N > 1, some prime q divides N.",
"q must be one of the listed primes, so q divides p₁·p₂···pₖ.",
"By 7a, q does not divide p₁·p₂···pₖ + 1 = N.",
"So q | N and q ∤ N, a contradiction. Hence there are infinitely many primes. ∎"]]],
qs:[
{t:"Compute",q:"What is the least positive m so that 360·m is a perfect square?",o:["10","2","5","360"],a:0,w:"360 = 2³·3²·5. The odd exponents are on 2 and 5, so m = 10."},
{t:"Compute",q:"Find ⌊−23/4⌋ and ⌈−23/4⌉.",o:["−6 and −5","−5 and −6","−6 and −6","5 and 6"],a:0,w:"−23/4 = −5.75, between −6 and −5."},
{t:"Compute",q:"What day is January 1, 2028?",o:["Saturday","Friday","Sunday","Monday"],a:0,w:"2028 + 506 − 20 + 5 = 2519, and 2519 mod 7 = 6."},
{t:"Application",q:"What day is December 25, 2027?",o:["Saturday","Friday","Sunday","Tuesday"],a:0,w:"358 days after Friday, Jan 1. 358 mod 7 = 1, so Saturday."},
{t:"Identify",q:"Contrapositive of: if n² is odd, then n is odd.",o:["If n is even, then n² is even.","If n is odd, then n² is odd.","If n² is even, then n is even.","If n is even, then n² is odd."],a:0,w:"Negate both parts and swap them."}]});
function examHTML(d){return `<section><h2>Exam questions</h2><p>Front page only. Try each on paper, then open the solution.</p>${d.exam.map(e=>`<div class="box q"><p>${e[0]}</p><details class="pf"><summary>Show solution</summary><ol>${e[1].map(x=>`<li>${x}</li>`).join('')}</ol></details></div>`).join('')}</section><section><h2>Practice with new numbers</h2><div class="bar"><button id="rs">Reshuffle</button><span class="score" id="sc" aria-live="polite"></span></div><div id="qs"></div></section>`}
const nav=document.getElementById('nav'),main=document.getElementById('main');let cur=0,filter='All';
const esc=s=>s;function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
D.forEach((d,i)=>{const b=document.createElement('button');b.textContent=d.n;b.setAttribute('role','tab');b.onclick=()=>{cur=i;filter='All';render()};nav.appendChild(b)});
function render(){[...nav.children].forEach((b,i)=>b.setAttribute('aria-selected',i==cur));const d=D[cur];
if(d.exam){main.innerHTML=examHTML(d);document.getElementById('rs').onclick=quiz;quiz();return}
main.innerHTML=`${d.law?lawHTML():''}<section><h2>Summary</h2><div class="box"><ul>${d.sum.map(s=>`<li>${s}</li>`).join('')}</ul></div></section>
<section><h2>Formulas with solved examples</h2><div class="f">${d.fm.map((f,i)=>`<div><small>${f[0]}</small><b>${f[1]}</b>${EX[cur]&&EX[cur][i]?`<details open><summary>Solved example</summary><div class="sol">${EX[cur][i]}</div></details>`:''}</div>`).join('')}</div></section>
<section><h2>Proofs</h2>${(PF[cur]||[]).map(p=>`<details class="box pf" open><summary>${p[0]}</summary><p><b>Claim:</b> ${p[1]}</p><ol>${p[2].map(s=>`<li>${s}</li>`).join('')}</ol></details>`).join('')}</section><section><h2>Question types here</h2><div class="box tips">${d.tips.map(t=>`<div><span class="tag t-${t[0]}">${t[0]}</span>${t[1]}</div>`).join('')}<p style="margin:.6rem 0 0;color:var(--mute)">${[...new Set(d.qs.map(q=>q.t))].map(t=>`<b>${t}</b>: ${TYPES[t]}`).join(' ')}</p></div></section>
<section><h2>Practice</h2><div class="bar"><label>Type <select id="flt"><option>All</option>${[...new Set(d.qs.map(q=>q.t))].map(t=>`<option ${t==filter?'selected':''}>${t}</option>`).join('')}</select></label><button id="rs">Reshuffle</button><span class="score" id="sc" aria-live="polite"></span></div><div id="qs"></div></section>`;
document.getElementById('flt').onchange=e=>{filter=e.target.value;quiz()};document.getElementById('rs').onclick=quiz;quiz();if(d.law)lawInit()}
function lawHTML(){return `<section><h2>Euler’s Law</h2><div class="box law"><p><b>Connected graph: count the odd-degree vertices.</b></p><ul><li><b>0 odd</b>: an Euler circuit exists. Start anywhere and finish where you started.</li><li><b>2 odd</b>: an Euler path exists, but no circuit. Start at one odd vertex and end at the other.</li><li><b>4 or more odd</b>: neither exists (Königsberg has 4).</li></ul><p style="font-size:.9rem;color:var(--mute)">The number of odd vertices is always even, because degrees add up to 2 × the number of edges.</p><label>Try it, degrees separated by commas: <input id="dg" value="5,3,3,3"></label><div id="dv" class="why" aria-live="polite"></div></div></section>`}
function lawInit(){const dg=document.getElementById('dg'),dv=document.getElementById('dv');const f=()=>{const a=dg.value.split(/[ ,]+/).filter(Boolean).map(Number);if(!a.length||a.some(x=>!Number.isInteger(x)||x<0)){dv.textContent='Enter whole numbers such as 2,4,4,2.';return}const o=a.filter(x=>x%2).length,s=a.reduce((p,c)=>p+c,0);dv.textContent=o%2?'Not possible: degrees must add up to an even number (2 × edges).':`Edges: ${s/2}. Odd vertices: ${o}. `+(o==0?'Eulerian: an Euler circuit exists.':o==2?'An Euler path exists (start and end at the two odd vertices), but no circuit.':'No Euler circuit and no Euler path.')};dg.oninput=f;f()}
function quiz(){const d=D[cur],box=document.getElementById('qs');let done=0,right=0;const L=d.qs.filter(q=>filter=='All'||q.t==filter);
const sc=()=>document.getElementById('sc').textContent=`Score ${right}/${done} of ${L.length}`;sc();box.innerHTML='';
L.forEach(q=>{const w=document.createElement('div');w.className='box q';w.innerHTML=`<span class="tag t-${q.t}">${q.t}</span><p>${q.q}</p>`;
shuffle(q.o.map((t,i)=>[t,i])).forEach(([t,i])=>{const b=document.createElement('button');b.className='opt';b.textContent=t;b.onclick=()=>{[...w.querySelectorAll('.opt')].forEach(x=>x.disabled=true);done++;
if(i==q.a){right++;b.classList.add('ok')}else{b.classList.add('no');[...w.querySelectorAll('.opt')].find(x=>x.textContent==q.o[q.a]).classList.add('ok')}
const y=document.createElement('div');y.className='why';y.textContent=(i==q.a?'Correct. ':'Not quite. ')+q.w;w.appendChild(y);sc()};w.appendChild(b)});box.appendChild(w)})}
render();
