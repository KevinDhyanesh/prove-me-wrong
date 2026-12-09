import { listFeatures } from "@/lib/features";
import Analyzer from "./Analyzer";
import samples from "@/data/samples.json";

export default function Page() {
  return (
    <main>
      <h1>Prove Me Wrong</h1>
      <p className="lede">Enter a feature idea. Get the strongest case against building it, using only real user quotes.</p>
      <Analyzer features={listFeatures()} samples={samples as Parameters<typeof Analyzer>[0]["samples"]} />
    </main>
  );
}
