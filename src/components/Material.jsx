import SectionBlock from "./SectionBlock";
import { material } from "../data/reportData";

export default function Material() {
  return (
    <SectionBlock title="Material">
      <table className="report-table material-table">
        <tbody>
          {material.map((row, i) => (
            <tr key={i}>
              {/* Left column */}
              <td className="label-cell">{row.col1.label}</td>
              <td className="value-cell">{row.col1.value}</td>

              {/* Right column */}
              <td className="label-cell">{row.col2.label}</td>
              <td className="value-cell">
                {row.col2.value}
                {row.col2.unit && (
                  <span className="unit-inline"> {row.col2.unit}</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </SectionBlock>
  );
}
