import { listFeatures } from "@/lib/features";
import Analyzer from "./Analyzer";
import samples from "@/data/samples.json";

export default function Page() {
  return <Analyzer features={listFeatures()} samples={samples as Parameters<typeof Analyzer>[0]["samples"]} />;
}
