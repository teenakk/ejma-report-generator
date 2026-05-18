import SectionBlock from "./SectionBlock";
import { contactDetails } from "../data/reportData";

export default function ContactDetails() {
  const { rows, splitRows } = contactDetails;

  return (
    <SectionBlock title="Contact Details">
      <table className="report-table contact-table">
        <tbody>

          {/* rows — full-width label | value */}
          {rows.map((row) => (
            <tr key={row.label}>
              <td className="label-cell">{row.label}</td>
              <td className="value-cell" colSpan={3}>{row.value}</td>
            </tr>
          ))}

          {/* Split rows — left label/value | right label/value */}
          {splitRows.map((row, i) => (
            <tr key={i}>
              <td className="label-cell">{row.left.label}</td>
              <td className="value-cell split-left">{row.left.value}</td>
              <td className="label-cell split-right-label">{row.right.label}</td>
              <td className="value-cell">{row.right.value}</td>
            </tr>
          ))}

        </tbody>
      </table>
    </SectionBlock>
  );
}
