import SectionBlock from "./SectionBlock";
import { dimensions } from "../data/reportData";

export default function Dimensions() {
  return (
    <SectionBlock title="Dimensions">
      <table className="report-table dimensions-table">
        <tbody>
          {dimensions.map((row, i) => (
            <tr key={i}>
              {/* LEFT side */}
              <td className="label-cell">{row.left.label}</td>
              <td className="symbol-cell">{row.left.symbol}</td>
              <td className="value-cell right-align">{row.left.value}</td>
              <td className="unit-cell">{row.left.unit}</td>

              {/* divider */}
              <td className="divider-cell"></td>

              {/* RIGHT side */}
              <td className="label-cell">{row.right.label}</td>
              <td className="symbol-cell">{row.right.symbol}</td>
              <td className="value-cell right-align">{row.right.value}</td>
              <td className="unit-cell">{row.right.unit}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </SectionBlock>
  );
}
