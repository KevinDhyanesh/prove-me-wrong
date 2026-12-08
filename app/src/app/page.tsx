import { listFeatures } from "@/lib/features";
import Analyzer from "./Analyzer";

export default function Page() {
  return (
    <main>
      <h1>Prove Me Wrong</h1>
      <p className="lede">Enter a feature idea. Get the strongest case against building it, using only real user quotes.</p>
      <Analyzer features={listFeatures()} />
    </main>
  );
}
