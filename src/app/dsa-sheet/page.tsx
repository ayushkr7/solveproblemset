import type { Metadata } from "next";
import { TopicSheet } from "@/components/topic-sheet/TopicSheet";
import { DSA_SHEET } from "@/data/topic-sheets/dsa";

export const metadata: Metadata = {
  title: "DSA sheet",
  description:
    "Data structures and algorithms problems from LeetCode, Codeforces, CSES and AtCoder, grouped by topic from sorting to advanced strings. Track what you've solved, flag problems to review and keep notes.",
};

export default function DsaSheetPage() {
  return (
    <div className="container page">
      <TopicSheet
        id="dsa"
        eyebrow="Data structures & algorithms"
        title="The DSA"
        lede="Interview and foundation problems, from complexity analysis to advanced strings, in the order to learn them. Tick what you solve, flag what to revisit and note the key idea."
        sheet={DSA_SHEET}
      />
    </div>
  );
}
