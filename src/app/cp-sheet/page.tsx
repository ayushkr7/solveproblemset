import type { Metadata } from "next";
import { TopicSheet } from "@/components/topic-sheet/TopicSheet";
import { CP_SHEET } from "@/data/topic-sheets/cp";

export const metadata: Metadata = {
  title: "CP sheet",
  description:
    "Competitive programming problems from Codeforces, AtCoder, CSES and LeetCode, grouped by technique from greedy and number theory to flows. Track what you've solved, flag problems to review and keep notes.",
};

export default function CpSheetPage() {
  return (
    <div className="container page">
      <TopicSheet
        id="cp"
        eyebrow="Competitive programming"
        title="The CP"
        lede="Contest techniques and the problems that teach them, from number theory and segment trees to flows and geometry. Tick what you solve, flag what to revisit and note the key idea."
        sheet={CP_SHEET}
      />
    </div>
  );
}
