/** The CP sheet: competitive programming problems grouped by topic, in study order. One problem per line. */
import type { SheetTopic } from "../../lib/topic-sheet";

export const CP_SHEET: readonly SheetTopic[] = [
  {
    title: "Core Contest Techniques",
    topics: [
      {
        title: "Greedy in Contests",
        notes: "/cp/core-techniques/greedy/",
        problems: [
          { title: "Game with Marbles (Hard Version)", url: "https://codeforces.com/problemset/problem/1914/E2", platform: "Codeforces", ref: "CF 1914E2", rating: "1400", hint: "Sort by the sum of both values" },
          { title: "Theofanis' Nightmare", url: "https://codeforces.com/problemset/problem/1903/C", platform: "Codeforces", ref: "CF 1903C", rating: "1400", hint: "Cut where the suffix sum is positive" },
          { title: "Ticket Hoarding", url: "https://codeforces.com/problemset/problem/1951/C", platform: "Codeforces", ref: "CF 1951C", rating: "1400", hint: "Sort, then count the price increases" },
          { title: "Grouping Increases", url: "https://codeforces.com/problemset/problem/1919/C", platform: "Codeforces", ref: "CF 1919C", rating: "1400", hint: "Keep the two last elements" },
          { title: "Matching Arrays", url: "https://codeforces.com/problemset/problem/1896/C", platform: "Codeforces", ref: "CF 1896C", rating: "1400", hint: "Match the largest with the smallest" },
          { title: "Two Movies", url: "https://codeforces.com/problemset/problem/1989/C", platform: "Codeforces", ref: "CF 1989C", rating: "1400", hint: "Give free points to the weaker movie" },
          { title: "Heavy Intervals", url: "https://codeforces.com/problemset/problem/1909/C", platform: "Codeforces", ref: "CF 1909C", rating: "1400", hint: "Pair brackets, sort lengths against costs" },
          { title: "Largest Subsequence", url: "https://codeforces.com/problemset/problem/1905/C", platform: "Codeforces", ref: "CF 1905C", rating: "1400", hint: "Reverse the largest subsequence" },
          { title: "Absolute Sorting", url: "https://codeforces.com/problemset/problem/1772/D", platform: "Codeforces", ref: "CF 1772D", rating: "1400", hint: "Every neighbour pair limits x to a range" },
          { title: "Photoshoot for Gorillas", url: "https://codeforces.com/problemset/problem/2000/E", platform: "Codeforces", ref: "CF 2000E", rating: "1400", hint: "Put the tallest on the most covered cells" },
          { title: "Smilo and Monsters", url: "https://codeforces.com/problemset/problem/1891/C", platform: "Codeforces", ref: "CF 1891C", rating: "1500", hint: "Charge up to half, then finish the largest" },
          { title: "Price Maximization", url: "https://codeforces.com/problemset/problem/1690/E", platform: "Codeforces", ref: "CF 1690E", rating: "1500", hint: "Pair the remainders" },
          { title: "Factorials and Powers of Two", url: "https://codeforces.com/problemset/problem/1646/C", platform: "Codeforces", ref: "CF 1646C", rating: "1500", hint: "Try every set of factorials, count bits for the rest" },
          { title: "Min Max Sort", url: "https://codeforces.com/problemset/problem/1792/C", platform: "Codeforces", ref: "CF 1792C", rating: "1500", hint: "Find the longest middle part already in order" },
          { title: "Backspace", url: "https://codeforces.com/problemset/problem/1553/D", platform: "Codeforces", ref: "CF 1553D", rating: "1500", hint: "Match from the back" },
          { title: "Card Game", url: "https://codeforces.com/problemset/problem/1882/C", platform: "Codeforces", ref: "CF 1882C", rating: "1500", hint: "Everything before the first good choice is free" },
          { title: "Milena and Admirer", url: "https://codeforces.com/problemset/problem/1898/B", platform: "Codeforces", ref: "CF 1898B", rating: "1500", hint: "Split from right to left" },
          { title: "Did We Get Everything Covered?", url: "https://codeforces.com/problemset/problem/1924/A", platform: "Codeforces", ref: "CF 1924A", rating: "1500", hint: "Cut into blocks that contain all letters" },
          { title: "Alternating String", url: "https://codeforces.com/problemset/problem/2008/E", platform: "Codeforces", ref: "CF 2008E", rating: "1500", hint: "Prefix and suffix counts around one deletion" },
          { title: "Phoenix and Distribution", url: "https://codeforces.com/problemset/problem/1348/C", platform: "Codeforces", ref: "CF 1348C", rating: "1600", hint: "Compare the smallest letters first" },
          { title: "Least Prefix Sum", url: "https://codeforces.com/problemset/problem/1779/C", platform: "Codeforces", ref: "CF 1779C", rating: "1600", hint: "The regret heap above" },
          { title: "Doremy's IQ", url: "https://codeforces.com/problemset/problem/1707/A", platform: "Codeforces", ref: "CF 1707A", rating: "1600", hint: "Decide from the last day backwards" },
          { title: "Tree Infection", url: "https://codeforces.com/problemset/problem/1665/C", platform: "Codeforces", ref: "CF 1665C", rating: "1600", hint: "Infect level by level, then help the largest" },
          { title: "PriceFixed", url: "https://codeforces.com/problemset/problem/1539/D", platform: "Codeforces", ref: "CF 1539D", rating: "1600", hint: "Sort by discount limit, two pointers" },
          { title: "Balanced Stone Heaps", url: "https://codeforces.com/problemset/problem/1623/C", platform: "Codeforces", ref: "CF 1623C", rating: "1600", hint: "Binary search + greedy from the right" },
          { title: "Set or Decrease", url: "https://codeforces.com/problemset/problem/1622/C", platform: "Codeforces", ref: "CF 1622C", rating: "1600", hint: "Fix the number of copies" },
          { title: "Zero-Sum Prefixes", url: "https://codeforces.com/problemset/problem/1748/C", platform: "Codeforces", ref: "CF 1748C", rating: "1600", hint: "Best prefix value between two zeros" },
          { title: "Job Interview", url: "https://codeforces.com/problemset/problem/1976/C", platform: "Codeforces", ref: "CF 1976C", rating: "1600", hint: "Precompute what happens when one person leaves" },
          { title: "Say No to Palindromes", url: "https://codeforces.com/problemset/problem/1555/D", platform: "Codeforces", ref: "CF 1555D", rating: "1600", hint: "Only six patterns are possible" },
          { title: "Making Anti-Palindromes", url: "https://codeforces.com/problemset/problem/1822/E", platform: "Codeforces", ref: "CF 1822E", rating: "1600", hint: "Swap pairs with different letters" },
          { title: "Kolya and Movie Theatre", url: "https://codeforces.com/problemset/problem/1862/E", platform: "Codeforces", ref: "CF 1862E", rating: "1600", hint: "Heap of the best films so far" },
          { title: "Elections", url: "https://codeforces.com/problemset/problem/1978/D", platform: "Codeforces", ref: "CF 1978D", rating: "1600", hint: "Merge everyone before you" },
          { title: "Water the Trees", url: "https://codeforces.com/problemset/problem/1661/C", platform: "Codeforces", ref: "CF 1661C", rating: "1700", hint: "Only two possible targets" },
          { title: "Doremy's Connecting Plan", url: "https://codeforces.com/problemset/problem/1889/B", platform: "Codeforces", ref: "CF 1889B", rating: "1700", hint: "Sort by the cost per index" },
          { title: "Traps", url: "https://codeforces.com/problemset/problem/1684/D", platform: "Codeforces", ref: "CF 1684D", rating: "1700", hint: "Sort by a + position" },
          { title: "Neutral Tonality", url: "https://codeforces.com/problemset/problem/1893/B", platform: "Codeforces", ref: "CF 1893B", rating: "1700", hint: "Merge in decreasing order" },
          { title: "Beautiful Array", url: "https://codeforces.com/problemset/problem/1986/E", platform: "Codeforces", ref: "CF 1986E", rating: "1700", hint: "Group by remainder, pair neighbours" },
          { title: "Boris and His Amazing Haircut", url: "https://codeforces.com/problemset/problem/1779/D", platform: "Codeforces", ref: "CF 1779D", rating: "1700", hint: "Monotonic stack" },
          { title: "Monsters And Spells", url: "https://codeforces.com/problemset/problem/1626/C", platform: "Codeforces", ref: "CF 1626C", rating: "1700", hint: "Merge overlapping charge intervals" },
          { title: "Helping the Nature", url: "https://codeforces.com/problemset/problem/1700/C", platform: "Codeforces", ref: "CF 1700C", rating: "1700", hint: "Look at the differences" },
          { title: "Yet Another Monster Fight", url: "https://codeforces.com/problemset/problem/1901/D", platform: "Codeforces", ref: "CF 1901D", rating: "1700", hint: "Best starting point with prefix and suffix maxima" },
          { title: "Lexicographically Largest", url: "https://codeforces.com/problemset/problem/1930/C", platform: "Codeforces", ref: "CF 1930C", rating: "1700", hint: "Make a + position distinct" },
          { title: "Slime Escape", url: "https://codeforces.com/problemset/problem/1734/D", platform: "Codeforces", ref: "CF 1734D", rating: "1800", hint: "Go to the side that costs the least health" },
          { title: "Set To Max (Hard Version)", url: "https://codeforces.com/problemset/problem/1904/D2", platform: "Codeforces", ref: "CF 1904D2", rating: "1800", hint: "Nearest larger or blocking element" },
          { title: "Prefix Purchase", url: "https://codeforces.com/problemset/problem/1870/D", platform: "Codeforces", ref: "CF 1870D", rating: "1800", hint: "Suffix minimum, then spend the rest" },
          { title: "Messenger in MAC", url: "https://codeforces.com/problemset/problem/1935/C", platform: "Codeforces", ref: "CF 1935C", rating: "1800", hint: "Sort by b, heap on a" },
          { title: "Squaring", url: "https://codeforces.com/problemset/problem/1995/C", platform: "Codeforces", ref: "CF 1995C", rating: "1800", hint: "Compare exponents instead of values" },
          { title: "Rating System", url: "https://codeforces.com/problemset/problem/1845/D", platform: "Codeforces", ref: "CF 1845D", rating: "1800", hint: "Largest drop in the prefix sums" },
          { title: "Black Cells", url: "https://codeforces.com/problemset/problem/1821/D", platform: "Codeforces", ref: "CF 1821D", rating: "1900", hint: "Take whole segments, then give back the short ones" },
          { title: "Shop Game", url: "https://codeforces.com/problemset/problem/1969/D", platform: "Codeforces", ref: "CF 1969D", rating: "1900", hint: "Sort by b, give away the k most expensive" },
        ],
      },
      {
        title: "Constructive Algorithms",
        notes: "/cp/core-techniques/constructive-algorithms/",
        problems: [
          { title: "Set Construction", url: "https://codeforces.com/problemset/problem/1761/C", platform: "Codeforces", ref: "CF 1761C", rating: "1400", hint: "Give every set its own element" },
          { title: "Almost All Multiples", url: "https://codeforces.com/problemset/problem/1758/C", platform: "Codeforces", ref: "CF 1758C", rating: "1400", hint: "Swap along a chain of multiples" },
          { title: "Row Major", url: "https://codeforces.com/problemset/problem/1844/D", platform: "Codeforces", ref: "CF 1844D", rating: "1400", hint: "Smallest number that does not divide n" },
          { title: "No Prime Differences", url: "https://codeforces.com/problemset/problem/1838/C", platform: "Codeforces", ref: "CF 1838C", rating: "1400", hint: "Reorder the rows" },
          { title: "Klever Permutation", url: "https://codeforces.com/problemset/problem/1927/E", platform: "Codeforces", ref: "CF 1927E", rating: "1400", hint: "Alternate from both ends" },
          { title: "Dual (Easy Version)", url: "https://codeforces.com/problemset/problem/1854/A1", platform: "Codeforces", ref: "CF 1854A1", rating: "1400", hint: "Make all signs equal, then prefix sums" },
          { title: "Complementary XOR", url: "https://codeforces.com/problemset/problem/1750/C", platform: "Codeforces", ref: "CF 1750C", rating: "1400", hint: "What must hold, then clear step by step" },
          { title: "Phase Shift", url: "https://codeforces.com/problemset/problem/1735/C", platform: "Codeforces", ref: "CF 1735C", rating: "1400", hint: "Smallest letter that closes no short cycle" },
          { title: "Not Assigning", url: "https://codeforces.com/problemset/problem/1627/C", platform: "Codeforces", ref: "CF 1627C", rating: "1400", hint: "Only a path works; alternate 2 and an odd prime" },
          { title: "Bricks and Bags", url: "https://codeforces.com/problemset/problem/1740/C", platform: "Codeforces", ref: "CF 1740C", rating: "1400", hint: "Try every split with the extremes" },
          { title: "Add, Divide and Floor", url: "https://codeforces.com/problemset/problem/1901/C", platform: "Codeforces", ref: "CF 1901C", rating: "1400", hint: "Halve the range with a smart x" },
          { title: "LR-remainders", url: "https://codeforces.com/problemset/problem/1932/C", platform: "Codeforces", ref: "CF 1932C", rating: "1400", hint: "Process the commands backwards" },
          { title: "Ingenuity-2", url: "https://codeforces.com/problemset/problem/1974/D", platform: "Codeforces", ref: "CF 1974D", rating: "1400", hint: "Split every direction evenly by parity" },
          { title: "Two-Colored Dominoes", url: "https://codeforces.com/problemset/problem/1863/D", platform: "Codeforces", ref: "CF 1863D", rating: "1400", hint: "Alternate colours per row and column" },
          { title: "Even-Odd XOR", url: "https://codeforces.com/problemset/problem/1722/G", platform: "Codeforces", ref: "CF 1722G", rating: "1500", hint: "Fix the last values to repair the XOR" },
          { title: "Coloring", url: "https://codeforces.com/problemset/problem/1774/B", platform: "Codeforces", ref: "CF 1774B", rating: "1500", hint: "Fill positions with gap k" },
          { title: "Sum on Subarrays", url: "https://codeforces.com/problemset/problem/1809/C", platform: "Codeforces", ref: "CF 1809C", rating: "1500", hint: "One large value to hit the count" },
          { title: "Make Nonzero Sum (hard version)", url: "https://codeforces.com/problemset/problem/1753/A2", platform: "Codeforces", ref: "CF 1753A2", rating: "1500", hint: "Pair the elements, fix each pair" },
          { title: "And Matching", url: "https://codeforces.com/problemset/problem/1630/A", platform: "Codeforces", ref: "CF 1630A", rating: "1500", hint: "Pair each number with its complement" },
          { title: "Playoff", url: "https://codeforces.com/problemset/problem/1767/D", platform: "Codeforces", ref: "CF 1767D", rating: "1500", hint: "Count the forced wins and losses" },
          { title: "ABBC or BACB", url: "https://codeforces.com/problemset/problem/1873/G", platform: "Codeforces", ref: "CF 1873G", rating: "1500", hint: "Only the shortest block of A is lost" },
          { title: "Special Permutation", url: "https://codeforces.com/problemset/problem/1352/G", platform: "Codeforces", ref: "CF 1352G", rating: "1600", hint: "Odd numbers, a small bridge, even numbers" },
          { title: "Balance the Bits", url: "https://codeforces.com/problemset/problem/1503/A", platform: "Codeforces", ref: "CF 1503A", rating: "1600", hint: "The example above" },
          { title: "k-LCM (hard version)", url: "https://codeforces.com/problemset/problem/1497/C2", platform: "Codeforces", ref: "CF 1497C2", rating: "1600", hint: "Fill with 1s, solve k = 3" },
          { title: "Vupsen, Pupsen and 0", url: "https://codeforces.com/problemset/problem/1582/D", platform: "Codeforces", ref: "CF 1582D", rating: "1600", hint: "Pair elements, special case for three" },
          { title: "Permutation by Sum", url: "https://codeforces.com/problemset/problem/1512/E", platform: "Codeforces", ref: "CF 1512E", rating: "1600", hint: "Take the largest value that still fits" },
          { title: "Secret Santa", url: "https://codeforces.com/problemset/problem/1530/D", platform: "Codeforces", ref: "CF 1530D", rating: "1600", hint: "Give wishes first, then repair self-loops" },
          { title: "Nene's Magical Matrix", url: "https://codeforces.com/problemset/problem/1956/C", platform: "Codeforces", ref: "CF 1956C", rating: "1600", hint: "Fill rows and columns in decreasing order" },
          { title: "Cells Arrangement", url: "https://codeforces.com/problemset/problem/1968/E", platform: "Codeforces", ref: "CF 1968E", rating: "1600", hint: "Corner cells and the diagonal" },
          { title: "Shocking Arrangement", url: "https://codeforces.com/problemset/problem/1798/D", platform: "Codeforces", ref: "CF 1798D", rating: "1600", hint: "Keep every prefix sum small" },
          { title: "Equal Frequencies", url: "https://codeforces.com/problemset/problem/1781/C", platform: "Codeforces", ref: "CF 1781C", rating: "1600", hint: "Try every number of distinct letters" },
          { title: "Alex's whims", url: "https://codeforces.com/problemset/problem/1899/F", platform: "Codeforces", ref: "CF 1899F", rating: "1600", hint: "A path with one movable leaf" },
          { title: "The Third Problem", url: "https://codeforces.com/problemset/problem/1699/C", platform: "Codeforces", ref: "CF 1699C", rating: "1700", hint: "Which positions are free for each value?" },
          { title: "Ones and Twos", url: "https://codeforces.com/problemset/problem/1896/D", platform: "Codeforces", ref: "CF 1896D", rating: "1700", hint: "Sums with the same parity are reachable" },
          { title: "Mathematical Problem", url: "https://codeforces.com/problemset/problem/1916/D", platform: "Codeforces", ref: "CF 1916D", rating: "1700", hint: "Known squares plus zeros" },
          { title: "Lucky Permutation", url: "https://codeforces.com/problemset/problem/1768/D", platform: "Codeforces", ref: "CF 1768D", rating: "1800", hint: "Count the cycles of the permutation" },
          { title: "Diane", url: "https://codeforces.com/problemset/problem/1554/D", platform: "Codeforces", ref: "CF 1554D", rating: "1800", hint: "Two blocks whose lengths differ by one" },
          { title: "Range = √Sum", url: "https://codeforces.com/problemset/problem/1758/D", platform: "Codeforces", ref: "CF 1758D", rating: "1800", hint: "Symmetric values around the average" },
          { title: "Missing Subsequence Sum", url: "https://codeforces.com/problemset/problem/1965/B", platform: "Codeforces", ref: "CF 1965B", rating: "1800", hint: "Powers of two around k" },
          { title: "Array Differentiation", url: "https://codeforces.com/problemset/problem/1552/D", platform: "Codeforces", ref: "CF 1552D", rating: "1800", hint: "Is there a signed subset with sum 0?" },
          { title: "Mikasa", url: "https://codeforces.com/problemset/problem/1554/C", platform: "Codeforces", ref: "CF 1554C", rating: "1800", hint: "Build the answer from the highest bit" },
          { title: "Increasing Subsequences", url: "https://codeforces.com/problemset/problem/1922/E", platform: "Codeforces", ref: "CF 1922E", rating: "1800", hint: "Follow the binary digits of X" },
          { title: "Prime XOR Coloring", url: "https://codeforces.com/problemset/problem/1991/D", platform: "Codeforces", ref: "CF 1991D", rating: "1900", hint: "Four colours, by remainder mod 4" },
          { title: "Dual (Hard Version)", url: "https://codeforces.com/problemset/problem/1854/A2", platform: "Codeforces", ref: "CF 1854A2", rating: "1900", hint: "Two strategies, take the shorter one" },
        ],
      },
      {
        title: "Two Pointers in Contests",
        notes: "/cp/core-techniques/two-pointers/",
        problems: [
          { title: "Ternary String", url: "https://codeforces.com/problemset/problem/1354/B", platform: "Codeforces", ref: "CF 1354B", rating: "1200", hint: "Shortest window with all three digits" },
          { title: "Books", url: "https://codeforces.com/problemset/problem/279/B", platform: "Codeforces", ref: "CF 279B", rating: "1400", hint: "Longest window with a bounded sum" },
          { title: "2^Sort", url: "https://codeforces.com/problemset/problem/1692/G", platform: "Codeforces", ref: "CF 1692G", rating: "1400", hint: "Longest run where a neighbour is large enough" },
          { title: "Inaccurate Subsequence Search", url: "https://codeforces.com/problemset/problem/1955/D", platform: "Codeforces", ref: "CF 1955D", rating: "1400", hint: "Sliding window with a multiset count" },
          { title: "awoo's Favorite Problem", url: "https://codeforces.com/problemset/problem/1697/C", platform: "Codeforces", ref: "CF 1697C", rating: "1400", hint: "Match letters while skipping one kind" },
          { title: "Have Your Cake and Eat It Too", url: "https://codeforces.com/problemset/problem/1983/C", platform: "Codeforces", ref: "CF 1983C", rating: "1400", hint: "Try all six orders, cut greedily" },
          { title: "Dominant Character", url: "https://codeforces.com/problemset/problem/1605/C", platform: "Codeforces", ref: "CF 1605C", rating: "1400", hint: "Only short windows matter" },
          { title: "Maximum Product Strikes Back", url: "https://codeforces.com/problemset/problem/1660/D", platform: "Codeforces", ref: "CF 1660D", rating: "1600", hint: "Split at zeros, trim to an even count of negatives" },
          { title: "Quiz Master", url: "https://codeforces.com/problemset/problem/1777/C", platform: "Codeforces", ref: "CF 1777C", rating: "1700", hint: "The example above" },
          { title: "Long Inversions", url: "https://codeforces.com/problemset/problem/1955/E", platform: "Codeforces", ref: "CF 1955E", rating: "1700", hint: "Try every k, sliding flips" },
          { title: "Ira and Flamenco", url: "https://codeforces.com/problemset/problem/1833/F", platform: "Codeforces", ref: "CF 1833F", rating: "1700", hint: "Sort, window over distinct values, product mod p" },
          { title: "Watch the Videos", url: "https://codeforces.com/problemset/problem/1765/D", platform: "Codeforces", ref: "CF 1765D", rating: "1700", hint: "Sort, pair small with large" },
          { title: "Running Miles", url: "https://codeforces.com/problemset/problem/1826/D", platform: "Codeforces", ref: "CF 1826D", rating: "1700", hint: "Fix the middle, best prefix and suffix" },
          { title: "ATM and Students", url: "https://codeforces.com/problemset/problem/1611/F", platform: "Codeforces", ref: "CF 1611F", rating: "1800", hint: "Longest window whose running sum stays ≥ 0" },
          { title: "Moscow Gorillas", url: "https://codeforces.com/problemset/problem/1793/D", platform: "Codeforces", ref: "CF 1793D", rating: "1800", hint: "Count segments by the positions of 1, 2, 3, …" },
          { title: "Dances (Hard Version)", url: "https://codeforces.com/problemset/problem/1883/G2", platform: "Codeforces", ref: "CF 1883G2", rating: "1900", hint: "Match two sorted arrays" },
          { title: "The Best Vacation", url: "https://codeforces.com/problemset/problem/1358/D", platform: "Codeforces", ref: "CF 1358D", rating: "1900", hint: "Window over months, then days" },
        ],
      },
      {
        title: "Interactive Problems",
        notes: "/cp/core-techniques/interactive-problems/",
        problems: [
          { title: "Interview", url: "https://codeforces.com/problemset/problem/1807/E", platform: "Codeforces", ref: "CF 1807E", rating: "1300", hint: "Binary search on sums" },
          { title: "Guess The Tree", url: "https://codeforces.com/problemset/problem/2001/C", platform: "Codeforces", ref: "CF 2001C", rating: "1500", hint: "Walk towards the parent with binary search" },
          { title: "Guess the K-th Zero (Easy)", url: "https://codeforces.com/problemset/problem/1520/F1", platform: "Codeforces", ref: "CF 1520F1", rating: "1600", hint: "Binary search on a prefix count" },
          { title: "Fixed Point Guessing", url: "https://codeforces.com/problemset/problem/1698/D", platform: "Codeforces", ref: "CF 1698D", rating: "1600", hint: "The example above" },
          { title: "Searching Local Minimum", url: "https://codeforces.com/problemset/problem/1479/A", platform: "Codeforces", ref: "CF 1479A", rating: "1700", hint: "Binary search for a local minimum" },
          { title: "RPD and Rap Sheet (Easy Version)", url: "https://codeforces.com/problemset/problem/1543/D1", platform: "Codeforces", ref: "CF 1543D1", rating: "1700", hint: "XOR out the earlier questions" },
          { title: "3-Coloring", url: "https://codeforces.com/problemset/problem/1503/B", platform: "Codeforces", ref: "CF 1503B", rating: "1700", hint: "Two parities, keep one colour ready" },
          { title: "Find a Mine", url: "https://codeforces.com/problemset/problem/1934/C", platform: "Codeforces", ref: "CF 1934C", rating: "1700", hint: "Diagonals from the distances to corners" },
          { title: "Tournament Countdown", url: "https://codeforces.com/problemset/problem/1713/D", platform: "Codeforces", ref: "CF 1713D", rating: "1800", hint: "Remove three of four players with two questions" },
          { title: "Take a Guess", url: "https://codeforces.com/problemset/problem/1556/D", platform: "Codeforces", ref: "CF 1556D", rating: "1800", hint: "a + b = (a and b) + (a or b)" },
          { title: "Guess the Cycle Size", url: "https://codeforces.com/problemset/problem/1729/E", platform: "Codeforces", ref: "CF 1729E", rating: "1800", hint: "Ask both directions and wait for different answers" },
          { title: "Rudolph and Mimic", url: "https://codeforces.com/problemset/problem/1846/F", platform: "Codeforces", ref: "CF 1846F", rating: "1800", hint: "Find what changed, then isolate it" },
          { title: "Guessing the Greatest (hard version)", url: "https://codeforces.com/problemset/problem/1486/C2", platform: "Codeforces", ref: "CF 1486C2", rating: "1900", hint: "Find the side first, then binary search" },
          { title: "Bitwise Queries (Easy Version)", url: "https://codeforces.com/problemset/problem/1451/E1", platform: "Codeforces", ref: "CF 1451E1", rating: "2000", hint: "XOR from AND and OR of three elements" },
        ],
      },
      {
        title: "Tree DP and Rerooting",
        notes: "/cp/core-techniques/tree-dp-and-rerooting/",
        problems: [
          { title: "White-Black Balanced Subtrees", url: "https://codeforces.com/problemset/problem/1676/G", platform: "Codeforces", ref: "CF 1676G", rating: "1300", hint: "Subtree balance" },
          { title: "Distance Sums 2", url: "https://atcoder.jp/contests/abc220/tasks/abc220_f", platform: "AtCoder", ref: "AC ABC220 F", rating: "~1304", hint: "The example above" },
          { title: "Maximize the Root", url: "https://codeforces.com/problemset/problem/1997/D", platform: "Codeforces", ref: "CF 1997D", rating: "1500", hint: "Minimum of the subtree limits the value" },
          { title: "Weights Assignment For Tree Edges", url: "https://codeforces.com/problemset/problem/1611/D", platform: "Codeforces", ref: "CF 1611D", rating: "1500", hint: "Order fixes the distances" },
          { title: "Parsa's Humongous Tree", url: "https://codeforces.com/problemset/problem/1528/A", platform: "Codeforces", ref: "CF 1528A", rating: "1600", hint: "Two choices per vertex" },
          { title: "Infected Tree", url: "https://codeforces.com/problemset/problem/1689/C", platform: "Codeforces", ref: "CF 1689C", rating: "1600", hint: "Save one child, lose the other" },
          { title: "Tree Cutting", url: "https://codeforces.com/problemset/problem/1946/C", platform: "Codeforces", ref: "CF 1946C", rating: "1600", hint: "Binary search + cut greedily from the leaves" },
          { title: "Fake Plastic Trees", url: "https://codeforces.com/problemset/problem/1693/B", platform: "Codeforces", ref: "CF 1693B", rating: "1700", hint: "Greedy from the leaves" },
          { title: "Gardening Friends", url: "https://codeforces.com/problemset/problem/1822/F", platform: "Codeforces", ref: "CF 1822F", rating: "1700", hint: "Two farthest distances per vertex" },
          { title: "Bakry and Partitioning", url: "https://codeforces.com/problemset/problem/1592/C", platform: "Codeforces", ref: "CF 1592C", rating: "1700", hint: "Cut subtrees whose XOR equals the total" },
          { title: "Paint the Tree", url: "https://codeforces.com/problemset/problem/1975/D", platform: "Codeforces", ref: "CF 1975D", rating: "1700", hint: "Meet first, then tour the tree" },
          { title: "Maximum White Subtree", url: "https://codeforces.com/problemset/problem/1324/F", platform: "Codeforces", ref: "CF 1324F", rating: "1800", hint: "Rerooting with subtraction or max" },
          { title: "Vlad and Unfinished Business", url: "https://codeforces.com/problemset/problem/1675/F", platform: "Codeforces", ref: "CF 1675F", rating: "1800", hint: "Every needed edge twice, minus the last path" },
          { title: "Hanging Hearts", url: "https://codeforces.com/problemset/problem/1740/E", platform: "Codeforces", ref: "CF 1740E", rating: "1800", hint: "Longest chain or sum of the children" },
          { title: "Ksyusha and Chinchilla", url: "https://codeforces.com/problemset/problem/1833/G", platform: "Codeforces", ref: "CF 1833G", rating: "1800", hint: "Cut subtrees of size 3" },
          { title: "A Wide, Wide Graph", url: "https://codeforces.com/problemset/problem/1805/D", platform: "Codeforces", ref: "CF 1805D", rating: "1800", hint: "Distances to both ends of a diameter" },
          { title: "Reset K Edges", url: "https://codeforces.com/problemset/problem/1739/D", platform: "Codeforces", ref: "CF 1739D", rating: "1900", hint: "Binary search + cut the deepest subtrees" },
        ],
      },
      {
        title: "Digit DP in Contests",
        notes: "/cp/core-techniques/digit-dp/",
        problems: [
          { title: "Almost Everywhere Zero", url: "https://atcoder.jp/contests/abc154/tasks/abc154_e", platform: "AtCoder", ref: "AC ABC154 E", rating: "~1298", hint: "Exactly K non-zero digits" },
          { title: "Digit Sum Divisible", url: "https://atcoder.jp/contests/abc336/tasks/abc336_e", platform: "AtCoder", ref: "AC ABC336 E", rating: "~1538", hint: "Fix the digit sum, keep the remainder" },
          { title: "Classy Numbers", url: "https://codeforces.com/problemset/problem/1036/C", platform: "Codeforces", ref: "CF 1036C", rating: "1900", hint: "The example above" },
        ],
      },
    ],
  },
  {
    title: "Algebra",
    topics: [
      {
        title: "Fundamentals",
        topics: [
          {
            title: "Binary Exponentiation",
            notes: "/cp/algebra/fundamentals/binary-exponentiation/",
            problems: [
              { title: "Special Numbers", url: "https://codeforces.com/problemset/problem/1594/B", platform: "Codeforces", ref: "CF 1594B", rating: "1100", hint: "Read the bits of k as powers of n" },
              { title: "Jzzhu and Sequences", url: "https://codeforces.com/problemset/problem/450/B", platform: "Codeforces", ref: "CF 450B", rating: "1300", hint: "Linear recurrence, 2×2 matrix (or the cycle of 6)" },
              { title: "Integer Sequence Fair", url: "https://atcoder.jp/contests/abc228/tasks/abc228_e", platform: "AtCoder", ref: "AC ABC228 E", rating: "~1579", hint: "a^(b^c): reduce the exponent mod p - 1" },
              { title: "Iterated Linear Function", url: "https://codeforces.com/problemset/problem/678/D", platform: "Codeforces", ref: "CF 678D", rating: "1700", hint: "Power of a linear function" },
              { title: "Magic Gems", url: "https://codeforces.com/problemset/problem/1117/D", platform: "Codeforces", ref: "CF 1117D", rating: "2100", hint: "Linear recurrence, matrix" },
            ],
          },
          {
            title: "Euclidean algorithm for computing the greatest common divisor",
            notes: "/cp/algebra/fundamentals/euclidean-algorithm-for-computing-the-greatest-common-divisor/",
            problems: [
              { title: "All are Same", url: "https://codeforces.com/problemset/problem/1593/D1", platform: "Codeforces", ref: "CF 1593D1", rating: "1100", hint: "gcd of differences" },
              { title: "GCD on Blackboard", url: "https://atcoder.jp/contests/abc125/tasks/abc125_c", platform: "AtCoder", ref: "AC ABC125 C", rating: "~1197", hint: "Prefix and suffix gcds" },
              { title: "Bash's Big Day", url: "https://codeforces.com/problemset/problem/757/B", platform: "Codeforces", ref: "CF 757B", rating: "1400", hint: "Count multiples" },
              { title: "Row GCD", url: "https://codeforces.com/problemset/problem/1458/A", platform: "Codeforces", ref: "CF 1458A", rating: "1600", hint: "gcd(a_i + x) via differences" },
              { title: "Orac and LCM", url: "https://codeforces.com/problemset/problem/1349/A", platform: "Codeforces", ref: "CF 1349A", rating: "1600", hint: "gcd of pairwise lcms" },
              { title: "Candy Store", url: "https://codeforces.com/problemset/problem/1798/C", platform: "Codeforces", ref: "CF 1798C", rating: "1700", hint: "Extend a block while lcm divides gcd" },
              { title: "CGCDSSQ", url: "https://codeforces.com/problemset/problem/475/D", platform: "Codeforces", ref: "CF 475D", rating: "2000", hint: "Count subarrays by gcd" },
              { title: "The Number of Pairs", url: "https://codeforces.com/problemset/problem/1499/D", platform: "Codeforces", ref: "CF 1499D", rating: "2100", hint: "gcd/lcm parametrisation" },
            ],
          },
          {
            title: "Extended Euclidean Algorithm",
            notes: "/cp/algebra/fundamentals/extended-euclidean-algorithm/",
            problems: [
              { title: "Throne", url: "https://atcoder.jp/contests/abc186/tasks/abc186_e", platform: "AtCoder", ref: "AC ABC186 E", rating: "~1461", hint: "solve a linear congruence" },
              { title: "S = 1", url: "https://atcoder.jp/contests/abc340/tasks/abc340_f", platform: "AtCoder", ref: "AC ABC340 F", rating: "~1516", hint: "find integers with a given cross product" },
              { title: "Line", url: "https://codeforces.com/problemset/problem/7/C", platform: "Codeforces", ref: "CF 7C", rating: "1800", hint: "find any integer point on Ax + By + C = 0" },
              { title: "The Football Season", url: "https://codeforces.com/problemset/problem/1244/C", platform: "Codeforces", ref: "CF 1244C", rating: "2000", hint: "wx + dy = p with constraints" },
            ],
          },
          {
            title: "Linear Diophantine Equations",
            notes: "/cp/algebra/fundamentals/linear-diophantine-equations/",
            problems: [
              { title: "Ebony and Ivory", url: "https://codeforces.com/problemset/problem/633/A", platform: "Codeforces", ref: "CF 633A", rating: "1100" },
              { title: "S = 1", url: "https://atcoder.jp/contests/abc340/tasks/abc340_f", platform: "AtCoder", ref: "AC ABC340 F", rating: "~1516", hint: "one equation ax + by = c in disguise" },
              { title: "Line", url: "https://codeforces.com/problemset/problem/7/C", platform: "Codeforces", ref: "CF 7C", rating: "1800" },
              { title: "Oversleeping", url: "https://atcoder.jp/contests/abc193/tasks/abc193_e", platform: "AtCoder", ref: "AC ABC193 E", rating: "~1948", hint: "two periodic events that must meet" },
              { title: "The Football Season", url: "https://codeforces.com/problemset/problem/1244/C", platform: "Codeforces", ref: "CF 1244C", rating: "2000" },
            ],
          },
          {
            title: "Fibonacci Numbers",
            notes: "/cp/algebra/fundamentals/fibonacci-numbers/",
            problems: [
              { title: "Typical Stairs", url: "https://atcoder.jp/contests/abc129/tasks/abc129_c", platform: "AtCoder", ref: "AC ABC129 C", rating: "~796", hint: "Fibonacci-style counting with blocked steps" },
              { title: "Climbing Stairs", url: "https://leetcode.com/problems/climbing-stairs/", platform: "LeetCode", ref: "LC 70", rating: "Easy" },
              { title: "Fibonacci Numbers", url: "https://cses.fi/problemset/task/1722", platform: "CSES", ref: "CSES 1722", hint: "Fast doubling / matrix" },
              { title: "Jzzhu and Sequences", url: "https://codeforces.com/problemset/problem/450/B", platform: "Codeforces", ref: "CF 450B", rating: "1300", hint: "Linear recurrence like Fibonacci" },
              { title: "Fibonacci String", url: "https://atcoder.jp/contests/abc450/tasks/abc450_e", platform: "AtCoder", ref: "AC ABC450 E", rating: "~1352", hint: "Fibonacci string: count letters in a prefix" },
            ],
          },
        ],
      },
      {
        title: "Prime numbers",
        topics: [
          {
            title: "Sieve of Eratosthenes",
            notes: "/cp/algebra/prime-numbers/sieve-of-eratosthenes/",
            problems: [
              { title: "Coprime", url: "https://atcoder.jp/contests/abc177/tasks/abc177_e", platform: "AtCoder", ref: "AC ABC177 E", rating: "~1057", hint: "SPF / harmonic sieve" },
              { title: "Orac and Models", url: "https://codeforces.com/problemset/problem/1350/B", platform: "Codeforces", ref: "CF 1350B", rating: "1400", hint: "Harmonic DP over multiples" },
              { title: "LCM Sequence", url: "https://atcoder.jp/contests/abc412/tasks/abc412_e", platform: "AtCoder", ref: "AC ABC412 E", rating: "~1496", hint: "Segmented sieve" },
              { title: "Soldier and Number Game", url: "https://codeforces.com/problemset/problem/546/D", platform: "Codeforces", ref: "CF 546D", rating: "1700", hint: "Count prime factors + prefix sums" },
              { title: "Bear and Prime Numbers", url: "https://codeforces.com/problemset/problem/385/C", platform: "Codeforces", ref: "CF 385C", rating: "1700", hint: "Harmonic sieve + prefix sums" },
              { title: "Two Divisors", url: "https://codeforces.com/problemset/problem/1366/D", platform: "Codeforces", ref: "CF 1366D", rating: "2000", hint: "SPF" },
            ],
          },
          {
            title: "Linear Sieve",
            notes: "/cp/algebra/prime-numbers/linear-sieve/",
            problems: [
              { title: "Easy Number Challenge", url: "https://codeforces.com/problemset/problem/236/B", platform: "Codeforces", ref: "CF 236B", rating: "1300", hint: "divisor counts for every number up to a limit" },
              { title: "Same GCDs", url: "https://codeforces.com/problemset/problem/1295/D", platform: "Codeforces", ref: "CF 1295D", rating: "1800", hint: "φ" },
              { title: "Two Divisors", url: "https://codeforces.com/problemset/problem/1366/D", platform: "Codeforces", ref: "CF 1366D", rating: "2000" },
            ],
          },
          {
            title: "Primality tests",
            notes: "/cp/algebra/prime-numbers/primality-tests/",
            problems: [
              { title: "T-primes", url: "https://codeforces.com/problemset/problem/230/B", platform: "Codeforces", ref: "CF 230B", rating: "1300", hint: "warm-up: squares of primes" },
              { title: "Divisors", url: "https://codeforces.com/problemset/problem/1033/D", platform: "Codeforces", ref: "CF 1033D", rating: "2000", hint: "primality and roots on large numbers" },
            ],
          },
          {
            title: "Integer factorization",
            notes: "/cp/algebra/prime-numbers/integer-factorization/",
            problems: [
              { title: "Coprime", url: "https://atcoder.jp/contests/abc177/tasks/abc177_e", platform: "AtCoder", ref: "AC ABC177 E", rating: "~1057", hint: "SPF" },
              { title: "Orac and Models", url: "https://codeforces.com/problemset/problem/1350/B", platform: "Codeforces", ref: "CF 1350B", rating: "1400", hint: "DP over multiples" },
              { title: "Product 1 Modulo N", url: "https://codeforces.com/problemset/problem/1514/C", platform: "Codeforces", ref: "CF 1514C", rating: "1600", hint: "Coprimality reasoning" },
              { title: "Hossam and Trainees", url: "https://codeforces.com/problemset/problem/1771/C", platform: "Codeforces", ref: "CF 1771C", rating: "1600", hint: "Does any prime divide two numbers?" },
              { title: "Another Problem About Dividing Numbers", url: "https://codeforces.com/problemset/problem/1538/D", platform: "Codeforces", ref: "CF 1538D", rating: "1700", hint: "Count prime factors" },
              { title: "Divisors", url: "https://codeforces.com/problemset/problem/1033/D", platform: "Codeforces", ref: "CF 1033D", rating: "2000", hint: "Factor using gcds, or Pollard's rho" },
            ],
          },
        ],
      },
      {
        title: "Number-theoretic functions",
        topics: [
          {
            title: "Euler's totient function",
            notes: "/cp/algebra/number-theoretic-functions/eulers-totient-function/",
            problems: [
              { title: "Integer Sequence Fair", url: "https://atcoder.jp/contests/abc228/tasks/abc228_e", platform: "AtCoder", ref: "AC ABC228 E", rating: "~1579", hint: "Exponent reduced with Fermat" },
              { title: "Sum of gcd of Tuples (Hard)", url: "https://atcoder.jp/contests/abc162/tasks/abc162_e", platform: "AtCoder", ref: "AC ABC162 E", rating: "~1662", hint: "Σ gcd over tuples" },
              { title: "Divide Both", url: "https://atcoder.jp/contests/abc206/tasks/abc206_e", platform: "AtCoder", ref: "AC ABC206 E", rating: "~1745", hint: "Count pairs by gcd" },
              { title: "Same GCDs", url: "https://codeforces.com/problemset/problem/1295/D", platform: "Codeforces", ref: "CF 1295D", rating: "1800", hint: "Answer is φ(m / gcd(a, m))" },
              { title: "Multipliers", url: "https://codeforces.com/problemset/problem/615/D", platform: "Codeforces", ref: "CF 615D", rating: "2000", hint: "Exponent mod p - 1" },
            ],
          },
          {
            title: "Number of divisors / sum of divisors",
            notes: "/cp/algebra/number-theoretic-functions/number-of-divisors-sum-of-divisors/",
            problems: [
              { title: "Divisor Analysis", url: "https://cses.fi/problemset/task/2182", platform: "CSES", ref: "CSES 2182" },
              { title: "Common Divisors", url: "https://cses.fi/problemset/task/1081", platform: "CSES", ref: "CSES 1081", hint: "Harmonic counting" },
              { title: "Sum of Divisors", url: "https://cses.fi/problemset/task/1082", platform: "CSES", ref: "CSES 1082", hint: "Division blocks" },
              { title: "Easy Number Challenge", url: "https://codeforces.com/problemset/problem/236/B", platform: "Codeforces", ref: "CF 236B", rating: "1300", hint: "Divisor sieve" },
              { title: "k-th divisor", url: "https://codeforces.com/problemset/problem/762/A", platform: "Codeforces", ref: "CF 762A", rating: "1400", hint: "√n enumeration" },
              { title: "Multipliers", url: "https://codeforces.com/problemset/problem/615/D", platform: "Codeforces", ref: "CF 615D", rating: "2000", hint: "Product of the divisors" },
            ],
          },
        ],
      },
      {
        title: "Modular arithmetic",
        topics: [
          {
            title: "Modular Inverse",
            notes: "/cp/algebra/modular-arithmetic/modular-inverse/",
            problems: [
              { title: "Knight", url: "https://atcoder.jp/contests/abc145/tasks/abc145_d", platform: "AtCoder", ref: "AC ABC145 D", rating: "~1009", hint: "One binomial coefficient with inverses" },
              { title: "Dice Product 3", url: "https://atcoder.jp/contests/abc300/tasks/abc300_e", platform: "AtCoder", ref: "AC ABC300 E", rating: "~1354", hint: "Probability mod p" },
              { title: "Reordering", url: "https://atcoder.jp/contests/abc234/tasks/abc234_f", platform: "AtCoder", ref: "AC ABC234 F", rating: "~1596", hint: "Count rearrangements with factorials and inverses" },
              { title: "Almost Identity Permutations", url: "https://codeforces.com/problemset/problem/888/D", platform: "Codeforces", ref: "CF 888D", rating: "1600", hint: "Small derangements × binomials" },
            ],
          },
          {
            title: "Linear Congruence Equation",
            notes: "/cp/algebra/modular-arithmetic/linear-congruence-equation/",
            problems: [
              { title: "Throne", url: "https://atcoder.jp/contests/abc186/tasks/abc186_e", platform: "AtCoder", ref: "AC ABC186 E", rating: "~1461", hint: "one linear congruence per query" },
              { title: "Line", url: "https://codeforces.com/problemset/problem/7/C", platform: "Codeforces", ref: "CF 7C", rating: "1800", hint: "same machinery" },
            ],
          },
          {
            title: "Chinese Remainder Theorem",
            notes: "/cp/algebra/modular-arithmetic/chinese-remainder-theorem/",
            problems: [
              { title: "Remainders Game", url: "https://codeforces.com/problemset/problem/687/B", platform: "Codeforces", ref: "CF 687B", rating: "1800", hint: "CRT reasoning via lcm" },
              { title: "Oversleeping", url: "https://atcoder.jp/contests/abc193/tasks/abc193_e", platform: "AtCoder", ref: "AC ABC193 E", rating: "~1948", hint: "Two periodic events" },
              { title: "GCD Guess", url: "https://codeforces.com/problemset/problem/1665/D", platform: "Codeforces", ref: "CF 1665D", rating: "2000", hint: "Recover a number from its remainders" },
            ],
          },
          {
            title: "Factorial modulo p",
            notes: "/cp/algebra/modular-arithmetic/factorial-modulo-p/",
            problems: [
              { title: "A Trivial Problem", url: "https://codeforces.com/problemset/problem/633/B", platform: "Codeforces", ref: "CF 633B", rating: "1300", hint: "Legendre with p = 5" },
              { title: "Factorial Trailing Zeroes", url: "https://leetcode.com/problems/factorial-trailing-zeroes/", platform: "LeetCode", ref: "LC 172", rating: "Medium" },
              { title: "Trailing Loves (or L'oeufs?)", url: "https://codeforces.com/problemset/problem/1114/C", platform: "Codeforces", ref: "CF 1114C", rating: "1700", hint: "Legendre in any base" },
              { title: "Tricolor Pyramid", url: "https://atcoder.jp/contests/arc117/tasks/arc117_c", platform: "AtCoder", ref: "AC ARC117 C", rating: "~1768", hint: "C(n, k) mod 3 with Lucas" },
            ],
          },
        ],
      },
      {
        title: "Number systems",
        topics: [
          {
            title: "Balanced Ternary",
            notes: "/cp/algebra/number-systems/balanced-ternary/",
            problems: [
              { title: "Good Numbers (easy version)", url: "https://codeforces.com/problemset/problem/1249/C1", platform: "Codeforces", ref: "CF 1249C1", rating: "1300", hint: "sums of distinct powers of three" },
              { title: "Good Numbers", url: "https://codeforces.com/problemset/problem/1249/C2", platform: "Codeforces", ref: "CF 1249C2", rating: "1500", hint: "base 3, round up the 2s" },
            ],
          },
          {
            title: "Gray code",
            notes: "/cp/algebra/number-systems/gray-code/",
            problems: [
              { title: "Gray Code", url: "https://cses.fi/problemset/task/2205", platform: "CSES", ref: "CSES 2205" },
              { title: "Gray Code", url: "https://leetcode.com/problems/gray-code/", platform: "LeetCode", ref: "LC 89", rating: "Medium" },
              { title: "Minimum One Bit Operations to Make Integers Zero", url: "https://leetcode.com/problems/minimum-one-bit-operations-to-make-integers-zero/", platform: "LeetCode", ref: "LC 1611", rating: "2345", hint: "the answer is grayInverse(n)" },
            ],
          },
        ],
      },
      {
        title: "Miscellaneous",
        topics: [
          {
            title: "Bit manipulation",
            notes: "/cp/algebra/miscellaneous/bit-manipulation/",
            problems: [
              { title: "XOR-distance", url: "https://codeforces.com/problemset/problem/1918/C", platform: "Codeforces", ref: "CF 1918C", rating: "1400", hint: "Move high bits greedily while staying ≤ r" },
              { title: "Vampiric Powers, anyone?", url: "https://codeforces.com/problemset/problem/1847/C", platform: "Codeforces", ref: "CF 1847C", rating: "1400", hint: "Largest XOR of a subarray, few values" },
              { title: "Divan and bitwise operations", url: "https://codeforces.com/problemset/problem/1614/C", platform: "Codeforces", ref: "CF 1614C", rating: "1500", hint: "Each bit counts half of all subsets" },
              { title: "Orray", url: "https://codeforces.com/problemset/problem/1742/G", platform: "Codeforces", ref: "CF 1742G", rating: "1500", hint: "Greedy: add the element that brings most new bits" },
              { title: "Sum of XOR Functions", url: "https://codeforces.com/problemset/problem/1879/D", platform: "Codeforces", ref: "CF 1879D", rating: "1700", hint: "Sum over subarrays, bit by bit" },
              { title: "Vasiliy's Multiset", url: "https://codeforces.com/problemset/problem/706/D", platform: "Codeforces", ref: "CF 706D", rating: "1800", hint: "Maximum XOR with a binary trie" },
              { title: "Lisa and the Martians", url: "https://codeforces.com/problemset/problem/1851/F", platform: "Codeforces", ref: "CF 1851F", rating: "1800", hint: "Largest AND comes from sorted neighbours" },
              { title: "Maximum AND", url: "https://codeforces.com/problemset/problem/1721/D", platform: "Codeforces", ref: "CF 1721D", rating: "1800", hint: "Build the answer from the high bit, compare groups" },
              { title: "XOR Construction", url: "https://codeforces.com/problemset/problem/1895/D", platform: "Codeforces", ref: "CF 1895D", rating: "1900", hint: "Prefix XORs + binary trie" },
              { title: "Dr. Evil Underscores", url: "https://codeforces.com/problemset/problem/1285/D", platform: "Codeforces", ref: "CF 1285D", rating: "1900", hint: "Binary trie, bit by bit" },
              { title: "Beautiful Subarrays", url: "https://codeforces.com/problemset/problem/665/E", platform: "Codeforces", ref: "CF 665E", rating: "2100", hint: "Count subarrays by XOR with a trie" },
            ],
          },
          {
            title: "Enumerating submasks of a bitmask",
            notes: "/cp/algebra/miscellaneous/enumerating-submasks-of-a-bitmask/",
            problems: [
              { title: "Kefa and Dishes", url: "https://codeforces.com/problemset/problem/580/D", platform: "Codeforces", ref: "CF 580D", rating: "1800", hint: "DP over masks" },
              { title: "Close Group", url: "https://atcoder.jp/contests/abc187/tasks/abc187_f", platform: "AtCoder", ref: "AC ABC187 F", rating: "~1895", hint: "split a set into cliques, O(3ⁿ)" },
            ],
          },
          {
            title: "Arbitrary-Precision Arithmetic",
            notes: "/cp/algebra/miscellaneous/arbitrary-precision-arithmetic/",
            problems: [
              { title: "Split a Number", url: "https://codeforces.com/problemset/problem/1181/B", platform: "Codeforces", ref: "CF 1181B", rating: "1500", hint: "add and compare numbers with up to 100,000 digits" },
              { title: "Divisible Substring", url: "https://atcoder.jp/contests/abc158/tasks/abc158_e", platform: "AtCoder", ref: "AC ABC158 E", rating: "~1866", hint: "remainders of a huge number, digit by digit" },
            ],
          },
          {
            title: "Fast Fourier transform",
            notes: "/cp/algebra/miscellaneous/fast-fourier-transform/",
            problems: [
              { title: "Convolution", url: "https://atcoder.jp/contests/practice2/tasks/practice2_f", platform: "AtCoder", ref: "AC Library Practice F", hint: "NTT mod 998244353" },
              { title: "Fine Triplets", url: "https://atcoder.jp/contests/abc392/tasks/abc392_g", platform: "AtCoder", ref: "AC ABC392 G", rating: "~1817", hint: "Count pairs by midpoint with one convolution" },
            ],
          },
          {
            title: "Operations on polynomials and series",
            notes: "/cp/algebra/miscellaneous/operations-on-polynomials-and-series/",
            problems: [
              { title: "Convolution", url: "https://atcoder.jp/contests/practice2/tasks/practice2_f", platform: "AtCoder", ref: "AC Library Practice F", hint: "multiply two polynomials" },
              { title: "#(subset sum = K) with Add and Erase", url: "https://atcoder.jp/contests/abc321/tasks/abc321_f", platform: "AtCoder", ref: "AC ABC321 F", rating: "~1645", hint: "multiply and divide by 1 + x^a" },
              { title: "Knapsack for All Subsets", url: "https://atcoder.jp/contests/abc169/tasks/abc169_f", platform: "AtCoder", ref: "AC ABC169 F", rating: "~1698", hint: "a product of small polynomials" },
            ],
          },
          {
            title: "Continued fractions",
            notes: "/cp/algebra/miscellaneous/continued-fractions/",
            problems: [
              { title: "Playing with Paper", url: "https://codeforces.com/problemset/problem/527/A", platform: "Codeforces", ref: "CF 527A", rating: "1100", hint: "cutting squares off a rectangle is the Euclidean algorithm" },
              { title: "Floor Sum", url: "https://atcoder.jp/contests/practice2/tasks/practice2_c", platform: "AtCoder", ref: "AC Library Practice C", hint: "floor sum" },
              { title: "Continued Fractions", url: "https://codeforces.com/problemset/problem/305/B", platform: "Codeforces", ref: "CF 305B", rating: "1700", hint: "compare a fraction with its continued fraction" },
            ],
          },
          {
            title: "Factoring Exponentiation",
            notes: "/cp/algebra/miscellaneous/factoring-exponentiation/",
            problems: [
              { title: "Integer Sequence Fair", url: "https://atcoder.jp/contests/abc228/tasks/abc228_e", platform: "AtCoder", ref: "AC ABC228 E", rating: "~1579", hint: "a power tower mod p, with Fermat's little theorem" },
              { title: "Smallest Integer Divisible by K", url: "https://leetcode.com/problems/smallest-integer-divisible-by-k/", platform: "LeetCode", ref: "LC 1015", rating: "1875" },
              { title: "Multipliers", url: "https://codeforces.com/problemset/problem/615/D", platform: "Codeforces", ref: "CF 615D", rating: "2000", hint: "exponents reduced mod p - 1" },
            ],
          },
        ],
      },
    ],
  },
  {
    title: "Data Structures",
    topics: [
      {
        title: "Fundamentals",
        topics: [
          {
            title: "Minimum Stack / Minimum Queue",
            notes: "/cp/data-structures/fundamentals/minimum-stack-minimum-queue/",
            problems: [
              { title: "Integers Have Friends", url: "https://codeforces.com/problemset/problem/1548/B", platform: "Codeforces", ref: "CF 1548B", rating: "1800", hint: "Two-stack gcd window" },
              { title: "Cashback", url: "https://codeforces.com/problemset/problem/940/E", platform: "Codeforces", ref: "CF 940E", rating: "2000", hint: "Sliding minimum inside a DP" },
            ],
          },
          {
            title: "Sparse Table",
            notes: "/cp/data-structures/fundamentals/sparse-table/",
            problems: [
              { title: "Static Range Minimum Queries", url: "https://cses.fi/problemset/task/1647", platform: "CSES", ref: "CSES 1647", hint: "Direct" },
              { title: "Integers Have Friends", url: "https://codeforces.com/problemset/problem/1548/B", platform: "Codeforces", ref: "CF 1548B", rating: "1800", hint: "gcd sparse table + two pointers" },
              { title: "CGCDSSQ", url: "https://codeforces.com/problemset/problem/475/D", platform: "Codeforces", ref: "CF 475D", rating: "2000", hint: "gcd table + binary search" },
              { title: "R2D2 and Droid Army", url: "https://codeforces.com/problemset/problem/514/D", platform: "Codeforces", ref: "CF 514D", rating: "2000", hint: "Range maximum + two pointers" },
              { title: "Array Partition", url: "https://codeforces.com/problemset/problem/1454/F", platform: "Codeforces", ref: "CF 1454F", rating: "2100", hint: "Sparse table + binary search" },
            ],
          },
        ],
      },
      {
        title: "Trees",
        topics: [
          {
            title: "Disjoint Set Union",
            notes: "/cp/data-structures/trees/disjoint-set-union/",
            problems: [
              { title: "Decayed Bridges", url: "https://atcoder.jp/contests/abc120/tasks/abc120_d", platform: "AtCoder", ref: "AC ABC120 D", rating: "~1355", hint: "Component sizes, edges added in reverse" },
              { title: "News Distribution", url: "https://codeforces.com/problemset/problem/1167/C", platform: "Codeforces", ref: "CF 1167C", rating: "1400", hint: "Component sizes" },
              { title: "Good Set Query", url: "https://atcoder.jp/contests/abc328/tasks/abc328_f", platform: "AtCoder", ref: "AC ABC328 F", rating: "~1477", hint: "Weighted DSU" },
              { title: "Secret Passwords", url: "https://codeforces.com/problemset/problem/1263/D", platform: "Codeforces", ref: "CF 1263D", rating: "1500", hint: "Unite via letters" },
              { title: "Evaluate Division", url: "https://leetcode.com/problems/evaluate-division/", platform: "LeetCode", ref: "LC 399", rating: "Medium" },
              { title: "The Number of Imposters", url: "https://codeforces.com/problemset/problem/1594/D", platform: "Codeforces", ref: "CF 1594D", rating: "1700", hint: "Parity DSU" },
              { title: "Path Queries", url: "https://codeforces.com/problemset/problem/1213/G", platform: "Codeforces", ref: "CF 1213G", rating: "1800", hint: "Offline by threshold" },
              { title: "Connected Components", url: "https://codeforces.com/problemset/problem/292/D", platform: "Codeforces", ref: "CF 292D", rating: "1900", hint: "Prefix and suffix DSUs" },
              { title: "Replace the Numbers", url: "https://codeforces.com/problemset/problem/1620/E", platform: "Codeforces", ref: "CF 1620E", rating: "1900", hint: "Go backwards, or merge value classes" },
              { title: "Edge Length Limited Paths", url: "https://leetcode.com/problems/checking-existence-of-edge-length-limited-paths/", platform: "LeetCode", ref: "LC 1697", rating: "2300" },
            ],
          },
          {
            title: "Fenwick Tree",
            notes: "/cp/data-structures/trees/fenwick-tree/",
            problems: [
              { title: "Range Xor Query", url: "https://atcoder.jp/contests/abc185/tasks/abc185_f", platform: "AtCoder", ref: "AC ABC185 F", rating: "~1053", hint: "Point update, range XOR" },
              { title: "Forest Queries II", url: "https://cses.fi/problemset/task/1739", platform: "CSES", ref: "CSES 1739", hint: "2D BIT" },
              { title: "Insert", url: "https://atcoder.jp/contests/abc392/tasks/abc392_f", platform: "AtCoder", ref: "AC ABC392 F", rating: "~1395", hint: "k-th free position via BIT, in reverse" },
              { title: "Greetings", url: "https://codeforces.com/problemset/problem/1915/F", platform: "Codeforces", ref: "CF 1915F", rating: "1500", hint: "Count inversions" },
              { title: "Jealous Two", url: "https://atcoder.jp/contests/abc231/tasks/abc231_f", platform: "AtCoder", ref: "AC ABC231 F", rating: "~1580", hint: "Inversions with ties and compression" },
              { title: "Swap Dilemma", url: "https://codeforces.com/problemset/problem/1983/D", platform: "Codeforces", ref: "CF 1983D", rating: "1700", hint: "Parity of inversions" },
              { title: "Pashmak and Parmida's problem", url: "https://codeforces.com/problemset/problem/459/D", platform: "Codeforces", ref: "CF 459D", rating: "1800", hint: "Inversions over occurrence counts" },
              { title: "Multiset", url: "https://codeforces.com/problemset/problem/1354/D", platform: "Codeforces", ref: "CF 1354D", rating: "1900", hint: "k-th with tight memory" },
            ],
          },
          {
            title: "Sqrt Decomposition",
            notes: "/cp/data-structures/trees/sqrt-decomposition/",
            problems: [
              { title: "Triple Index", url: "https://atcoder.jp/contests/abc293/tasks/abc293_g", platform: "AtCoder", ref: "AC ABC293 G", rating: "~1753", hint: "Classic Mo's" },
              { title: "Range Pairing Query", url: "https://atcoder.jp/contests/abc242/tasks/abc242_g", platform: "AtCoder", ref: "AC ABC242 G", rating: "~1828", hint: "Mo's with counts" },
              { title: "Cut and Stick", url: "https://codeforces.com/problemset/problem/1514/D", platform: "Codeforces", ref: "CF 1514D", rating: "2000", hint: "Mo's with frequencies" },
              { title: "Remainder Problem", url: "https://codeforces.com/problemset/problem/1207/F", platform: "Codeforces", ref: "CF 1207F", rating: "2100", hint: "Split by √n on the modulus" },
            ],
          },
          {
            title: "Segment Tree",
            notes: "/cp/data-structures/trees/segment-tree/",
            problems: [
              { title: "Range Xor Query", url: "https://atcoder.jp/contests/abc185/tasks/abc185_f", platform: "AtCoder", ref: "AC ABC185 F", rating: "~1053", hint: "Basic point update, range XOR" },
              { title: "Subarray Sum Queries", url: "https://cses.fi/problemset/task/1190", platform: "CSES", ref: "CSES 1190", hint: "Max subarray node" },
              { title: "Range Affine Range Sum", url: "https://atcoder.jp/contests/practice2/tasks/practice2_k", platform: "AtCoder", ref: "AC Library Practice K", hint: "Lazy multiply + add" },
              { title: "Pizzeria Queries", url: "https://cses.fi/problemset/task/2206", platform: "CSES", ref: "CSES 2206", hint: "Two trees with ± i trick" },
              { title: "Falling Bars", url: "https://atcoder.jp/contests/abc382/tasks/abc382_f", platform: "AtCoder", ref: "AC ABC382 F", rating: "~1443", hint: "Range min + assign" },
              { title: "Knight Tournament", url: "https://codeforces.com/problemset/problem/356/A", platform: "Codeforces", ref: "CF 356A", rating: "1500", hint: "Range assign, or DSU" },
              { title: "Distinct Characters Queries", url: "https://codeforces.com/problemset/problem/1234/D", platform: "Codeforces", ref: "CF 1234D", rating: "1600", hint: "Bitmask OR in each node" },
              { title: "Substring of Sorted String", url: "https://atcoder.jp/contests/abc285/tasks/abc285_f", platform: "AtCoder", ref: "AC ABC285 F", rating: "~1876", hint: "Letter counts + sorted check" },
              { title: "Sereja and Brackets", url: "https://codeforces.com/problemset/problem/380/C", platform: "Codeforces", ref: "CF 380C", rating: "2000", hint: "Bracket node" },
              { title: "Boring Segments", url: "https://codeforces.com/problemset/problem/1555/E", platform: "Codeforces", ref: "CF 1555E", rating: "2100", hint: "Lazy add + global min" },
            ],
          },
          {
            title: "Treap",
            notes: "/cp/data-structures/trees/treap/",
            problems: [
              { title: "Sequence Query", url: "https://atcoder.jp/contests/abc241/tasks/abc241_d", platform: "AtCoder", ref: "AC ABC241 D", rating: "~1177", hint: "Ordered multiset (or BIT)" },
              { title: "Cut and Paste", url: "https://cses.fi/problemset/task/2072", platform: "CSES", ref: "CSES 2072", hint: "Implicit treap" },
              { title: "Reversals and Sums", url: "https://cses.fi/problemset/task/2074", platform: "CSES", ref: "CSES 2074", hint: "Implicit + reverse + sum" },
              { title: "Multiset", url: "https://codeforces.com/problemset/problem/1354/D", platform: "Codeforces", ref: "CF 1354D", rating: "1900", hint: "k-th element with deletions" },
            ],
          },
          {
            title: "Sqrt Tree",
            notes: "/cp/data-structures/trees/sqrt-tree/",
            problems: [
              { title: "Rectangle GCD", url: "https://atcoder.jp/contests/abc254/tasks/abc254_f", platform: "AtCoder", ref: "AC ABC254 F", rating: "~1764", hint: "static range gcd (idempotent and associative)" },
              { title: "CGCDSSQ", url: "https://codeforces.com/problemset/problem/475/D", platform: "Codeforces", ref: "CF 475D", rating: "2000", hint: "static range gcd" },
            ],
          },
          {
            title: "Randomized Heap",
            notes: "/cp/data-structures/trees/randomized-heap/",
            problems: [
              { title: "K-th Largest Connected Components", url: "https://atcoder.jp/contests/abc372/tasks/abc372_e", platform: "AtCoder", ref: "AC ABC372 E", rating: "~1042", hint: "merge the top elements of components" },
              { title: "Colored Ball", url: "https://atcoder.jp/contests/abc329/tasks/abc329_f", platform: "AtCoder", ref: "AC ABC329 F", rating: "~1207", hint: "small-to-large merging" },
              { title: "Money Buys Less Happiness Now", url: "https://codeforces.com/problemset/problem/1974/G", platform: "Codeforces", ref: "CF 1974G", rating: "2000", hint: "regret heap (plain heap suffices; good for testing your own heap)" },
            ],
          },
        ],
      },
      {
        title: "Advanced",
        topics: [
          {
            title: "Deleting from a data structure in O(T(n) log n)",
            notes: "/cp/data-structures/advanced/deleting-from-a-data-structure-in-o-t-n-log-n/",
            problems: [
              { title: "Blackout 2", url: "https://atcoder.jp/contests/abc264/tasks/abc264_e", platform: "AtCoder", ref: "AC ABC264 E", rating: "~1229", hint: "deletions in reverse with a DSU" },
              { title: "Destroying Array", url: "https://codeforces.com/problemset/problem/722/C", platform: "Codeforces", ref: "CF 722C", rating: "1600", hint: "process deletions in reverse" },
              { title: "Notebook", url: "https://atcoder.jp/contests/abc273/tasks/abc273_e", platform: "AtCoder", ref: "AC ABC273 E", rating: "~1624", hint: "save and load versions, offline or with a persistent stack" },
              { title: "Connected Components", url: "https://codeforces.com/problemset/problem/292/D", platform: "Codeforces", ref: "CF 292D", rating: "1900", hint: "skip a range of edges with prefix and suffix DSUs" },
            ],
          },
        ],
      },
    ],
  },
  {
    title: "Dynamic Programming",
    topics: [
      {
        title: "Introduction to Dynamic Programming",
        notes: "/cp/dynamic-programming/introduction-to-dynamic-programming/",
        problems: [
          { title: "Vacations", url: "https://codeforces.com/problemset/problem/698/A", platform: "Codeforces", ref: "CF 698A", rating: "1400", hint: "Small state per day" },
          { title: "Basketball Exercise", url: "https://codeforces.com/problemset/problem/1195/C", platform: "Codeforces", ref: "CF 1195C", rating: "1400", hint: "Last-choice state" },
          { title: "Ayoub and Lost Array", url: "https://codeforces.com/problemset/problem/1105/C", platform: "Codeforces", ref: "CF 1105C", rating: "1500", hint: "dp[i][remainder]" },
          { title: "Make Them Equal", url: "https://codeforces.com/problemset/problem/1633/D", platform: "Codeforces", ref: "CF 1633D", rating: "1600", hint: "Precompute costs, then 0/1 knapsack" },
          { title: "Jellyfish and Mex", url: "https://codeforces.com/problemset/problem/1875/D", platform: "Codeforces", ref: "CF 1875D", rating: "1600", hint: "DP over the current MEX" },
          { title: "Hungry Games", url: "https://codeforces.com/problemset/problem/1994/C", platform: "Codeforces", ref: "CF 1994C", rating: "1600", hint: "DP from the right + two pointers" },
          { title: "Good Key, Bad Key", url: "https://codeforces.com/problemset/problem/1703/G", platform: "Codeforces", ref: "CF 1703G", rating: "1600", hint: "After 30 bad keys nothing is left" },
          { title: "Maximum Sum of Products", url: "https://codeforces.com/problemset/problem/1519/D", platform: "Codeforces", ref: "CF 1519D", rating: "1600", hint: "Extend a reversal from its centre" },
          { title: "Flowers", url: "https://codeforces.com/problemset/problem/474/D", platform: "Codeforces", ref: "CF 474D", rating: "1700", hint: "Counting + prefix sums" },
          { title: "Sleeping Schedule", url: "https://codeforces.com/problemset/problem/1324/E", platform: "Codeforces", ref: "CF 1324E", rating: "1700", hint: "Remainder state" },
          { title: "Zero Path", url: "https://codeforces.com/problemset/problem/1695/C", platform: "Codeforces", ref: "CF 1695C", rating: "1700", hint: "All sums between min and max with the right parity" },
          { title: "Magnitude (Hard Version)", url: "https://codeforces.com/problemset/problem/1984/C2", platform: "Codeforces", ref: "CF 1984C2", rating: "1700", hint: "Track the smallest and the largest value" },
          { title: "Armchairs", url: "https://codeforces.com/problemset/problem/1525/D", platform: "Codeforces", ref: "CF 1525D", rating: "1800", hint: "Two-sequence matching DP" },
          { title: "World is Mine", url: "https://codeforces.com/problemset/problem/1987/D", platform: "Codeforces", ref: "CF 1987D", rating: "1800", hint: "Game turned into a selection DP" },
          { title: "Riding in a Lift", url: "https://codeforces.com/problemset/problem/479/E", platform: "Codeforces", ref: "CF 479E", rating: "1900", hint: "Prefix-sum transitions" },
          { title: "Wish I Knew How to Sort", url: "https://codeforces.com/problemset/problem/1753/C", platform: "Codeforces", ref: "CF 1753C", rating: "2000", hint: "Expected value with self-loops" },
        ],
      },
      {
        title: "Knapsack Problem",
        notes: "/cp/dynamic-programming/knapsack-problem/",
        problems: [
          { title: "All-you-can-eat", url: "https://atcoder.jp/contests/abc145/tasks/abc145_e", platform: "AtCoder", ref: "AC ABC145 E", rating: "~1528", hint: "Item order + 0/1" },
          { title: "Baby Ehab Partitions Again", url: "https://codeforces.com/problemset/problem/1516/C", platform: "Codeforces", ref: "CF 1516C", rating: "1700", hint: "Subset sum + remove one odd element" },
          { title: "Money Buys Happiness", url: "https://codeforces.com/problemset/problem/1974/E", platform: "Codeforces", ref: "CF 1974E", rating: "1800", hint: "Value-indexed" },
          { title: "PermuTree (easy version)", url: "https://codeforces.com/problemset/problem/1856/E1", platform: "Codeforces", ref: "CF 1856E1", rating: "1800", hint: "Subset sum per vertex" },
          { title: "Yet Another Minimization Problem", url: "https://codeforces.com/problemset/problem/1637/D", platform: "Codeforces", ref: "CF 1637D", rating: "1800", hint: "Rewrite the cost, then subset sums" },
          { title: "Knapsack with Diminishing Values", url: "https://atcoder.jp/contests/abc373/tasks/abc373_f", platform: "AtCoder", ref: "AC ABC373 F", rating: "~2018", hint: "Diminishing values" },
        ],
      },
      {
        title: "Longest increasing subsequence",
        notes: "/cp/dynamic-programming/longest-increasing-subsequence/",
        problems: [
          { title: "LIS or Reverse LIS?", url: "https://codeforces.com/problemset/problem/1682/C", platform: "Codeforces", ref: "CF 1682C", rating: "1400", hint: "Counting argument" },
          { title: "Number of Longest Increasing Subsequence", url: "https://leetcode.com/problems/number-of-longest-increasing-subsequence/", platform: "LeetCode", ref: "LC 673", rating: "Medium" },
          { title: "Useless for LIS", url: "https://atcoder.jp/contests/abc354/tasks/abc354_f", platform: "AtCoder", ref: "AC ABC354 F", rating: "~1639", hint: "Which elements are in some LIS" },
          { title: "Consecutive Subsequence", url: "https://codeforces.com/problemset/problem/977/F", platform: "Codeforces", ref: "CF 977F", rating: "1700", hint: "DP by value" },
          { title: "LIS on Tree", url: "https://atcoder.jp/contests/abc165/tasks/abc165_f", platform: "AtCoder", ref: "AC ABC165 F", rating: "~1843", hint: "LIS on a tree with rollback" },
          { title: "The Contest", url: "https://codeforces.com/problemset/problem/1257/E", platform: "Codeforces", ref: "CF 1257E", rating: "2000", hint: "LIS after sorting" },
          { title: "Babaei and Birthday Cake", url: "https://codeforces.com/problemset/problem/629/D", platform: "Codeforces", ref: "CF 629D", rating: "2000", hint: "Weighted LIS with BIT" },
          { title: "Longest Increasing Subsequence II", url: "https://leetcode.com/problems/longest-increasing-subsequence-ii/", platform: "LeetCode", ref: "LC 2407", rating: "2280" },
        ],
      },
      {
        title: "DP optimizations",
        topics: [
          {
            title: "Divide and Conquer DP",
            notes: "/cp/dynamic-programming/dp-optimizations/divide-and-conquer-dp/",
            problems: [
              { title: "Subarray Squares", url: "https://cses.fi/problemset/task/2086", platform: "CSES", ref: "CSES 2086", hint: "sum of squares, exactly this technique" },
            ],
          },
          {
            title: "Knuth's Optimization",
            notes: "/cp/dynamic-programming/dp-optimizations/knuths-optimization/",
            problems: [
              { title: "Knuth Division", url: "https://cses.fi/problemset/task/2088", platform: "CSES", ref: "CSES 2088", hint: "Knuth on splitting" },
              { title: "The Sports Festival", url: "https://codeforces.com/problemset/problem/1509/C", platform: "Codeforces", ref: "CF 1509C", rating: "1800", hint: "Interval DP warm-up" },
              { title: "Flood Fill", url: "https://codeforces.com/problemset/problem/1114/D", platform: "Codeforces", ref: "CF 1114D", rating: "1900", hint: "Interval DP, O(n²) states" },
              { title: "Minimum Cost to Cut a Stick", url: "https://leetcode.com/problems/minimum-cost-to-cut-a-stick/", platform: "LeetCode", ref: "LC 1547", rating: "2116" },
            ],
          },
        ],
      },
      {
        title: "Tasks",
        topics: [
          {
            title: "Dynamic Programming on Broken Profile. Problem \"Parquet\"",
            notes: "/cp/dynamic-programming/tasks/dynamic-programming-on-broken-profile-problem-parquet/",
            problems: [
              { title: "Counting Tilings", url: "https://cses.fi/problemset/task/2181", platform: "CSES", ref: "CSES 2181", hint: "exactly this problem (n ≤ 10, m ≤ 1000)" },
              { title: "Bicolorings", url: "https://codeforces.com/problemset/problem/1051/D", platform: "Codeforces", ref: "CF 1051D", rating: "1700", hint: "profile over 2-cell columns" },
              { title: "505", url: "https://codeforces.com/problemset/problem/1391/D", platform: "Codeforces", ref: "CF 1391D", rating: "2000", hint: "column-mask DP" },
            ],
          },
          {
            title: "Finding the largest zero submatrix",
            notes: "/cp/dynamic-programming/tasks/finding-the-largest-zero-submatrix/",
            problems: [
              { title: "Defect-free Squares", url: "https://atcoder.jp/contests/abc311/tasks/abc311_e", platform: "AtCoder", ref: "AC ABC311 E", rating: "~1293", hint: "the square version of the DP" },
              { title: "Maximum Submatrix 2", url: "https://codeforces.com/problemset/problem/375/B", platform: "Codeforces", ref: "CF 375B", rating: "1600", hint: "largest rectangle when rows can be reordered" },
              { title: "Count Submatrices With All Ones", url: "https://leetcode.com/problems/count-submatrices-with-all-ones/", platform: "LeetCode", ref: "LC 1504", rating: "1845" },
              { title: "Skyscrapers (hard version)", url: "https://codeforces.com/problemset/problem/1313/C2", platform: "Codeforces", ref: "CF 1313C2", rating: "1900", hint: "monotonic stack from both sides" },
              { title: "Mike and Feet", url: "https://codeforces.com/problemset/problem/547/B", platform: "Codeforces", ref: "CF 547B", rating: "1900", hint: "monotonic stack: best minimum per window length" },
              { title: "Counting Rectangles is Fun", url: "https://codeforces.com/problemset/problem/372/B", platform: "Codeforces", ref: "CF 372B", rating: "1900", hint: "count zero rectangles inside each query" },
              { title: "Largest Submatrix With Rearrangements", url: "https://leetcode.com/problems/largest-submatrix-with-rearrangements/", platform: "LeetCode", ref: "LC 1727", rating: "1927" },
              { title: "Maximal Rectangle", url: "https://leetcode.com/problems/maximal-rectangle/", platform: "LeetCode", ref: "LC 85", rating: "Hard" },
              { title: "Max Sum of Rectangle No Larger Than K", url: "https://leetcode.com/problems/max-sum-of-rectangle-no-larger-than-k/", platform: "LeetCode", ref: "LC 363", rating: "Hard" },
              { title: "Rarity and New Dress", url: "https://codeforces.com/problemset/problem/1393/D", platform: "Codeforces", ref: "CF 1393D", rating: "2100", hint: "DP on the largest rhombus ending at each cell" },
            ],
          },
        ],
      },
    ],
  },
  {
    title: "String Processing",
    topics: [
      {
        title: "Fundamentals",
        topics: [
          {
            title: "String Hashing",
            notes: "/cp/string-processing/fundamentals/string-hashing/",
            problems: [
              { title: "Prefix Equality", url: "https://atcoder.jp/contests/abc250/tasks/abc250_e", platform: "AtCoder", ref: "AC ABC250 E", rating: "~1421", hint: "Set hashing of prefixes" },
              { title: "Who Says a Pun?", url: "https://atcoder.jp/contests/abc141/tasks/abc141_e", platform: "AtCoder", ref: "AC ABC141 E", rating: "~1459", hint: "Binary search + hash" },
              { title: "ABCBAC", url: "https://atcoder.jp/contests/abc284/tasks/abc284_f", platform: "AtCoder", ref: "AC ABC284 F", rating: "~1575", hint: "Compare prefix, suffix and reverse" },
              { title: "Good Substrings", url: "https://codeforces.com/problemset/problem/271/D", platform: "Codeforces", ref: "CF 271D", rating: "1800", hint: "Distinct substrings with a constraint" },
              { title: "Prefix-Suffix Palindrome (Hard)", url: "https://codeforces.com/problemset/problem/1326/D2", platform: "Codeforces", ref: "CF 1326D2", rating: "1800", hint: "Palindrome hashing" },
              { title: "Compress Words", url: "https://codeforces.com/problemset/problem/1200/E", platform: "Codeforces", ref: "CF 1200E", rating: "2000", hint: "Overlap via hashing" },
            ],
          },
          {
            title: "Rabin-Karp for String Matching",
            notes: "/cp/string-processing/fundamentals/rabin-karp-for-string-matching/",
            problems: [
              { title: "String Matching", url: "https://cses.fi/problemset/task/1753", platform: "CSES", ref: "CSES 1753" },
              { title: "ABCBAC", url: "https://atcoder.jp/contests/abc284/tasks/abc284_f", platform: "AtCoder", ref: "AC ABC284 F", rating: "~1575", hint: "compare substrings by hash" },
              { title: "MUH and Cube Walls", url: "https://codeforces.com/problemset/problem/471/D", platform: "Codeforces", ref: "CF 471D", rating: "1800", hint: "match a pattern of differences" },
              { title: "Good Substrings", url: "https://codeforces.com/problemset/problem/271/D", platform: "Codeforces", ref: "CF 271D", rating: "1800", hint: "count distinct substrings by hash" },
            ],
          },
          {
            title: "Prefix function - Knuth-Morris-Pratt",
            notes: "/cp/string-processing/fundamentals/prefix-function-knuth-morris-pratt/",
            problems: [
              { title: "Camp Schedule", url: "https://codeforces.com/problemset/problem/1137/B", platform: "Codeforces", ref: "CF 1137B", rating: "1600", hint: "Longest border" },
              { title: "Password", url: "https://codeforces.com/problemset/problem/126/B", platform: "Codeforces", ref: "CF 126B", rating: "1700", hint: "π + occurrences" },
              { title: "MUH and Cube Walls", url: "https://codeforces.com/problemset/problem/471/D", platform: "Codeforces", ref: "CF 471D", rating: "1800", hint: "Search in the differences" },
              { title: "Prefixes and Suffixes", url: "https://codeforces.com/problemset/problem/432/D", platform: "Codeforces", ref: "CF 432D", rating: "2000", hint: "Prefix occurrence counts" },
              { title: "Compress Words", url: "https://codeforces.com/problemset/problem/1200/E", platform: "Codeforces", ref: "CF 1200E", rating: "2000", hint: "π on overlap" },
              { title: "Lucky Common Subsequence", url: "https://codeforces.com/problemset/problem/346/B", platform: "Codeforces", ref: "CF 346B", rating: "2000", hint: "DP over the KMP automaton" },
            ],
          },
          {
            title: "Z-function",
            notes: "/cp/string-processing/fundamentals/z-function/",
            problems: [
              { title: "Finding Periods", url: "https://cses.fi/problemset/task/1733", platform: "CSES", ref: "CSES 1733" },
              { title: "Common Divisors", url: "https://codeforces.com/problemset/problem/182/D", platform: "Codeforces", ref: "CF 182D", rating: "1400", hint: "Periods" },
              { title: "Password", url: "https://codeforces.com/problemset/problem/126/B", platform: "Codeforces", ref: "CF 126B", rating: "1700", hint: "Z or π" },
              { title: "MUH and Cube Walls", url: "https://codeforces.com/problemset/problem/471/D", platform: "Codeforces", ref: "CF 471D", rating: "1800", hint: "Search in the differences" },
              { title: "Prefixes and Suffixes", url: "https://codeforces.com/problemset/problem/432/D", platform: "Codeforces", ref: "CF 432D", rating: "2000", hint: "Prefix occurrences" },
            ],
          },
          {
            title: "Suffix Array",
            notes: "/cp/string-processing/fundamentals/suffix-array/",
            problems: [
              { title: "Substring Order I", url: "https://cses.fi/problemset/task/2108", platform: "CSES", ref: "CSES 2108", hint: "k-th distinct" },
              { title: "Distinct Substrings", url: "https://cses.fi/problemset/task/2105", platform: "CSES", ref: "CSES 2105", hint: "Distinct" },
              { title: "Who Says a Pun?", url: "https://atcoder.jp/contests/abc141/tasks/abc141_e", platform: "AtCoder", ref: "AC ABC141 E", rating: "~1459", hint: "Longest non-overlapping repeat" },
              { title: "Count Substring Query", url: "https://atcoder.jp/contests/abc362/tasks/abc362_g", platform: "AtCoder", ref: "AC ABC362 G", rating: "~1625", hint: "Count occurrences by binary search" },
              { title: "Prefixes and Suffixes", url: "https://codeforces.com/problemset/problem/432/D", platform: "Codeforces", ref: "CF 432D", rating: "2000", hint: "Occurrences of each border" },
            ],
          },
          {
            title: "Aho-Corasick algorithm",
            notes: "/cp/string-processing/fundamentals/aho-corasick-algorithm/",
            problems: [
              { title: "Counting Patterns", url: "https://cses.fi/problemset/task/2103", platform: "CSES", ref: "CSES 2103", hint: "Occurrences per pattern" },
              { title: "Forbidden Prefix", url: "https://atcoder.jp/contests/abc403/tasks/abc403_e", platform: "AtCoder", ref: "AC ABC403 E", rating: "~1447", hint: "Trie with online inserts" },
              { title: "Count Substring Query", url: "https://atcoder.jp/contests/abc362/tasks/abc362_g", platform: "AtCoder", ref: "AC ABC362 G", rating: "~1625", hint: "Occurrences of every pattern, offline" },
              { title: "All Included", url: "https://atcoder.jp/contests/abc419/tasks/abc419_f", platform: "AtCoder", ref: "AC ABC419 F", rating: "~1726", hint: "DP over (automaton state, set of patterns found)" },
              { title: "Banned Substrings", url: "https://atcoder.jp/contests/abc305/tasks/abc305_g", platform: "AtCoder", ref: "AC ABC305 G", rating: "~1989", hint: "Count strings that avoid patterns" },
              { title: "Lucky Common Subsequence", url: "https://codeforces.com/problemset/problem/346/B", platform: "Codeforces", ref: "CF 346B", rating: "2000", hint: "DP over an automaton (one pattern)" },
            ],
          },
        ],
      },
      {
        title: "Advanced",
        topics: [
          {
            title: "Suffix Tree",
            notes: "/cp/string-processing/advanced/suffix-tree/",
            problems: [
              { title: "Repeating Substring", url: "https://cses.fi/problemset/task/2106", platform: "CSES", ref: "CSES 2106" },
              { title: "Good Substrings", url: "https://codeforces.com/problemset/problem/271/D", platform: "Codeforces", ref: "CF 271D", rating: "1800", hint: "distinct substrings with a limit on bad letters" },
            ],
          },
          {
            title: "Suffix Automaton",
            notes: "/cp/string-processing/advanced/suffix-automaton/",
            problems: [
              { title: "Distinct Substrings", url: "https://cses.fi/problemset/task/2105", platform: "CSES", ref: "CSES 2105", hint: "Sum of len differences" },
              { title: "Substring Order I", url: "https://cses.fi/problemset/task/2108", platform: "CSES", ref: "CSES 2108", hint: "k-th distinct" },
              { title: "Count Substring Query", url: "https://atcoder.jp/contests/abc362/tasks/abc362_g", platform: "AtCoder", ref: "AC ABC362 G", rating: "~1625", hint: "Occurrence counts" },
              { title: "Good Substrings", url: "https://codeforces.com/problemset/problem/271/D", platform: "Codeforces", ref: "CF 271D", rating: "1800", hint: "Distinct substrings with a limit" },
              { title: "Prefixes and Suffixes", url: "https://codeforces.com/problemset/problem/432/D", platform: "Codeforces", ref: "CF 432D", rating: "2000", hint: "Occurrences of each border" },
            ],
          },
          {
            title: "Lyndon factorization",
            notes: "/cp/string-processing/advanced/lyndon-factorization/",
            problems: [
              { title: "Minimal Rotation", url: "https://cses.fi/problemset/task/1110", platform: "CSES", ref: "CSES 1110" },
              { title: "Secret Combination", url: "https://codeforces.com/problemset/problem/496/B", platform: "Codeforces", ref: "CF 496B", rating: "1500", hint: "minimal rotation" },
              { title: "Erase and Extend (Easy Version)", url: "https://codeforces.com/problemset/problem/1537/E1", platform: "Codeforces", ref: "CF 1537E1", rating: "1600", hint: "best prefix to repeat" },
            ],
          },
        ],
      },
      {
        title: "Tasks",
        topics: [
          {
            title: "Expression parsing",
            notes: "/cp/string-processing/tasks/expression-parsing/",
            problems: [
              { title: "Replace To Make Regular Bracket Sequence", url: "https://codeforces.com/problemset/problem/612/C", platform: "Codeforces", ref: "CF 612C", rating: "1400", hint: "matching brackets with a stack" },
              { title: "Different Ways to Add Parentheses", url: "https://leetcode.com/problems/different-ways-to-add-parentheses/", platform: "LeetCode", ref: "LC 241", rating: "Medium" },
              { title: "Transpose", url: "https://atcoder.jp/contests/abc350/tasks/abc350_f", platform: "AtCoder", ref: "AC ABC350 F", rating: "~1601", hint: "nested brackets that reverse text" },
              { title: "Comments", url: "https://codeforces.com/problemset/problem/747/E", platform: "Codeforces", ref: "CF 747E", rating: "1700", hint: "parse nested structure" },
              { title: "Parsing A Boolean Expression", url: "https://leetcode.com/problems/parsing-a-boolean-expression/", platform: "LeetCode", ref: "LC 1106", rating: "1880" },
            ],
          },
          {
            title: "Manacher's Algorithm - Finding all sub-palindromes in O(N)",
            notes: "/cp/string-processing/tasks/manachers-algorithm-finding-all-sub-palindromes-in-o-n/",
            problems: [
              { title: "Palindrome pairs", url: "https://codeforces.com/problemset/problem/159/D", platform: "Codeforces", ref: "CF 159D", rating: "1500", hint: "pairs of disjoint palindromes" },
              { title: "Palindrome Query", url: "https://atcoder.jp/contests/abc331/tasks/abc331_f", platform: "AtCoder", ref: "AC ABC331 F", rating: "~1666", hint: "palindrome queries with updates (hashing)" },
              { title: "Queries for Number of Palindromes", url: "https://codeforces.com/problemset/problem/245/H", platform: "Codeforces", ref: "CF 245H", rating: "1800", hint: "count palindromes inside a range" },
              { title: "Prefix-Suffix Palindrome (Hard)", url: "https://codeforces.com/problemset/problem/1326/D2", platform: "Codeforces", ref: "CF 1326D2", rating: "1800" },
              { title: "No Palindromes", url: "https://codeforces.com/problemset/problem/1951/E", platform: "Codeforces", ref: "CF 1951E", rating: "2000", hint: "split a string into non-palindromes" },
            ],
          },
          {
            title: "Finding repetitions",
            notes: "/cp/string-processing/tasks/finding-repetitions/",
            problems: [
              { title: "Common Divisors", url: "https://codeforces.com/problemset/problem/182/D", platform: "Codeforces", ref: "CF 182D", rating: "1400", hint: "common periods of two strings" },
              { title: "Nearly Shortest Repeating Substring", url: "https://codeforces.com/problemset/problem/1950/E", platform: "Codeforces", ref: "CF 1950E", rating: "1500", hint: "shortest repeating block with one error" },
              { title: "Tandem Repeats?", url: "https://codeforces.com/problemset/problem/1948/D", platform: "Codeforces", ref: "CF 1948D", rating: "1700", hint: "longest tandem repeat, small n" },
              { title: "Division + LCP (easy version)", url: "https://codeforces.com/problemset/problem/1968/G1", platform: "Codeforces", ref: "CF 1968G1", rating: "1900", hint: "disjoint repeats of a prefix" },
            ],
          },
        ],
      },
    ],
  },
  {
    title: "Linear Algebra",
    topics: [
      {
        title: "Matrices",
        topics: [
          {
            title: "Gauss & System of Linear Equations",
            notes: "/cp/linear-algebra/matrices/gauss-and-system-of-linear-equations/",
            problems: [
              { title: "Unusual Matrix", url: "https://codeforces.com/problemset/problem/1475/F", platform: "Codeforces", ref: "CF 1475F", rating: "1900", hint: "Row and column flips over GF(2)" },
              { title: "Square Subsets", url: "https://codeforces.com/problemset/problem/895/C", platform: "Codeforces", ref: "CF 895C", rating: "2000", hint: "Count solutions over GF(2)" },
            ],
          },
          {
            title: "Rank of a matrix",
            notes: "/cp/linear-algebra/matrices/rank-of-a-matrix/",
            problems: [
              { title: "Unusual Matrix", url: "https://codeforces.com/problemset/problem/1475/F", platform: "Codeforces", ref: "CF 1475F", rating: "1900", hint: "row and column flips over GF(2)" },
              { title: "Chemical table", url: "https://codeforces.com/problemset/problem/1012/B", platform: "Codeforces", ref: "CF 1012B", rating: "1900", hint: "components of a bipartite graph, the rank of its incidence matrix" },
              { title: "Spices", url: "https://atcoder.jp/contests/abc236/tasks/abc236_f", platform: "AtCoder", ref: "AC ABC236 F", rating: "~1943", hint: "cheapest XOR basis" },
              { title: "Square Subsets", url: "https://codeforces.com/problemset/problem/895/C", platform: "Codeforces", ref: "CF 895C", rating: "2000", hint: "2^(n - rank) - 1 over GF(2) of prime parities" },
            ],
          },
        ],
      },
    ],
  },
  {
    title: "Combinatorics",
    topics: [
      {
        title: "Fundamentals",
        topics: [
          {
            title: "Finding Power of Factorial Divisor",
            notes: "/cp/combinatorics/fundamentals/finding-power-of-factorial-divisor/",
            problems: [
              { title: "Divisibility by 2^n", url: "https://codeforces.com/problemset/problem/1744/D", platform: "Codeforces", ref: "CF 1744D", rating: "1200", hint: "count factors of 2 in a product" },
              { title: "A Trivial Problem", url: "https://codeforces.com/problemset/problem/633/B", platform: "Codeforces", ref: "CF 633B", rating: "1300", hint: "count trailing zeros, then invert it" },
              { title: "Division", url: "https://codeforces.com/problemset/problem/1444/A", platform: "Codeforces", ref: "CF 1444A", rating: "1500", hint: "compare prime exponents" },
              { title: "Factorial Trailing Zeroes", url: "https://leetcode.com/problems/factorial-trailing-zeroes/", platform: "LeetCode", ref: "LC 172", rating: "Medium" },
              { title: "Trailing Loves (or L'oeufs?)", url: "https://codeforces.com/problemset/problem/1114/C", platform: "Codeforces", ref: "CF 1114C", rating: "1700" },
              { title: "Preimage Size of Factorial Zeroes Function", url: "https://leetcode.com/problems/preimage-size-of-factorial-zeroes-function/", platform: "LeetCode", ref: "LC 793", rating: "2100" },
            ],
          },
          {
            title: "Binomial Coefficients",
            notes: "/cp/combinatorics/fundamentals/binomial-coefficients/",
            problems: [
              { title: "Bouquet", url: "https://atcoder.jp/contests/abc156/tasks/abc156_d", platform: "AtCoder", ref: "AC ABC156 D", rating: "~1014", hint: "C(n, k) with huge n and small k" },
              { title: "Grid 2", url: "https://atcoder.jp/contests/dp/tasks/dp_y", platform: "AtCoder", ref: "AC DP Y", hint: "Obstacles" },
              { title: "Reordering", url: "https://atcoder.jp/contests/abc234/tasks/abc234_f", platform: "AtCoder", ref: "AC ABC234 F", rating: "~1596", hint: "Count rearrangements of a multiset" },
              { title: "Two Arrays", url: "https://codeforces.com/problemset/problem/1288/C", platform: "Codeforces", ref: "CF 1288C", rating: "1600", hint: "One binomial after merging two sequences" },
              { title: "Factorization", url: "https://atcoder.jp/contests/abc110/tasks/abc110_d", platform: "AtCoder", ref: "AC ABC110 D", rating: "~1695", hint: "Stars and bars per prime" },
              { title: "Close Tuples (hard version)", url: "https://codeforces.com/problemset/problem/1462/E2", platform: "Codeforces", ref: "CF 1462E2", rating: "1700", hint: "Factorial precompute" },
              { title: "Modular Stability", url: "https://codeforces.com/problemset/problem/1359/E", platform: "Codeforces", ref: "CF 1359E", rating: "2000", hint: "Sum of binomials" },
              { title: "Placing Jinas", url: "https://codeforces.com/problemset/problem/1696/E", platform: "Codeforces", ref: "CF 1696E", rating: "2000", hint: "Hockey stick" },
            ],
          },
          {
            title: "Catalan Numbers",
            notes: "/cp/combinatorics/fundamentals/catalan-numbers/",
            problems: [
              { title: "Bracket Sequences I", url: "https://cses.fi/problemset/task/2064", platform: "CSES", ref: "CSES 2064", hint: "Catalan number C(n/2)" },
              { title: "Unique Binary Search Trees", url: "https://leetcode.com/problems/unique-binary-search-trees/", platform: "LeetCode", ref: "LC 96", rating: "Medium", hint: "Root splits into left i, right n - 1 - i" },
              { title: "How many trees?", url: "https://codeforces.com/problemset/problem/9/D", platform: "Codeforces", ref: "CF 9D", rating: "1900", hint: "Count BSTs by height" },
              { title: "Nauuo and Circle", url: "https://codeforces.com/problemset/problem/1172/B", platform: "Codeforces", ref: "CF 1172B", rating: "1900", hint: "Non-crossing trees on a circle" },
              { title: "Famil Door and Brackets", url: "https://codeforces.com/problemset/problem/629/C", platform: "Codeforces", ref: "CF 629C", rating: "2000", hint: "Count bracket prefixes and suffixes" },
              { title: "Placing Jinas", url: "https://codeforces.com/problemset/problem/1696/E", platform: "Codeforces", ref: "CF 1696E", rating: "2000", hint: "Lattice paths to each cell" },
              { title: "White and Black Balls", url: "https://atcoder.jp/contests/abc205/tasks/abc205_e", platform: "AtCoder", ref: "AC ABC205 E", rating: "~2025", hint: "Ballot with a head start" },
            ],
          },
        ],
      },
      {
        title: "Techniques",
        topics: [
          {
            title: "The Inclusion-Exclusion Principle",
            notes: "/cp/combinatorics/techniques/the-inclusion-exclusion-principle/",
            problems: [
              { title: "Anti-Division", url: "https://atcoder.jp/contests/abc131/tasks/abc131_c", platform: "AtCoder", ref: "AC ABC131 C", rating: "~518", hint: "PIE with lcm" },
              { title: "Christmas Party", url: "https://cses.fi/problemset/task/1717", platform: "CSES", ref: "CSES 1717", hint: "Derangements" },
              { title: "Indivisibility", url: "https://codeforces.com/problemset/problem/630/K", platform: "Codeforces", ref: "CF 630K", rating: "1500", hint: "Subset PIE over primes" },
              { title: "Shift Table", url: "https://atcoder.jp/contests/abc304/tasks/abc304_f", platform: "AtCoder", ref: "AC ABC304 F", rating: "~1619", hint: "PIE over the divisors of n" },
              { title: "Divide Both", url: "https://atcoder.jp/contests/abc206/tasks/abc206_e", platform: "AtCoder", ref: "AC ABC206 E", rating: "~1745", hint: "Pairs by gcd" },
            ],
          },
          {
            title: "Burnside's lemma / Pólya enumeration theorem",
            notes: "/cp/combinatorics/techniques/burnsides-lemma-polya-enumeration-theorem/",
            problems: [
              { title: "Necklaces", url: "https://cses.fi/problemset/task/2209", platform: "CSES", ref: "CSES 2209", hint: "Rotations" },
              { title: "Counting Grids", url: "https://cses.fi/problemset/task/2210", platform: "CSES", ref: "CSES 2210", hint: "Rotations of a square grid" },
            ],
          },
          {
            title: "Stars and bars",
            notes: "/cp/combinatorics/techniques/stars-and-bars/",
            problems: [
              { title: "Blue and Red Balls", url: "https://atcoder.jp/contests/abc132/tasks/abc132_d", platform: "AtCoder", ref: "AC ABC132 D", rating: "~1167", hint: "Choose the gaps between blocks" },
              { title: "Two Arrays", url: "https://codeforces.com/problemset/problem/1288/C", platform: "Codeforces", ref: "CF 1288C", rating: "1600", hint: "Multiset" },
              { title: "Factorization", url: "https://atcoder.jp/contests/abc110/tasks/abc110_d", platform: "AtCoder", ref: "AC ABC110 D", rating: "~1695", hint: "Per-prime stars and bars" },
              { title: "Count the Arrays", url: "https://codeforces.com/problemset/problem/1312/D", platform: "Codeforces", ref: "CF 1312D", rating: "1700", hint: "Binomials (related)" },
            ],
          },
          {
            title: "Generating all K-combinations",
            notes: "/cp/combinatorics/techniques/generating-all-k-combinations/",
            problems: [
              { title: "Many Requirements", url: "https://atcoder.jp/contests/abc165/tasks/abc165_c", platform: "AtCoder", ref: "AC ABC165 C", rating: "~1136", hint: "enumerate non-decreasing sequences" },
              { title: "Advertising Agency", url: "https://codeforces.com/problemset/problem/1475/E", platform: "Codeforces", ref: "CF 1475E", rating: "1600", hint: "count the best k-subsets" },
            ],
          },
        ],
      },
      {
        title: "Tasks",
        topics: [
          {
            title: "Placing Bishops on a Chessboard",
            notes: "/cp/combinatorics/tasks/placing-bishops-on-a-chessboard/",
            problems: [
              { title: "Wet Shark and Bishops", url: "https://codeforces.com/problemset/problem/621/B", platform: "Codeforces", ref: "CF 621B", rating: "1300", hint: "count pairs on each diagonal" },
            ],
          },
          {
            title: "Balanced bracket sequences",
            notes: "/cp/combinatorics/tasks/balanced-bracket-sequences/",
            problems: [
              { title: "Move Brackets", url: "https://codeforces.com/problemset/problem/1374/C", platform: "Codeforces", ref: "CF 1374C", rating: "1000", hint: "greedy balance" },
              { title: "Even Positions", url: "https://codeforces.com/problemset/problem/1997/C", platform: "Codeforces", ref: "CF 1997C", rating: "1100" },
              { title: "Bracket Coloring", url: "https://codeforces.com/problemset/problem/1837/D", platform: "Codeforces", ref: "CF 1837D", rating: "1400", hint: "Two colours at most" },
              { title: "Score of Parentheses", url: "https://leetcode.com/problems/score-of-parentheses/", platform: "LeetCode", ref: "LC 856", rating: "1563", hint: "Each () contributes 2^depth" },
              { title: "Recover an RBS", url: "https://codeforces.com/problemset/problem/1709/C", platform: "Codeforces", ref: "CF 1709C", rating: "1800", hint: "Try the most dangerous swap" },
              { title: "Almost Regular Bracket Sequence", url: "https://codeforces.com/problemset/problem/1095/E", platform: "Codeforces", ref: "CF 1095E", rating: "1900", hint: "prefix and suffix balances" },
              { title: "Longest Regular Bracket Sequence", url: "https://codeforces.com/problemset/problem/5/C", platform: "Codeforces", ref: "CF 5C", rating: "1900" },
              { title: "Sereja and Brackets", url: "https://codeforces.com/problemset/problem/380/C", platform: "Codeforces", ref: "CF 380C", rating: "2000", hint: "Segment tree with (matched, open, close)" },
              { title: "Famil Door and Brackets", url: "https://codeforces.com/problemset/problem/629/C", platform: "Codeforces", ref: "CF 629C", rating: "2000", hint: "count prefixes and suffixes by balance" },
              { title: "Longest Valid Parentheses", url: "https://leetcode.com/problems/longest-valid-parentheses/", platform: "LeetCode", ref: "LC 32", rating: "Hard", hint: "Stack of indices, or two passes with counters" },
              { title: "Remove Invalid Parentheses", url: "https://leetcode.com/problems/remove-invalid-parentheses/", platform: "LeetCode", ref: "LC 301", rating: "Hard", hint: "BFS / backtracking with counts" },
            ],
          },
          {
            title: "Counting labeled graphs",
            notes: "/cp/combinatorics/tasks/counting-labeled-graphs/",
            problems: [
              { title: "Christmas Party", url: "https://cses.fi/problemset/task/1717", platform: "CSES", ref: "CSES 1717", hint: "another \"fix one element\" recurrence" },
            ],
          },
        ],
      },
    ],
  },
  {
    title: "Numerical Methods",
    topics: [
      {
        title: "Search",
        topics: [
          {
            title: "Binary Search",
            notes: "/cp/numerical-methods/search/binary-search/",
            problems: [
              { title: "Maximum Median", url: "https://codeforces.com/problemset/problem/1201/C", platform: "Codeforces", ref: "CF 1201C", rating: "1400", hint: "BS on answer" },
              { title: "Wooden Toy Festival", url: "https://codeforces.com/problemset/problem/1840/D", platform: "Codeforces", ref: "CF 1840D", rating: "1400", hint: "BS on answer, three greedy groups" },
              { title: "Iva & Pav", url: "https://codeforces.com/problemset/problem/1878/E", platform: "Codeforces", ref: "CF 1878E", rating: "1400", hint: "BS over prefix counts of bits" },
              { title: "Schedule Management", url: "https://codeforces.com/problemset/problem/1701/C", platform: "Codeforces", ref: "CF 1701C", rating: "1400", hint: "BS on answer, count spare time" },
              { title: "Jumping Through Segments", url: "https://codeforces.com/problemset/problem/1907/D", platform: "Codeforces", ref: "CF 1907D", rating: "1400", hint: "BS on answer, track the reachable range" },
              { title: "Magic Powder - 2", url: "https://codeforces.com/problemset/problem/670/D2", platform: "Codeforces", ref: "CF 670D2", rating: "1500", hint: "BS on answer" },
              { title: "Keshi Is Throwing a Party", url: "https://codeforces.com/problemset/problem/1610/C", platform: "Codeforces", ref: "CF 1610C", rating: "1600", hint: "BS + greedy check" },
              { title: "Present", url: "https://codeforces.com/problemset/problem/460/C", platform: "Codeforces", ref: "CF 460C", rating: "1700", hint: "BS on answer + difference array" },
              { title: "Valiant's New Map", url: "https://codeforces.com/problemset/problem/1731/D", platform: "Codeforces", ref: "CF 1731D", rating: "1700", hint: "BS on the side + 2D prefix sums" },
              { title: "Yet Another Tournament", url: "https://codeforces.com/problemset/problem/1783/C", platform: "Codeforces", ref: "CF 1783C", rating: "1700", hint: "Sort, then check two candidate places" },
              { title: "Sheikh (Easy version)", url: "https://codeforces.com/problemset/problem/1732/C1", platform: "Codeforces", ref: "CF 1732C1", rating: "1800", hint: "Prefix sums and XORs, shrink the segment" },
              { title: "Slimes", url: "https://codeforces.com/problemset/problem/1923/D", platform: "Codeforces", ref: "CF 1923D", rating: "1800", hint: "BS on the distance + equal neighbours" },
              { title: "Blocking Elements", url: "https://codeforces.com/problemset/problem/1918/D", platform: "Codeforces", ref: "CF 1918D", rating: "1900", hint: "BS on answer + monotonic deque DP" },
              { title: "Max Median", url: "https://codeforces.com/problemset/problem/1486/D", platform: "Codeforces", ref: "CF 1486D", rating: "2100", hint: "BS on the median" },
            ],
          },
          {
            title: "Ternary Search",
            notes: "/cp/numerical-methods/search/ternary-search/",
            problems: [
              { title: "Freefall", url: "https://atcoder.jp/contests/abc279/tasks/abc279_d", platform: "AtCoder", ref: "AC ABC279 D", rating: "~766", hint: "Convex function on integers" },
              { title: "The Meeting Place Cannot Be Changed", url: "https://codeforces.com/problemset/problem/780/B", platform: "Codeforces", ref: "CF 780B", rating: "1600", hint: "Convex maximum of travel times" },
              { title: "Meeting on the Line", url: "https://codeforces.com/problemset/problem/1730/B", platform: "Codeforces", ref: "CF 1730B", rating: "1600", hint: "Ternary or binary search on time" },
              { title: "Restorer Distance", url: "https://codeforces.com/problemset/problem/1355/E", platform: "Codeforces", ref: "CF 1355E", rating: "2100", hint: "Integer ternary on a convex cost" },
            ],
          },
          {
            title: "Newton's method for finding roots",
            notes: "/cp/numerical-methods/search/newtons-method-for-finding-roots/",
            problems: [
              { title: "T-primes", url: "https://codeforces.com/problemset/problem/230/B", platform: "Codeforces", ref: "CF 230B", rating: "1300", hint: "perfect-square check" },
              { title: "x = a^b", url: "https://atcoder.jp/contests/abc361/tasks/abc361_f", platform: "AtCoder", ref: "AC ABC361 F", rating: "~1606", hint: "exact integer roots" },
            ],
          },
        ],
      },
    ],
  },
  {
    title: "Geometry",
    topics: [
      {
        title: "Elementary operations",
        topics: [
          {
            title: "Basic Geometry",
            notes: "/cp/geometry/elementary-operations/basic-geometry/",
            problems: [
              { title: "Convex Quadrilateral", url: "https://atcoder.jp/contests/abc266/tasks/abc266_c", platform: "AtCoder", ref: "AC ABC266 C", rating: "~516", hint: "Orientation of consecutive vertices" },
              { title: "Bicycle Race", url: "https://codeforces.com/problemset/problem/659/D", platform: "Codeforces", ref: "CF 659D", rating: "1500", hint: "Turn directions" },
            ],
          },
          {
            title: "Finding the equation of a line for a segment",
            notes: "/cp/geometry/elementary-operations/finding-the-equation-of-a-line-for-a-segment/",
            problems: [
              { title: "Anton and Lines", url: "https://codeforces.com/problemset/problem/593/B", platform: "Codeforces", ref: "CF 593B", rating: "1600", hint: "evaluate lines at both ends of a strip" },
              { title: "Line", url: "https://codeforces.com/problemset/problem/7/C", platform: "Codeforces", ref: "CF 7C", rating: "1800", hint: "find an integer point on Ax + By + C = 0" },
              { title: "Power Transmission (Hard)", url: "https://codeforces.com/problemset/problem/1163/C2", platform: "Codeforces", ref: "CF 1163C2", rating: "1900", hint: "count intersecting pairs of distinct lines" },
              { title: "Max Points on a Line", url: "https://leetcode.com/problems/max-points-on-a-line/", platform: "LeetCode", ref: "LC 149", rating: "Hard" },
            ],
          },
          {
            title: "Intersection Point of Lines",
            notes: "/cp/geometry/elementary-operations/intersection-point-of-lines/",
            problems: [
              { title: "Anton and Lines", url: "https://codeforces.com/problemset/problem/593/B", platform: "Codeforces", ref: "CF 593B", rating: "1600", hint: "do any two lines cross inside a strip?" },
              { title: "Power Transmission (Hard)", url: "https://codeforces.com/problemset/problem/1163/C2", platform: "Codeforces", ref: "CF 1163C2", rating: "1900" },
            ],
          },
          {
            title: "Check if two segments intersect",
            notes: "/cp/geometry/elementary-operations/check-if-two-segments-intersect/",
            problems: [
              { title: "Line Segment Intersection", url: "https://cses.fi/problemset/task/2190", platform: "CSES", ref: "CSES 2190" },
              { title: "Crazy Town", url: "https://codeforces.com/problemset/problem/498/A", platform: "Codeforces", ref: "CF 498A", rating: "1700", hint: "count the lines that separate two points" },
            ],
          },
          {
            title: "Intersection of Segments",
            notes: "/cp/geometry/elementary-operations/intersection-of-segments/",
            problems: [
              { title: "Line Segment Intersection", url: "https://cses.fi/problemset/task/2190", platform: "CSES", ref: "CSES 2190" },
            ],
          },
          {
            title: "Circle-Line Intersection",
            notes: "/cp/geometry/elementary-operations/circle-line-intersection/",
            problems: [
              { title: "Circle Lattice Points", url: "https://atcoder.jp/contests/abc191/tasks/abc191_d", platform: "AtCoder", ref: "AC ABC191 D", rating: "~1953", hint: "half-chord on every horizontal line" },
            ],
          },
          {
            title: "Circle-Circle Intersection",
            notes: "/cp/geometry/elementary-operations/circle-circle-intersection/",
            problems: [
              { title: "Circumferences", url: "https://atcoder.jp/contests/abc259/tasks/abc259_d", platform: "AtCoder", ref: "AC ABC259 D", rating: "~947", hint: "which circles touch or cross, then BFS" },
            ],
          },
          {
            title: "Length of the union of segments",
            notes: "/cp/geometry/elementary-operations/length-of-the-union-of-segments/",
            problems: [
              { title: "Union of Interval", url: "https://atcoder.jp/contests/abc256/tasks/abc256_d", platform: "AtCoder", ref: "AC ABC256 D", rating: "~546", hint: "merge intervals" },
              { title: "Area of Rectangles", url: "https://cses.fi/problemset/task/1741", platform: "CSES", ref: "CSES 1741" },
              { title: "Covered Points Count", url: "https://codeforces.com/problemset/problem/1000/C", platform: "Codeforces", ref: "CF 1000C", rating: "1700", hint: "sweep over endpoints, length per cover count" },
            ],
          },
        ],
      },
      {
        title: "Polygons",
        topics: [
          {
            title: "Oriented area of a triangle",
            notes: "/cp/geometry/polygons/oriented-area-of-a-triangle/",
            problems: [
              { title: "Convex Quadrilateral", url: "https://atcoder.jp/contests/abc266/tasks/abc266_c", platform: "AtCoder", ref: "AC ABC266 C", rating: "~516", hint: "the sign of every turn" },
            ],
          },
          {
            title: "Area of simple polygon",
            notes: "/cp/geometry/polygons/area-of-simple-polygon/",
            problems: [
              { title: "Polygon Area", url: "https://cses.fi/problemset/task/2191", platform: "CSES", ref: "CSES 2191" },
              { title: "Gerald's Hexagon", url: "https://codeforces.com/problemset/problem/559/A", platform: "Codeforces", ref: "CF 559A", rating: "1600", hint: "area of a hexagon in unit triangles" },
            ],
          },
          {
            title: "Check if points belong to the convex polygon in O(log N)",
            notes: "/cp/geometry/polygons/check-if-points-belong-to-the-convex-polygon-in-o-log-n/",
            problems: [
              { title: "Vasya and Cornfield", url: "https://codeforces.com/problemset/problem/1030/B", platform: "Codeforces", ref: "CF 1030B", rating: "1100", hint: "point in a rotated rectangle" },
            ],
          },
          {
            title: "Minkowski sum of convex polygons",
            notes: "/cp/geometry/polygons/minkowski-sum-of-convex-polygons/",
            problems: [
              { title: "Aerodynamic", url: "https://codeforces.com/problemset/problem/1299/B", platform: "Codeforces", ref: "CF 1299B", rating: "1800", hint: "the sum of P and -P: when is it similar to P?" },
            ],
          },
          {
            title: "Pick's Theorem - area of lattice polygons",
            notes: "/cp/geometry/polygons/picks-theorem-area-of-lattice-polygons/",
            problems: [
              { title: "Polygon Lattice Points", url: "https://cses.fi/problemset/task/2193", platform: "CSES", ref: "CSES 2193" },
              { title: "Vasya and Triangle", url: "https://codeforces.com/problemset/problem/1030/D", platform: "Codeforces", ref: "CF 1030D", rating: "1800", hint: "lattice triangle with a given area" },
            ],
          },
          {
            title: "Lattice points of non-lattice polygon",
            notes: "/cp/geometry/polygons/lattice-points-of-non-lattice-polygon/",
            problems: [
              { title: "Floor Sum", url: "https://atcoder.jp/contests/practice2/tasks/practice2_c", platform: "AtCoder", ref: "AC Library Practice C", hint: "floor sum" },
              { title: "Circle Lattice Points", url: "https://atcoder.jp/contests/abc191/tasks/abc191_d", platform: "AtCoder", ref: "AC ABC191 D", rating: "~1953", hint: "lattice points in a circle, column by column" },
            ],
          },
        ],
      },
      {
        title: "Convex hull",
        topics: [
          {
            title: "Convex hull construction",
            notes: "/cp/geometry/convex-hull/convex-hull-construction/",
            problems: [
              { title: "Convex Hull", url: "https://cses.fi/problemset/task/2195", platform: "CSES", ref: "CSES 2195", hint: "Keep collinear points" },
              { title: "Erect the Fence", url: "https://leetcode.com/problems/erect-the-fence/", platform: "LeetCode", ref: "LC 587", rating: "Hard" },
              { title: "Water Balance", url: "https://codeforces.com/problemset/problem/1299/C", platform: "Codeforces", ref: "CF 1299C", rating: "2100", hint: "Lower hull of prefix sums" },
            ],
          },
          {
            title: "Convex hull trick and Li Chao tree",
            notes: "/cp/geometry/convex-hull/convex-hull-trick-and-li-chao-tree/",
            problems: [
              { title: "Frog 3", url: "https://atcoder.jp/contests/dp/tasks/dp_z", platform: "AtCoder", ref: "AC DP Z", hint: "The worked example above" },
              { title: "Monster Game II", url: "https://cses.fi/problemset/task/2085", platform: "CSES", ref: "CSES 2085", hint: "Li Chao (arbitrary order)" },
              { title: "Kalila and Dimna in the Logging Industry", url: "https://codeforces.com/problemset/problem/319/C", platform: "Codeforces", ref: "CF 319C", rating: "2100", hint: "Classic CHT DP" },
              { title: "Water Balance", url: "https://codeforces.com/problemset/problem/1299/C", platform: "Codeforces", ref: "CF 1299C", rating: "2100", hint: "Lower hull of points, the same stack" },
            ],
          },
        ],
      },
      {
        title: "Sweep-line",
        topics: [
          {
            title: "Search for a pair of intersecting segments",
            notes: "/cp/geometry/sweep-line/search-for-a-pair-of-intersecting-segments/",
            problems: [
              { title: "Chord Crossing", url: "https://atcoder.jp/contests/abc405/tasks/abc405_f", platform: "AtCoder", ref: "AC ABC405 F", rating: "~1588", hint: "count crossing chords offline with a BIT" },
              { title: "The Skyline Problem", url: "https://leetcode.com/problems/the-skyline-problem/", platform: "LeetCode", ref: "LC 218", rating: "Hard", hint: "multiset of active heights" },
            ],
          },
        ],
      },
      {
        title: "Planar graphs",
        topics: [
          {
            title: "Point location in O(log N)",
            notes: "/cp/geometry/planar-graphs/point-location-in-o-log-n/",
            problems: [
              { title: "Point in Polygon", url: "https://cses.fi/problemset/task/2192", platform: "CSES", ref: "CSES 2192", hint: "the single-polygon special case" },
            ],
          },
        ],
      },
      {
        title: "Miscellaneous",
        topics: [
          {
            title: "Finding the nearest pair of points",
            notes: "/cp/geometry/miscellaneous/finding-the-nearest-pair-of-points/",
            problems: [
              { title: "Minimum Euclidean Distance", url: "https://cses.fi/problemset/task/2194", platform: "CSES", ref: "CSES 2194", hint: "output the squared distance" },
            ],
          },
          {
            title: "Manhattan Distance",
            notes: "/cp/geometry/miscellaneous/manhattan-distance/",
            problems: [
              { title: "Dist Max", url: "https://atcoder.jp/contests/abc178/tasks/abc178_e", platform: "AtCoder", ref: "AC ABC178 E", rating: "~1054", hint: "Farthest pair by rotation" },
              { title: "Stick Lengths", url: "https://cses.fi/problemset/task/1074", platform: "CSES", ref: "CSES 1074" },
              { title: "Eastern Exhibition", url: "https://codeforces.com/problemset/problem/1486/B", platform: "Codeforces", ref: "CF 1486B", rating: "1500", hint: "Medians in both axes" },
              { title: "Manhattan Pairs", url: "https://codeforces.com/problemset/problem/2122/C", platform: "Codeforces", ref: "CF 2122C", rating: "1700", hint: "Pair points for the largest total distance" },
              { title: "Min Cost to Connect All Points", url: "https://leetcode.com/problems/min-cost-to-connect-all-points/", platform: "LeetCode", ref: "LC 1584", rating: "1858" },
              { title: "Lena and Matrix", url: "https://codeforces.com/problemset/problem/1689/D", platform: "Codeforces", ref: "CF 1689D", rating: "1900", hint: "Farthest cells by x + y and x - y" },
            ],
          },
          {
            title: "Minimum Enclosing Circle",
            notes: "/cp/geometry/miscellaneous/minimum-enclosing-circle/",
            problems: [
              { title: "The Meeting Place Cannot Be Changed", url: "https://codeforces.com/problemset/problem/780/B", platform: "Codeforces", ref: "CF 780B", rating: "1600", hint: "the 1D version: minimise the maximum time" },
              { title: "Enclose All", url: "https://atcoder.jp/contests/abc151/tasks/abc151_f", platform: "AtCoder", ref: "AC ABC151 F", rating: "~1671", hint: "the MEC" },
              { title: "Maximum Number of Darts Inside of a Circular Dartboard", url: "https://leetcode.com/problems/maximum-number-of-darts-inside-of-a-circular-dartboard/", platform: "LeetCode", ref: "LC 1453", rating: "2202" },
            ],
          },
        ],
      },
    ],
  },
  {
    title: "Graphs",
    topics: [
      {
        title: "Graph traversal",
        topics: [
          {
            title: "Breadth First Search",
            notes: "/cp/graphs/graph-traversal/breadth-first-search/",
            problems: [
              { title: "Third Avenue", url: "https://atcoder.jp/contests/abc184/tasks/abc184_e", platform: "AtCoder", ref: "AC ABC184 E", rating: "~1418", hint: "BFS with teleporters" },
              { title: "Solve The Maze", url: "https://codeforces.com/problemset/problem/1365/D", platform: "Codeforces", ref: "CF 1365D", rating: "1700", hint: "Grid BFS from the exit" },
              { title: "Shortest Cycle", url: "https://codeforces.com/problemset/problem/1205/B", platform: "Codeforces", ref: "CF 1205B", rating: "1900", hint: "Shortest cycle" },
              { title: "Nearest Opposite Parity", url: "https://codeforces.com/problemset/problem/1272/E", platform: "Codeforces", ref: "CF 1272E", rating: "1900", hint: "Multi-source BFS on the reversed graph" },
            ],
          },
          {
            title: "Depth First Search",
            notes: "/cp/graphs/graph-traversal/depth-first-search/",
            problems: [
              { title: "Subtree Queries", url: "https://cses.fi/problemset/task/1137", platform: "CSES", ref: "CSES 1137" },
              { title: "Tree Queries", url: "https://codeforces.com/problemset/problem/1328/E", platform: "Codeforces", ref: "CF 1328E", rating: "1900", hint: "ancestor checks with tin/tout" },
              { title: "Danil and a Part-time Job", url: "https://codeforces.com/problemset/problem/877/E", platform: "Codeforces", ref: "CF 877E", rating: "2000", hint: "subtree updates on the Euler tour order" },
              { title: "Coloring Edges", url: "https://codeforces.com/problemset/problem/1217/D", platform: "Codeforces", ref: "CF 1217D", rating: "2100", hint: "directed cycle via back edges" },
            ],
          },
        ],
      },
      {
        title: "Connected components, bridges, articulations points",
        topics: [
          {
            title: "Finding Connected Components",
            notes: "/cp/graphs/connected-components-bridges-articulations-points/finding-connected-components/",
            problems: [
              { title: "The Lakes", url: "https://codeforces.com/problemset/problem/1829/E", platform: "Codeforces", ref: "CF 1829E", rating: "1100", hint: "grid components" },
              { title: "Building Roads", url: "https://cses.fi/problemset/task/1666", platform: "CSES", ref: "CSES 1666" },
              { title: "Counting Rooms", url: "https://cses.fi/problemset/task/1192", platform: "CSES", ref: "CSES 1192" },
              { title: "Cyclic Components", url: "https://codeforces.com/problemset/problem/977/E", platform: "Codeforces", ref: "CF 977E", rating: "1500", hint: "components where every degree is 2" },
            ],
          },
          {
            title: "Finding Bridges in O(N+M)",
            notes: "/cp/graphs/connected-components-bridges-articulations-points/finding-bridges-in-o-n-m/",
            problems: [
              { title: "Bridge", url: "https://atcoder.jp/contests/abc075/tasks/abc075_c", platform: "AtCoder", ref: "AC ABC075 C", rating: "~1067", hint: "Count the bridges" },
              { title: "Non-academic Problem", url: "https://codeforces.com/problemset/problem/1986/F", platform: "Codeforces", ref: "CF 1986F", rating: "1900", hint: "Best bridge to remove" },
              { title: "Microcycle", url: "https://codeforces.com/problemset/problem/1927/F", platform: "Codeforces", ref: "CF 1927F", rating: "1900", hint: "An edge is on a cycle if it is not a bridge" },
              { title: "We Need More Bosses", url: "https://codeforces.com/problemset/problem/1000/E", platform: "Codeforces", ref: "CF 1000E", rating: "2100", hint: "Bridge tree diameter" },
            ],
          },
          {
            title: "Finding Articulation Points in O(N+M)",
            notes: "/cp/graphs/connected-components-bridges-articulations-points/finding-articulation-points-in-o-n-m/",
            problems: [
              { title: "Necessary Cities", url: "https://cses.fi/problemset/task/2077", platform: "CSES", ref: "CSES 2077", hint: "List the cut vertices" },
              { title: "Non-academic Problem", url: "https://codeforces.com/problemset/problem/1986/F", platform: "Codeforces", ref: "CF 1986F", rating: "1900", hint: "Bridges + subtree sizes (related)" },
            ],
          },
          {
            title: "Strongly Connected Components and Condensation Graph",
            notes: "/cp/graphs/connected-components-bridges-articulations-points/strongly-connected-components-and-condensation-graph/",
            problems: [
              { title: "Reachability in Functional Graph", url: "https://atcoder.jp/contests/abc357/tasks/abc357_e", platform: "AtCoder", ref: "AC ABC357 E", rating: "~1295", hint: "reachability when every vertex has one edge" },
              { title: "Flight Routes Check", url: "https://cses.fi/problemset/task/1682", platform: "CSES", ref: "CSES 1682" },
              { title: "Coin Collector", url: "https://cses.fi/problemset/task/1686", platform: "CSES", ref: "CSES 1686" },
              { title: "Endless Walk", url: "https://atcoder.jp/contests/abc245/tasks/abc245_f", platform: "AtCoder", ref: "AC ABC245 F", rating: "~1451", hint: "vertices that can reach a cycle" },
              { title: "Checkposts", url: "https://codeforces.com/problemset/problem/427/C", platform: "Codeforces", ref: "CF 427C", rating: "1700" },
              { title: "Transitive Graph", url: "https://codeforces.com/problemset/problem/1900/E", platform: "Codeforces", ref: "CF 1900E", rating: "2100", hint: "longest path over the condensation" },
            ],
          },
          {
            title: "Strong Orientation",
            notes: "/cp/graphs/connected-components-bridges-articulations-points/strong-orientation/",
            problems: [
              { title: "Strongly Connected City", url: "https://codeforces.com/problemset/problem/475/B", platform: "Codeforces", ref: "CF 475B", rating: "1400", hint: "is this grid orientation strongly connected?" },
              { title: "Directing Edges", url: "https://codeforces.com/problemset/problem/1385/E", platform: "Codeforces", ref: "CF 1385E", rating: "2000", hint: "orient edges to keep the graph acyclic, for contrast" },
            ],
          },
        ],
      },
      {
        title: "Single-source shortest paths",
        topics: [
          {
            title: "Dijkstra - finding shortest paths from given vertex",
            notes: "/cp/graphs/single-source-shortest-paths/dijkstra-finding-shortest-paths-from-given-vertex/",
            problems: [
              { title: "Flight Discount", url: "https://cses.fi/problemset/task/1195", platform: "CSES", ref: "CSES 1195" },
              { title: "Come Back Quickly", url: "https://atcoder.jp/contests/abc191/tasks/abc191_e", platform: "AtCoder", ref: "AC ABC191 E", rating: "~1323", hint: "shortest cycle through each vertex" },
              { title: "Bicycles", url: "https://codeforces.com/problemset/problem/1915/G", platform: "Codeforces", ref: "CF 1915G", rating: "1800", hint: "Dijkstra on (vertex, best bicycle)" },
              { title: "Dijkstra?", url: "https://codeforces.com/problemset/problem/20/C", platform: "Codeforces", ref: "CF 20C", rating: "1900" },
              { title: "Reducing Delivery Cost", url: "https://codeforces.com/problemset/problem/1433/G", platform: "Codeforces", ref: "CF 1433G", rating: "2100", hint: "Dijkstra from every vertex" },
            ],
          },
          {
            title: "Dijkstra on sparse graphs",
            notes: "/cp/graphs/single-source-shortest-paths/dijkstra-on-sparse-graphs/",
            problems: [
              { title: "Come Back Quickly", url: "https://atcoder.jp/contests/abc191/tasks/abc191_e", platform: "AtCoder", ref: "AC ABC191 E", rating: "~1323" },
              { title: "Edge Deletion", url: "https://codeforces.com/problemset/problem/1076/D", platform: "Codeforces", ref: "CF 1076D", rating: "1800", hint: "keep edges of the shortest-path tree" },
            ],
          },
          {
            title: "Bellman-Ford - finding shortest paths with negative weights",
            notes: "/cp/graphs/single-source-shortest-paths/bellman-ford-finding-shortest-paths-with-negative-weights/",
            problems: [
              { title: "High Score", url: "https://cses.fi/problemset/task/1673", platform: "CSES", ref: "CSES 1673", hint: "Affected vertices" },
              { title: "Coins Respawn", url: "https://atcoder.jp/contests/abc137/tasks/abc137_e", platform: "AtCoder", ref: "AC ABC137 E", rating: "~1740", hint: "Positive cycles that can reach the end" },
              { title: "Score Attack", url: "https://atcoder.jp/contests/abc061/tasks/abc061_d", platform: "AtCoder", ref: "AC ABC061 D", rating: "~1838", hint: "Longest path, detect positive cycles" },
              { title: "Specified Range Sums", url: "https://atcoder.jp/contests/abc404/tasks/abc404_g", platform: "AtCoder", ref: "AC ABC404 G", rating: "~1894", hint: "Difference constraints" },
            ],
          },
          {
            title: "0-1 BFS",
            notes: "/cp/graphs/single-source-shortest-paths/0-1-bfs/",
            problems: [
              { title: "Wizard in Maze", url: "https://atcoder.jp/contests/abc176/tasks/abc176_d", platform: "AtCoder", ref: "AC ABC176 D", rating: "~1248", hint: "walking = 0, magic = 1" },
              { title: "Stronger Takahashi", url: "https://atcoder.jp/contests/abc213/tasks/abc213_e", platform: "AtCoder", ref: "AC ABC213 E", rating: "~1423", hint: "free moves and punches" },
              { title: "Minimum Cost to Make at Least One Valid Path in a Grid", url: "https://leetcode.com/problems/minimum-cost-to-make-at-least-one-valid-path-in-a-grid/", platform: "LeetCode", ref: "LC 1368", rating: "2069", hint: "follow arrow = 0, other directions = 1" },
              { title: "Minimum Obstacle Removal", url: "https://leetcode.com/problems/minimum-obstacle-removal-to-reach-corner/", platform: "LeetCode", ref: "LC 2290", rating: "2138", hint: "entering an empty cell = 0, a wall = 1" },
            ],
          },
        ],
      },
      {
        title: "All-pairs shortest paths",
        topics: [
          {
            title: "Floyd-Warshall - finding all shortest paths",
            notes: "/cp/graphs/all-pairs-shortest-paths/floyd-warshall-finding-all-shortest-paths/",
            problems: [
              { title: "Edge Deletion", url: "https://atcoder.jp/contests/abc243/tasks/abc243_e", platform: "AtCoder", ref: "AC ABC243 E", rating: "~1637", hint: "Find edges no shortest path needs" },
              { title: "Greg and Graph", url: "https://codeforces.com/problemset/problem/295/B", platform: "Codeforces", ref: "CF 295B", rating: "1700", hint: "Reverse-order phases" },
              { title: "Anna, Svyatoslav and Maps", url: "https://codeforces.com/problemset/problem/1204/C", platform: "Codeforces", ref: "CF 1204C", rating: "1700", hint: "Floyd + greedy on a path" },
            ],
          },
          {
            title: "Number of paths of fixed length / Shortest paths of fixed length",
            notes: "/cp/graphs/all-pairs-shortest-paths/number-of-paths-of-fixed-length-shortest-paths-of-fixed-length/",
            problems: [
              { title: "Graph Paths I", url: "https://cses.fi/problemset/task/1723", platform: "CSES", ref: "CSES 1723", hint: "count walks" },
              { title: "Magic Gems", url: "https://codeforces.com/problemset/problem/1117/D", platform: "Codeforces", ref: "CF 1117D", rating: "2100", hint: "matrix power on a recurrence" },
            ],
          },
        ],
      },
      {
        title: "Spanning trees",
        topics: [
          {
            title: "Minimum Spanning Tree - Prim's Algorithm",
            notes: "/cp/graphs/spanning-trees/minimum-spanning-tree-prims-algorithm/",
            problems: [
              { title: "Choose Two and Eat One", url: "https://atcoder.jp/contests/abc282/tasks/abc282_e", platform: "AtCoder", ref: "AC ABC282 E", rating: "~1604", hint: "maximum spanning tree on a complete graph" },
              { title: "Make It Connected", url: "https://codeforces.com/problemset/problem/1095/F", platform: "Codeforces", ref: "CF 1095F", rating: "1900", hint: "few useful edges in a complete graph" },
              { title: "Minimum spanning tree for each edge", url: "https://codeforces.com/problemset/problem/609/E", platform: "Codeforces", ref: "CF 609E", rating: "2100" },
            ],
          },
          {
            title: "Minimum Spanning Tree - Kruskal",
            notes: "/cp/graphs/spanning-trees/minimum-spanning-tree-kruskal/",
            problems: [
              { title: "Destruction", url: "https://atcoder.jp/contests/abc218/tasks/abc218_e", platform: "AtCoder", ref: "AC ABC218 E", rating: "~1004", hint: "keep a spanning tree, drop edges with a positive reward" },
              { title: "MST Query", url: "https://atcoder.jp/contests/abc355/tasks/abc355_f", platform: "AtCoder", ref: "AC ABC355 F", rating: "~1924", hint: "keep the MST while edges arrive" },
              { title: "MST Unification", url: "https://codeforces.com/problemset/problem/1108/F", platform: "Codeforces", ref: "CF 1108F", rating: "2100", hint: "make the MST unique" },
            ],
          },
          {
            title: "Minimum Spanning Tree - Kruskal with Disjoint Set Union",
            notes: "/cp/graphs/spanning-trees/minimum-spanning-tree-kruskal-with-disjoint-set-union/",
            problems: [
              { title: "New Roads Queries", url: "https://cses.fi/problemset/task/2101", platform: "CSES", ref: "CSES 2101", hint: "KRT / parallel BS" },
              { title: "MST + 1", url: "https://atcoder.jp/contests/abc235/tasks/abc235_e", platform: "AtCoder", ref: "AC ABC235 E", rating: "~1304", hint: "Kruskal, with one extra edge per query" },
              { title: "Path Queries", url: "https://codeforces.com/problemset/problem/1213/G", platform: "Codeforces", ref: "CF 1213G", rating: "1800", hint: "Offline Kruskal" },
              { title: "Range Connect MST", url: "https://atcoder.jp/contests/abc364/tasks/abc364_f", platform: "AtCoder", ref: "AC ABC364 F", rating: "~1878", hint: "MST with range edges" },
              { title: "Vlad and the Mountains", url: "https://codeforces.com/problemset/problem/1851/G", platform: "Codeforces", ref: "CF 1851G", rating: "2000", hint: "Offline queries by threshold" },
            ],
          },
          {
            title: "Second best Minimum Spanning Tree - Using Kruskal and Lowest Common Ancestor",
            notes: "/cp/graphs/spanning-trees/second-best-minimum-spanning-tree-using-kruskal-and-lowest-common-ancestor/",
            problems: [
              { title: "MST + 1", url: "https://atcoder.jp/contests/abc235/tasks/abc235_e", platform: "AtCoder", ref: "AC ABC235 E", rating: "~1304", hint: "would one more edge enter the MST?" },
              { title: "Minimum spanning tree for each edge", url: "https://codeforces.com/problemset/problem/609/E", platform: "Codeforces", ref: "CF 609E", rating: "2100", hint: "the forced-edge variant (same technique)" },
              { title: "MST Unification", url: "https://codeforces.com/problemset/problem/1108/F", platform: "Codeforces", ref: "CF 1108F", rating: "2100", hint: "make the MST unique" },
            ],
          },
          {
            title: "Prüfer code",
            notes: "/cp/graphs/spanning-trees/prufer-code/",
            problems: [
              { title: "Prüfer Code", url: "https://cses.fi/problemset/task/1134", platform: "CSES", ref: "CSES 1134", hint: "decode" },
              { title: "Tree Degree Optimization", url: "https://atcoder.jp/contests/abc359/tasks/abc359_f", platform: "AtCoder", ref: "AC ABC359 F", rating: "~1792", hint: "choose the degrees of a tree freely, as long as they sum to 2n - 2" },
            ],
          },
        ],
      },
      {
        title: "Cycles",
        topics: [
          {
            title: "Checking a graph for acyclicity and finding a cycle in O(M)",
            notes: "/cp/graphs/cycles/checking-a-graph-for-acyclicity-and-finding-a-cycle-in-o-m/",
            problems: [
              { title: "Mad City", url: "https://codeforces.com/problemset/problem/1873/H", platform: "Codeforces", ref: "CF 1873H", rating: "1700", hint: "distance to the only cycle" },
              { title: "Pure", url: "https://atcoder.jp/contests/abc142/tasks/abc142_f", platform: "AtCoder", ref: "AC ABC142 F", rating: "~1919", hint: "directed cycle with no chords" },
              { title: "Directing Edges", url: "https://codeforces.com/problemset/problem/1385/E", platform: "Codeforces", ref: "CF 1385E", rating: "2000" },
              { title: "Coloring Edges", url: "https://codeforces.com/problemset/problem/1217/D", platform: "Codeforces", ref: "CF 1217D", rating: "2100", hint: "split the edges so no colour has a cycle" },
            ],
          },
          {
            title: "Finding a Negative Cycle in the Graph",
            notes: "/cp/graphs/cycles/finding-a-negative-cycle-in-the-graph/",
            problems: [
              { title: "Cycle Finding", url: "https://cses.fi/problemset/task/1197", platform: "CSES", ref: "CSES 1197", hint: "print any negative cycle" },
              { title: "Coins Respawn", url: "https://atcoder.jp/contests/abc137/tasks/abc137_e", platform: "AtCoder", ref: "AC ABC137 E", rating: "~1740", hint: "positive cycles on the way to the end" },
              { title: "Specified Range Sums", url: "https://atcoder.jp/contests/abc404/tasks/abc404_g", platform: "AtCoder", ref: "AC ABC404 G", rating: "~1894", hint: "difference constraints" },
            ],
          },
          {
            title: "Eulerian Path",
            notes: "/cp/graphs/cycles/eulerian-path/",
            problems: [
              { title: "De Bruijn Sequence", url: "https://cses.fi/problemset/task/1692", platform: "CSES", ref: "CSES 1692" },
              { title: "Min Cost String", url: "https://codeforces.com/problemset/problem/1511/D", platform: "Codeforces", ref: "CF 1511D", rating: "1600", hint: "Euler circuit over letter pairs" },
              { title: "Reconstruct Itinerary", url: "https://leetcode.com/problems/reconstruct-itinerary/", platform: "LeetCode", ref: "LC 332", rating: "Hard", hint: "Directed Euler path, lexicographically smallest" },
              { title: "Swap to Rearrange", url: "https://codeforces.com/problemset/problem/2192/E", platform: "Codeforces", ref: "CF 2192E", rating: "2100", hint: "orient edges along Euler circuits" },
              { title: "Cracking the Safe", url: "https://leetcode.com/problems/cracking-the-safe/", platform: "LeetCode", ref: "LC 753", rating: "2274", hint: "Vertices = (k−1)-length strings, edges = k-length strings, then an Euler circuit" },
            ],
          },
        ],
      },
      {
        title: "Lowest common ancestor",
        topics: [
          {
            title: "Lowest Common Ancestor",
            notes: "/cp/graphs/lowest-common-ancestor/lowest-common-ancestor/",
            problems: [
              { title: "Company Queries II", url: "https://cses.fi/problemset/task/1688", platform: "CSES", ref: "CSES 1688", hint: "LCA" },
              { title: "Tree Queries", url: "https://codeforces.com/problemset/problem/1328/E", platform: "Codeforces", ref: "CF 1328E", rating: "1900", hint: "Ancestor checks" },
              { title: "1-Trees and Queries", url: "https://codeforces.com/problemset/problem/1304/E", platform: "Codeforces", ref: "CF 1304E", rating: "2000", hint: "Distances with one extra edge" },
              { title: "A and B and Lecture Rooms", url: "https://codeforces.com/problemset/problem/519/E", platform: "Codeforces", ref: "CF 519E", rating: "2100", hint: "Midpoint of a path via LCA" },
            ],
          },
          {
            title: "Lowest Common Ancestor - Binary Lifting",
            notes: "/cp/graphs/lowest-common-ancestor/lowest-common-ancestor-binary-lifting/",
            problems: [
              { title: "Teleporter", url: "https://atcoder.jp/contests/abc167/tasks/abc167_d", platform: "AtCoder", ref: "AC ABC167 D", rating: "~754", hint: "Functional graph" },
              { title: "Putting Candies", url: "https://atcoder.jp/contests/abc241/tasks/abc241_e", platform: "AtCoder", ref: "AC ABC241 E", rating: "~1248", hint: "Doubling with sums" },
              { title: "Planets Queries I", url: "https://cses.fi/problemset/task/1750", platform: "CSES", ref: "CSES 1750" },
              { title: "Company Queries II", url: "https://cses.fi/problemset/task/1688", platform: "CSES", ref: "CSES 1688", hint: "LCA" },
              { title: "1-Trees and Queries", url: "https://codeforces.com/problemset/problem/1304/E", platform: "Codeforces", ref: "CF 1304E", rating: "2000", hint: "Tree distances" },
              { title: "Passable Paths (hard)", url: "https://codeforces.com/problemset/problem/1702/G2", platform: "Codeforces", ref: "CF 1702G2", rating: "2000", hint: "LCA reasoning" },
              { title: "Minimum spanning tree for each edge", url: "https://codeforces.com/problemset/problem/609/E", platform: "Codeforces", ref: "CF 609E", rating: "2100", hint: "Path max" },
            ],
          },
          {
            title: "Solve RMQ by finding LCA",
            notes: "/cp/graphs/lowest-common-ancestor/solve-rmq-by-finding-lca/",
            problems: [
              { title: "Permutation Transformation", url: "https://codeforces.com/problemset/problem/1490/D", platform: "Codeforces", ref: "CF 1490D", rating: "1200", hint: "build a max-Cartesian tree" },
              { title: "Array Collapse", url: "https://codeforces.com/problemset/problem/1913/D", platform: "Codeforces", ref: "CF 1913D", rating: "2100", hint: "Cartesian-tree DP" },
            ],
          },
          {
            title: "Lowest Common Ancestor - Tarjan's off-line algorithm",
            notes: "/cp/graphs/lowest-common-ancestor/lowest-common-ancestor-tarjans-off-line-algorithm/",
            problems: [
              { title: "1-Trees and Queries", url: "https://codeforces.com/problemset/problem/1304/E", platform: "Codeforces", ref: "CF 1304E", rating: "2000", hint: "distances between query pairs" },
              { title: "A and B and Lecture Rooms", url: "https://codeforces.com/problemset/problem/519/E", platform: "Codeforces", ref: "CF 519E", rating: "2100", hint: "LCA + k-th ancestor" },
            ],
          },
        ],
      },
      {
        title: "Flows and related problems",
        topics: [
          {
            title: "Maximum flow - Ford-Fulkerson and Edmonds-Karp",
            notes: "/cp/graphs/flows-and-related-problems/maximum-flow-ford-fulkerson-and-edmonds-karp/",
            problems: [
              { title: "Download Speed", url: "https://cses.fi/problemset/task/1694", platform: "CSES", ref: "CSES 1694", hint: "Max flow" },
              { title: "Treasure Island", url: "https://codeforces.com/problemset/problem/1214/D", platform: "Codeforces", ref: "CF 1214D", rating: "1900", hint: "Min vertex cut on a grid" },
              { title: "Vlad and Trouble at MIT", url: "https://codeforces.com/problemset/problem/1926/G", platform: "Codeforces", ref: "CF 1926G", rating: "1900", hint: "Min cut on a tree (a DP also works)" },
              { title: "Array and Operations", url: "https://codeforces.com/problemset/problem/498/C", platform: "Codeforces", ref: "CF 498C", rating: "2100", hint: "Bipartite matching per prime" },
              { title: "Soldier and Traveling", url: "https://codeforces.com/problemset/problem/546/E", platform: "Codeforces", ref: "CF 546E", rating: "2100", hint: "Max flow + reconstruction" },
            ],
          },
          {
            title: "Maximum flow - Dinic's algorithm",
            notes: "/cp/graphs/flows-and-related-problems/maximum-flow-dinics-algorithm/",
            problems: [
              { title: "Distinct Routes", url: "https://cses.fi/problemset/task/1711", platform: "CSES", ref: "CSES 1711", hint: "Flow decomposition into paths" },
              { title: "Treasure Island", url: "https://codeforces.com/problemset/problem/1214/D", platform: "Codeforces", ref: "CF 1214D", rating: "1900", hint: "Min vertex cut on a grid" },
              { title: "Array and Operations", url: "https://codeforces.com/problemset/problem/498/C", platform: "Codeforces", ref: "CF 498C", rating: "2100", hint: "Matching per prime" },
              { title: "Soldier and Traveling", url: "https://codeforces.com/problemset/problem/546/E", platform: "Codeforces", ref: "CF 546E", rating: "2100", hint: "Max flow + reconstruction" },
            ],
          },
          {
            title: "Minimum-cost flow",
            notes: "/cp/graphs/flows-and-related-problems/minimum-cost-flow/",
            problems: [
              { title: "Parcel Delivery", url: "https://cses.fi/problemset/task/2121", platform: "CSES", ref: "CSES 2121", hint: "send exactly k units at min cost" },
              { title: "Chef Monocarp", url: "https://codeforces.com/problemset/problem/1437/C", platform: "Codeforces", ref: "CF 1437C", rating: "1800", hint: "assignment as a flow" },
              { title: "Armchairs", url: "https://codeforces.com/problemset/problem/1525/D", platform: "Codeforces", ref: "CF 1525D", rating: "1800", hint: "assignment on a line (a DP is simpler)" },
            ],
          },
          {
            title: "Assignment problem",
            notes: "/cp/graphs/flows-and-related-problems/assignment-problem/",
            problems: [
              { title: "Task Assignment", url: "https://cses.fi/problemset/task/2129", platform: "CSES", ref: "CSES 2129" },
              { title: "Matching", url: "https://atcoder.jp/contests/dp/tasks/dp_o", platform: "AtCoder", ref: "AC DP O", hint: "count the assignments with a bitmask DP" },
              { title: "Chef Monocarp", url: "https://codeforces.com/problemset/problem/1437/C", platform: "Codeforces", ref: "CF 1437C", rating: "1800", hint: "dishes to time slots" },
            ],
          },
        ],
      },
      {
        title: "Matchings and related problems",
        topics: [
          {
            title: "Bipartite Graph Check",
            notes: "/cp/graphs/matchings-and-related-problems/bipartite-graph-check/",
            problems: [
              { title: "Building Teams", url: "https://cses.fi/problemset/task/1668", platform: "CSES", ref: "CSES 1668" },
              { title: "Split Into Two Sets", url: "https://codeforces.com/problemset/problem/1702/E", platform: "Codeforces", ref: "CF 1702E", rating: "1600", hint: "split into two sets" },
              { title: "Beautiful Graph", url: "https://codeforces.com/problemset/problem/1093/D", platform: "Codeforces", ref: "CF 1093D", rating: "1700", hint: "count colourings with weights" },
            ],
          },
          {
            title: "Kuhn's Algorithm - Maximum Bipartite Matching",
            notes: "/cp/graphs/matchings-and-related-problems/kuhns-algorithm-maximum-bipartite-matching/",
            problems: [
              { title: "2D Plane 2N Points", url: "https://atcoder.jp/contests/arc092/tasks/arc092_a", platform: "AtCoder", ref: "AC ARC092 C", rating: "~1268", hint: "Small matching" },
              { title: "Coin Grid", url: "https://cses.fi/problemset/task/1709", platform: "CSES", ref: "CSES 1709", hint: "Min vertex cover (König)" },
              { title: "Chef Monocarp", url: "https://codeforces.com/problemset/problem/1437/C", platform: "Codeforces", ref: "CF 1437C", rating: "1800", hint: "Small weighted version" },
              { title: "Array and Operations", url: "https://codeforces.com/problemset/problem/498/C", platform: "Codeforces", ref: "CF 498C", rating: "2100", hint: "Matching per prime" },
            ],
          },
          {
            title: "Hungarian Algorithm",
            notes: "/cp/graphs/matchings-and-related-problems/hungarian-algorithm/",
            problems: [
              { title: "Task Assignment", url: "https://cses.fi/problemset/task/2129", platform: "CSES", ref: "CSES 2129" },
              { title: "Chef Monocarp", url: "https://codeforces.com/problemset/problem/1437/C", platform: "Codeforces", ref: "CF 1437C", rating: "1800", hint: "assign dishes to time slots" },
            ],
          },
        ],
      },
      {
        title: "Miscellaneous",
        topics: [
          {
            title: "Topological Sorting",
            notes: "/cp/graphs/miscellaneous/topological-sorting/",
            problems: [
              { title: "Restricted Permutation", url: "https://atcoder.jp/contests/abc223/tasks/abc223_d", platform: "AtCoder", ref: "AC ABC223 D", rating: "~1069", hint: "smallest topological order" },
              { title: "Find Permutation", url: "https://atcoder.jp/contests/abc291/tasks/abc291_e", platform: "AtCoder", ref: "AC ABC291 E", rating: "~1069", hint: "is the topological order unique?" },
              { title: "Longest Path", url: "https://atcoder.jp/contests/dp/tasks/dp_g", platform: "AtCoder", ref: "AC DP G", hint: "longest path in a DAG" },
              { title: "Gardener and Tree", url: "https://codeforces.com/problemset/problem/1593/E", platform: "Codeforces", ref: "CF 1593E", rating: "1600", hint: "peel leaves layer by layer" },
              { title: "Substring", url: "https://codeforces.com/problemset/problem/919/D", platform: "Codeforces", ref: "CF 919D", rating: "1700", hint: "DP over a DAG" },
              { title: "Book", url: "https://codeforces.com/problemset/problem/1572/A", platform: "Codeforces", ref: "CF 1572A", rating: "1800", hint: "rounds of reading, or find a cycle" },
              { title: "Selling a Menagerie", url: "https://codeforces.com/problemset/problem/1872/F", platform: "Codeforces", ref: "CF 1872F", rating: "1800", hint: "peel, then break the cycles" },
              { title: "Directing Edges", url: "https://codeforces.com/problemset/problem/1385/E", platform: "Codeforces", ref: "CF 1385E", rating: "2000" },
            ],
          },
          {
            title: "Edge connectivity / Vertex connectivity",
            notes: "/cp/graphs/miscellaneous/edge-connectivity-vertex-connectivity/",
            problems: [
              { title: "Police Chase", url: "https://cses.fi/problemset/task/1695", platform: "CSES", ref: "CSES 1695", hint: "minimum edge cut" },
              { title: "Treasure Island", url: "https://codeforces.com/problemset/problem/1214/D", platform: "Codeforces", ref: "CF 1214D", rating: "1900", hint: "fewest cells that disconnect a grid" },
            ],
          },
          {
            title: "Tree painting",
            notes: "/cp/graphs/miscellaneous/tree-painting/",
            problems: [
              { title: "Path Queries", url: "https://cses.fi/problemset/task/1138", platform: "CSES", ref: "CSES 1138", hint: "vertex values, root-path sums (exactly this trick)" },
              { title: "Distance Queries on a Tree", url: "https://atcoder.jp/contests/abc294/tasks/abc294_g", platform: "AtCoder", ref: "AC ABC294 G", rating: "~1702", hint: "path sums with edge updates" },
            ],
          },
          {
            title: "2-SAT",
            notes: "/cp/graphs/miscellaneous/2-sat/",
            problems: [
              { title: "Giant Pizza", url: "https://cses.fi/problemset/task/1684", platform: "CSES", ref: "CSES 1684", hint: "direct 2-SAT" },
              { title: "Innokenty and a Football League", url: "https://codeforces.com/problemset/problem/780/D", platform: "Codeforces", ref: "CF 780D", rating: "1900", hint: "two choices per team" },
              { title: "±1", url: "https://codeforces.com/problemset/problem/1971/H", platform: "Codeforces", ref: "CF 1971H", rating: "2100", hint: "at most one wrong value per column" },
            ],
          },
          {
            title: "Heavy-light decomposition",
            notes: "/cp/graphs/miscellaneous/heavy-light-decomposition/",
            problems: [
              { title: "Path Queries II", url: "https://cses.fi/problemset/task/2134", platform: "CSES", ref: "CSES 2134", hint: "path max + point update (exactly the code above)" },
              { title: "Distance Queries on a Tree", url: "https://atcoder.jp/contests/abc294/tasks/abc294_g", platform: "AtCoder", ref: "AC ABC294 G", rating: "~1702", hint: "edge version" },
              { title: "Water Tree", url: "https://codeforces.com/problemset/problem/343/D", platform: "Codeforces", ref: "CF 343D", rating: "2100", hint: "subtree assign + path assign" },
              { title: "Minimum spanning tree for each edge", url: "https://codeforces.com/problemset/problem/609/E", platform: "Codeforces", ref: "CF 609E", rating: "2100", hint: "maximum edge on a path" },
            ],
          },
          {
            title: "Centroid decomposition",
            notes: "/cp/graphs/miscellaneous/centroid-decomposition/",
            problems: [
              { title: "Fixed-Length Paths I", url: "https://cses.fi/problemset/task/2080", platform: "CSES", ref: "CSES 2080", hint: "exactly this page's code" },
              { title: "Distance in Tree", url: "https://codeforces.com/problemset/problem/161/D", platform: "Codeforces", ref: "CF 161D", rating: "1800" },
              { title: "Count Paths", url: "https://codeforces.com/problemset/problem/1923/E", platform: "Codeforces", ref: "CF 1923E", rating: "2000", hint: "count paths by the colour of their ends" },
            ],
          },
        ],
      },
    ],
  },
  {
    title: "Miscellaneous",
    topics: [
      {
        title: "Sequences",
        topics: [
          {
            title: "RMQ task (Range Minimum Query - the smallest element in an interval)",
            notes: "/cp/miscellaneous/sequences/rmq-task-range-minimum-query-the-smallest-element-in-an-interval/",
            problems: [
              { title: "Dynamic Range Minimum Queries", url: "https://cses.fi/problemset/task/1649", platform: "CSES", ref: "CSES 1649" },
              { title: "Rorororobot", url: "https://codeforces.com/problemset/problem/1709/D", platform: "Codeforces", ref: "CF 1709D", rating: "1700", hint: "static range maximum" },
              { title: "R2D2 and Droid Army", url: "https://codeforces.com/problemset/problem/514/D", platform: "Codeforces", ref: "CF 514D", rating: "2000", hint: "range maximum + two pointers" },
              { title: "Cashback", url: "https://codeforces.com/problemset/problem/940/E", platform: "Codeforces", ref: "CF 940E", rating: "2000", hint: "fixed-window minimum" },
              { title: "Array Partition", url: "https://codeforces.com/problemset/problem/1454/F", platform: "Codeforces", ref: "CF 1454F", rating: "2100", hint: "sparse table + binary search" },
            ],
          },
          {
            title: "Search the subsegment with the maximum/minimum sum",
            notes: "/cp/miscellaneous/sequences/search-the-subsegment-with-the-maximum-minimum-sum/",
            problems: [
              { title: "Subarray Sum Queries", url: "https://cses.fi/problemset/task/1190", platform: "CSES", ref: "CSES 1190", hint: "the segment tree above" },
              { title: "Just Eat It!", url: "https://codeforces.com/problemset/problem/1285/B", platform: "Codeforces", ref: "CF 1285B", rating: "1300", hint: "best proper subsegment" },
              { title: "Maximum Sum on Even Positions", url: "https://codeforces.com/problemset/problem/1373/D", platform: "Codeforces", ref: "CF 1373D", rating: "1600", hint: "Kadane on differences" },
              { title: "Functions again", url: "https://codeforces.com/problemset/problem/788/A", platform: "Codeforces", ref: "CF 788A", rating: "1600", hint: "Kadane with alternating signs" },
              { title: "Gambling", url: "https://codeforces.com/problemset/problem/1692/H", platform: "Codeforces", ref: "CF 1692H", rating: "1700", hint: "Kadane per value" },
              { title: "Maximum Sum Circular Subarray", url: "https://leetcode.com/problems/maximum-sum-circular-subarray/", platform: "LeetCode", ref: "LC 918", rating: "1777" },
              { title: "Max Subarray Sum with One Deletion", url: "https://leetcode.com/problems/maximum-subarray-sum-with-one-deletion/", platform: "LeetCode", ref: "LC 1186", rating: "1799" },
              { title: "Omsk Metro (simple version)", url: "https://codeforces.com/problemset/problem/1843/F1", platform: "Codeforces", ref: "CF 1843F1", rating: "1800", hint: "max and min subsegment on root paths" },
              { title: "Yet Another Subarray Problem", url: "https://codeforces.com/problemset/problem/1197/D", platform: "Codeforces", ref: "CF 1197D", rating: "1900", hint: "a cost for every m elements" },
              { title: "Beautiful Array", url: "https://codeforces.com/problemset/problem/1155/D", platform: "Codeforces", ref: "CF 1155D", rating: "1900" },
            ],
          },
          {
            title: "K-th order statistic in O(N)",
            notes: "/cp/miscellaneous/sequences/k-th-order-statistic-in-o-n/",
            problems: [
              { title: "Least Elements", url: "https://atcoder.jp/contests/abc281/tasks/abc281_e", platform: "AtCoder", ref: "AC ABC281 E", rating: "~1334", hint: "the k smallest elements of a sliding window" },
              { title: "Maximum Median", url: "https://codeforces.com/problemset/problem/1201/C", platform: "Codeforces", ref: "CF 1201C", rating: "1400", hint: "raise the median" },
              { title: "Multiplication Table", url: "https://codeforces.com/problemset/problem/448/D", platform: "Codeforces", ref: "CF 448D", rating: "1800", hint: "k-th in a sorted matrix" },
              { title: "Average and Median", url: "https://atcoder.jp/contests/abc236/tasks/abc236_e", platform: "AtCoder", ref: "AC ABC236 E", rating: "~1893", hint: "binary search on the median" },
            ],
          },
          {
            title: "MEX task (Minimal Excluded element in an array)",
            notes: "/cp/miscellaneous/sequences/mex-task-minimal-excluded-element-in-an-array/",
            problems: [
              { title: "Mex and Update", url: "https://atcoder.jp/contests/abc330/tasks/abc330_e", platform: "AtCoder", ref: "AC ABC330 E", rating: "~1004", hint: "MEX with point updates" },
              { title: "Mex Min", url: "https://atcoder.jp/contests/abc194/tasks/abc194_e", platform: "AtCoder", ref: "AC ABC194 E", rating: "~1088", hint: "smallest MEX over all windows" },
              { title: "MEX maximizing", url: "https://codeforces.com/problemset/problem/1294/D", platform: "Codeforces", ref: "CF 1294D", rating: "1600" },
              { title: "Ehab and Prefix MEXs", url: "https://codeforces.com/problemset/problem/1364/C", platform: "Codeforces", ref: "CF 1364C", rating: "1600", hint: "rebuild an array from prefix MEXs" },
              { title: "MEX and Increments", url: "https://codeforces.com/problemset/problem/1619/E", platform: "Codeforces", ref: "CF 1619E", rating: "1700", hint: "Fill gaps from a stack of spare values" },
              { title: "Replace by MEX", url: "https://codeforces.com/problemset/problem/1375/D", platform: "Codeforces", ref: "CF 1375D", rating: "1900", hint: "recompute the MEX after each change" },
            ],
          },
        ],
      },
      {
        title: "Game Theory",
        topics: [
          {
            title: "Games on arbitrary graphs",
            notes: "/cp/miscellaneous/game-theory/games-on-arbitrary-graphs/",
            problems: [
              { title: "Remove Pairs", url: "https://atcoder.jp/contests/abc354/tasks/abc354_e", platform: "AtCoder", ref: "AC ABC354 E", rating: "~1223", hint: "win/lose states over bitmasks" },
              { title: "Everything Nim", url: "https://codeforces.com/problemset/problem/1965/A", platform: "Codeforces", ref: "CF 1965A", rating: "1400", hint: "who controls the parity?" },
              { title: "Array Game", url: "https://codeforces.com/problemset/problem/1904/C", platform: "Codeforces", ref: "CF 1904C", rating: "1400", hint: "for k ≥ 3 the answer is 0; otherwise try all pairs" },
              { title: "Number Game", url: "https://codeforces.com/problemset/problem/1749/C", platform: "Codeforces", ref: "CF 1749C", rating: "1400", hint: "simulate the best play for both sides" },
              { title: "Even Number Addicts", url: "https://codeforces.com/problemset/problem/1738/C", platform: "Codeforces", ref: "CF 1738C", rating: "1500", hint: "DP over the counts of odd and even numbers" },
              { title: "Permutation Game", url: "https://codeforces.com/problemset/problem/1033/C", platform: "Codeforces", ref: "CF 1033C", rating: "1600", hint: "win/lose states on a DAG" },
              { title: "Letter Picking", url: "https://codeforces.com/problemset/problem/1728/D", platform: "Codeforces", ref: "CF 1728D", rating: "1800", hint: "interval game DP" },
            ],
          },
          {
            title: "Sprague-Grundy theorem. Nim",
            notes: "/cp/miscellaneous/game-theory/sprague-grundy-theorem-nim/",
            problems: [
              { title: "Sequential Nim", url: "https://codeforces.com/problemset/problem/1382/B", platform: "Codeforces", ref: "CF 1382B", rating: "1100", hint: "sequential Nim" },
              { title: "Dividing Game", url: "https://atcoder.jp/contests/abc368/tasks/abc368_f", platform: "AtCoder", ref: "AC ABC368 F", rating: "~1180", hint: "Grundy value = number of prime factors" },
              { title: "Stair Game", url: "https://cses.fi/problemset/task/1099", platform: "CSES", ref: "CSES 1099", hint: "staircase Nim" },
              { title: "Grundy's Game", url: "https://cses.fi/problemset/task/2207", platform: "CSES", ref: "CSES 2207" },
              { title: "Stones", url: "https://atcoder.jp/contests/dp/tasks/dp_k", platform: "AtCoder", ref: "AC DP K", hint: "subtraction game (win/lose table)" },
              { title: "Deleting Divisors", url: "https://codeforces.com/problemset/problem/1537/D", platform: "Codeforces", ref: "CF 1537D", rating: "1700", hint: "find the pattern of losing positions" },
              { title: "Constrained Nim 2", url: "https://atcoder.jp/contests/abc297/tasks/abc297_g", platform: "AtCoder", ref: "AC ABC297 G", rating: "~1834", hint: "Grundy values with a period" },
            ],
          },
        ],
      },
      {
        title: "Schedules",
        topics: [
          {
            title: "Scheduling jobs on one machine",
            notes: "/cp/miscellaneous/schedules/scheduling-jobs-on-one-machine/",
            problems: [
              { title: "Tower", url: "https://atcoder.jp/contests/dp/tasks/dp_x", platform: "AtCoder", ref: "AC DP X", hint: "sort by an exchange argument, then knapsack" },
              { title: "Too Easy Problems", url: "https://codeforces.com/problemset/problem/913/D", platform: "Codeforces", ref: "CF 913D", rating: "1800", hint: "choose jobs under a time limit" },
              { title: "Best Concatenation", url: "https://atcoder.jp/contests/abc268/tasks/abc268_f", platform: "AtCoder", ref: "AC ABC268 F", rating: "~1807", hint: "find the order with an exchange argument" },
              { title: "Complete the Projects (easy)", url: "https://codeforces.com/problemset/problem/1203/F1", platform: "Codeforces", ref: "CF 1203F1", rating: "2100", hint: "exchange argument on requirements" },
            ],
          },
          {
            title: "Scheduling jobs on two machines",
            notes: "/cp/miscellaneous/schedules/scheduling-jobs-on-two-machines/",
            problems: [
              { title: "Maximum Composition", url: "https://atcoder.jp/contests/abc366/tasks/abc366_f", platform: "AtCoder", ref: "AC ABC366 F", rating: "~1819", hint: "the same exchange argument on another objective" },
            ],
          },
          {
            title: "Optimal schedule of jobs given their deadlines and durations",
            notes: "/cp/miscellaneous/schedules/optimal-schedule-of-jobs-given-their-deadlines-and-durations/",
            problems: [
              { title: "Megalomania", url: "https://atcoder.jp/contests/abc131/tasks/abc131_d", platform: "AtCoder", ref: "AC ABC131 D", rating: "~588", hint: "sort by deadline" },
              { title: "Summer Vacation", url: "https://atcoder.jp/contests/abc137/tasks/abc137_d", platform: "AtCoder", ref: "AC ABC137 D", rating: "~1313", hint: "unit-time jobs with a heap" },
              { title: "Potions (Hard)", url: "https://codeforces.com/problemset/problem/1526/C2", platform: "Codeforces", ref: "CF 1526C2", rating: "1600", hint: "the same \"take it, drop the worst\" greedy" },
            ],
          },
        ],
      },
      {
        title: "Miscellaneous",
        topics: [
          {
            title: "Tortoise and Hare Algorithm (Linked List cycle detection)",
            notes: "/cp/miscellaneous/miscellaneous/tortoise-and-hare-algorithm-linked-list-cycle-detection/",
            problems: [
              { title: "Teleporter", url: "https://atcoder.jp/contests/abc167/tasks/abc167_d", platform: "AtCoder", ref: "AC ABC167 D", rating: "~754", hint: "jump k steps with cycle length" },
              { title: "Happy Number", url: "https://leetcode.com/problems/happy-number/", platform: "LeetCode", ref: "LC 202", rating: "Easy" },
              { title: "Find the Duplicate Number", url: "https://leetcode.com/problems/find-the-duplicate-number/", platform: "LeetCode", ref: "LC 287", rating: "Medium" },
              { title: "Directed Roads", url: "https://codeforces.com/problemset/problem/711/D", platform: "Codeforces", ref: "CF 711D", rating: "1900", hint: "count with the cycles of a functional graph" },
            ],
          },
          {
            title: "Josephus Problem",
            notes: "/cp/miscellaneous/miscellaneous/josephus-problem/",
            problems: [
              { title: "Josephus Problem II", url: "https://cses.fi/problemset/task/2163", platform: "CSES", ref: "CSES 2163", hint: "full order with Fenwick; it skips k children, so call eliminationOrder(n, k + 1)" },
              { title: "Josephus Queries", url: "https://cses.fi/problemset/task/2164", platform: "CSES", ref: "CSES 2164", hint: "the i-th removed for k = 2, huge n" },
            ],
          },
          {
            title: "15 Puzzle Game: Existence Of The Solution",
            notes: "/cp/miscellaneous/miscellaneous/15-puzzle-game-existence-of-the-solution/",
            problems: [
              { title: "8 Puzzle on Graph", url: "https://atcoder.jp/contests/abc224/tasks/abc224_d", platform: "AtCoder", ref: "AC ABC224 D", rating: "~1376", hint: "BFS over the states of an 8-puzzle" },
              { title: "Sliding Puzzle", url: "https://leetcode.com/problems/sliding-puzzle/", platform: "LeetCode", ref: "LC 773", rating: "1815" },
              { title: "Yet Another Sorting Problem", url: "https://codeforces.com/problemset/problem/1585/D", platform: "Codeforces", ref: "CF 1585D", rating: "1900", hint: "permutation parity with 3-cycles" },
            ],
          },
          {
            title: "The Stern-Brocot tree and Farey Sequences",
            notes: "/cp/miscellaneous/miscellaneous/the-stern-brocot-tree-and-farey-sequences/",
            problems: [
              { title: "Continued Fractions", url: "https://codeforces.com/problemset/problem/305/B", platform: "Codeforces", ref: "CF 305B", rating: "1700", hint: "compare a fraction with a continued fraction" },
            ],
          },
        ],
      },
    ],
  },
];
