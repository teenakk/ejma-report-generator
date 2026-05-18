import SectionBlock from "./SectionBlock";
import { designParameters } from "../data/reportData";

export default function DesignParameters() {
  return (
    <SectionBlock title="Design Parameters">
      <table className="report-table params-table">
        <tbody>
          {designParameters.map((row, i) => (
            <tr key={i}>
              {/* Left side code */}
              <td className="label-cell">{row.left.label}</td>
              {row.left.symbol && (
                <td className="symbol-cell">{row.left.symbol}</td>
              )}
              <td className="value-cell right-align">{row.left.value}</td>
              <td className="unit-cell">{row.left.unit}</td>

              {/* Divider — vertical border between left and right halves */}
              <td className="divider-cell"></td>

              {/* RIGHT side */}
              <td className="label-cell">{row.right.label}</td>
              {row.right.symbol && (
                <td className="symbol-cell">{row.right.symbol}</td>
              )}
              <td className="value-cell right-align">{row.right.value}</td>
              <td className="unit-cell">{row.right.unit}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </SectionBlock>
  );
}
