import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import "./SubmissionsPage.css";
import { useDispatch, useSelector } from "react-redux";
import { updateProblem } from "./redux/slice/problemsSlice";
import { setLanguage } from "./redux/slice/currentProblemDetailsSlice";


export default function SubmissionsPage() {
  const [expandedId, setExpandedId] = useState(null);
  const submissions = useSelector((state) => state.submissions.submissions);
  const problemIndex = useSelector((state) => state.currentProblem.problemIndex);
  const language = useSelector((state) => state.currentProblem.language);
  const problems = useSelector((state) => state.contest.problems);

  const dispatch = useDispatch();

  function handleSwapCode(){  
    console.log("Data");
    
     const data = {
            "language" : submissions.filter(sub => sub.id === expandedId)[0].language,
            "problemIndex" : problemIndex,
            "code" : submissions.filter(sub => sub.id === expandedId)[0].code
        }

        console.log(data);
    dispatch(setLanguage(data.language));
    dispatch(updateProblem(data));
  }

  return (
    <div className="codesphere-submissions-container">
      {submissions.filter(sub => sub.problemId === problems[problemIndex].id).map((sub) => {
        console.log(sub);
        const isExpanded = expandedId === sub.id;
        return (
          <div className="codesphere-submission-card" key={sub.id}>
            <div
              className="codesphere-submission-header"
              onClick={() => setExpandedId(isExpanded ? null : sub.id)}
            >
              <h2 className="codesphere-submission-title">Submission ({sub.language})</h2>
              {isExpanded ? <ChevronUp /> : <ChevronDown />}
            </div>

            {isExpanded && (
              <div className="codesphere-submission-content">
                {/* Passed Testcases */}
                <div className="codesphere-testcase-row">
                    <div className="codesphere-testcase-summary">
                        ✅ Passed Testcases:{" "}
                        <span className="codesphere-highlight">
                        {sub.passedTestcases + "/" + sub.executedTestcases.length}
                        </span>
                    </div>
                    <div className="codesphere-testcase-summary">
                        ✅ Score:{" "}
                        <span className="codesphere-highlight">
                        {sub.totalScore}
                        </span>
                    </div>
                    <button className="codesphere-swap-code" onClick={handleSwapCode}>Swap Code</button>
                    </div>

                {/* Code */}
                <pre className="codesphere-code-block">{sub.code}</pre>
                 
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
