import SectionBlock from "./SectionBlock";

export default function ResultSummary({ rows }) {
  return (
    <SectionBlock title="Result / Summary">
      <table className="report-table result-table">
        <tbody>
          {rows.map((row, i) => {
            // factor rows
            if (row.type === "factor") {
              return row.rows.map((factor, j) => (
                <tr key={`factor-${i}-${j}`}>
                  {/* symbol + empty condition */}
                  <td className="symbol-cell factor-symbol" colSpan={2}>{factor.symbol}</td>

                  {/* Description */}
                  {j === 0 && (
                    <td
                      className="description-cell"
                      rowSpan={row.rows.length}
                    >
                      {row.description}
                    </td>
                  )}

                  {/* Value */}
                  <td className="value-cell right-align">{factor.value}</td>

                  {/* Unit cell */}
                  <td className="unit-cell"></td>
                </tr>
              ));
            }

            <div className="page-break"></div>
            // stress rows (s1 - s6)
            if (row.type === "stress") {
              return (
                <tr key={`stress-${i}`}>
                  {/* symbol + empty condition merged to match 5-col layout */}
                  <td className="symbol-cell" colSpan={2}>{row.symbol}</td>
                  <td className="description-cell">{row.description}</td>
                  <td className="value-cell right-align">{row.value}</td>
                  <td className="unit-cell">{row.unit}</td>
                </tr>
              );
            }

            // Param rows (general parameters)
            if (row.type === "param") {
              return (
                <tr key={`param-${i}`}>
                  <td className="label-cell">{row.label}</td>
                  <td className="condition-cell">{row.condition}</td>
                  <td className="symbol-cell">{row.symbol}</td>
                  <td className="value-cell right-align">{row.value}</td>
                  <td className="unit-cell">{row.unit}</td>
                </tr>
              );
            }

            return null;
          })}
        </tbody>
      </table>
    </SectionBlock>
  );
}
