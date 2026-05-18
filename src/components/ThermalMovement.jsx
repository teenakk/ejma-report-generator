import SectionBlock from "./SectionBlock";
import { thermalMovement } from "../data/reportData";

export default function ThermalMovement() {
  const { columns, rows } = thermalMovement;

  return (
    <SectionBlock title="Thermal Movement">
      <table className="report-table thermal-table">
        <thead>
          <tr>
            {/* Empty cells */}
            <th></th>
            <th></th>
            {/* Condition headers span two data columns each */}
            <th colSpan={2} className="condition-header">{columns[0]}</th>
            <th colSpan={2} className="condition-header">{columns[1]}</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label}>
              <td className="label-cell">{row.label}</td>
              <td className="symbol-cell">{row.symbol}</td>

              {/* Condition 1 */}
              <td className="value-cell right-align">{row.cond1.value}</td>
              <td className="qualifier-cell">{row.cond1.qualifier}</td>

              

              {/* Condition 2 */}
              <td className="value-cell right-align">{row.cond2.value}</td>
              <td className="qualifier-cell">{row.cond2.qualifier}</td>

              <td className="unit-cell">{row.unit}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </SectionBlock>
  );
}
