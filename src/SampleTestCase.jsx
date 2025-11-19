import "./SampleTestCase.css";

export default function Sample({ testcase }) {
  return (
    <div className="codesphere-testcase">
      <p className="codesphere-title">Sample test case {testcase.index + 1}</p>

      <div className="codesphere-section">
        <p className="codesphere-title">Input :</p>
        <pre>{testcase.testcase}</pre>
      </div>

      <div className="codesphere-section">
        <p className="codesphere-title">Output :</p>
        <pre>{testcase.result}</pre>
      </div>
    </div>
  );
}
