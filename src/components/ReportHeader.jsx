import { reportMeta } from "../data/reportData";

export default function ReportHeader({ logoSrc }) {
  return (
    <div className="report-header">
      <h1 className="report-title">{reportMeta.title}</h1>

      <div className="report-logo">        
        <img src="src/assets/logo.jpg" />
      </div>
      
    </div>
  );
}
