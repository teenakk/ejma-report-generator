import SectionBlock from "./SectionBlock";
import { evaluation } from "../data/reportData";

export default function Evaluation() {
  return (
    <SectionBlock title="Evaluation">
      <p className="evaluation-text">{evaluation.text}</p>
    </SectionBlock>
  );
}
