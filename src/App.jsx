import ReportHeader     from "./components/ReportHeader";
import ContactDetails   from "./components/ContactDetails";
import DesignParameters from "./components/DesignParameters";
import ThermalMovement  from "./components/ThermalMovement";
import Dimensions       from "./components/Dimensions";
import Material         from "./components/Material";
import ResultSummary    from "./components/ResultSummary";
import Evaluation       from "./components/Evaluation";

import { resultSummaryPage1, resultSummaryPage2 } from "./data/reportData";

const resultSummaryRows = [...resultSummaryPage1, ...resultSummaryPage2];

import "./styles/report.css";

export default function App() {
  return (
    <div className="report-wrapper">

      <div className="report-page">
        <ReportHeader />

        <ContactDetails />
        <DesignParameters />
        <ThermalMovement />
        <Dimensions />
        <Material />

        <ResultSummary rows={resultSummaryRows} />
        <Evaluation />

      </div>

    </div>
  );
}
