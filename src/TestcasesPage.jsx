import {  useState } from "react";
import "./TestcasesPage.css";
import { useDispatch, useSelector } from "react-redux";
import { addSubmission } from "./redux/slice/submission";
import api from "./assets/api.js";

export default function TestcasesPage() {
  const problemIndex = useSelector((state) => state.currentProblem.problemIndex);
  const language = useSelector((state) => state.currentProblem.language);
  const contest = useSelector((state) => state.contest);
  const problems = useSelector((state) => state.contest.problems);
  const savedProblems = useSelector((state) => state.problems.savedProblems);
  const sampleTestcases = problems[problemIndex].testcases;
  const AllSubmissions = useSelector((state) => state.submissions.submissions);
  const lastSubmission = AllSubmissions.filter((sub) => sub.problemId === problems[problemIndex].id);
  const [type,setType] = useState("sample");
  const [testcaseId,setTestcaseId] = useState(0);
  const [customTestcase,setCustomTestcase] = useState("");
  const [sampleTestcaseResult,setSampleTestcaseResult] = useState(["data"]);
  const [isLoading,setIsLoading] = useState(false);
  const [actualTestcaseIdx,setActualTestcaseIdx] = useState(0);

  const dispatch = useDispatch();

  async function handleSampleTestcase(){
    if(isLoading) return;
    setIsLoading(true);
    if(type == "actual") setType("sample");
    var testcaseArray = [];
    if(type === "sample"){
      sampleTestcases.forEach(el => {
        testcaseArray.push(el.testcase)
      });
    }else testcaseArray = [customTestcase]

    console.log(testcaseArray);

    try {

      const data = {
        "code" : savedProblems[problemIndex][language],
        "language" : language.toUpperCase(),
        "inputs" : testcaseArray
      }

      const response = await api.post("api/execute/sample",data);
      if(response.status == 202){
        setSampleTestcaseResult(response.data.output);
      }
    } catch (error) {
      console.log(error);
    }
    setTimeout(()=>{
      setIsLoading(false);
    },1000);
  }

  async function handleActualTestcase(){

    setType("actual");
    if(isLoading) return;
    setIsLoading(true);

    const data = {
          "code" : savedProblems[problemIndex][language],
          "language" : language.toUpperCase(),
          "problem" : { "id" : problems[problemIndex].id},
          "contest" : { "id" : contest.id}
    }
    
    try {
       const response = await api.post("api/execute/code",data);
    console.log("response" + response);
    if(response.status == 202){
      const submission = {
        id : response.data.id,
        problemId : problems[problemIndex].id,
        language : language,
        passedTestcases : response.data.passedTestcases,
        executedTestcases : response.data.executedTestcases,
        code : response.data.code
      }
      dispatch(addSubmission(submission));
    }
    } catch (error) {
       console.log(error);
       
    }
    setIsLoading(false);
  }
  return (
    <div className="codesphere-testcase-container">
      <div className="codesphere-testcase-header">
        <div className="codesphere-testcase-type-container">
          <span className={`codesphere-testcase-type ${type==="sample" ? "codesphere-active" : ""}`} onClick={()=>{
            setType("sample");
            setSampleTestcaseResult([]);
          }}>Sample Testcase</span>
          <span className={`codesphere-testcase-type ${type==="custom" ? "codesphere-active" : ""}`} onClick={()=>{
            setType("custom");
            setSampleTestcaseResult([]);
          }}>Custom Testcase</span>
          <span className={`codesphere-testcase-type ${type==="actual" ? "codesphere-active" : ""}`} onClick={()=>{
            setType("actual");
          }}>Result</span>
        </div>
        <div className="codesphere-testcase-button-container">
          <button className="codesphere-testcase-button codesphere-sample" onClick={handleSampleTestcase}>{!isLoading ? "Run Sample / Custom" : "loading.."}</button>
          <button className="codesphere-testcase-button codesphere-actual" onClick={handleActualTestcase}>{!isLoading ? "Run Actual Testcase and save" : "loading.."}</button>
        </div>
      </div>


      {type == "actual" ? 
        (lastSubmission.length !=0 ? 
          <div className="codesphere-result-container">
                {lastSubmission[0].executedTestcases.map((testcase,index) =>(
                  <div key={testcase.id} className={`codesphere-result-testcase-title ${index === actualTestcaseIdx ? "codesphere-active" : ""} ${testcase.status === "PASS" ?"codesphere-pass" : ""}`} onClick={()=>{
                    setActualTestcaseIdx(index);
                  }}>
                    <span>Testcase {index + 1}</span>
                    <br />
                    <span>Status : {testcase.status}</span>
                    <br />
                    {testcase.status == "COMPILE_TIME_ERROR"  || testcase.status == "RUNTIME_ERROR"? <span>{testcase.userOutput}</span> : <></>}
                  </div>
                ))}
          </div> : <div>Not actual result till now...</div>) : <></>}

      {type == "sample" ? 
        <div className="codesphere-sample-testcase-container">
          <div className="codesphere-sample-testcase-title">
              {sampleTestcases.map((value,index)=>(
                <div key={index} value = {value} className={`codesphere-sample-testcase ${index === testcaseId ? "codesphere-active" : ""}`}  onClick={()=> {setTestcaseId(index)}}>Sample Testcase {index + 1}</div>
              ))}
          </div>
          <div className="codesphere-sample-testcase-details">
            <pre className="codesphere-testcase-field">Input : {sampleTestcases[testcaseId].testcase}</pre>
            <pre className="codesphere-testcase-field">Expected Output : {sampleTestcases[testcaseId].result }</pre>
            {sampleTestcaseResult.length == sampleTestcases.length ? <pre className="codesphere-testcase-field">your Output : {sampleTestcaseResult[testcaseId]}</pre> : <></>}
          </div>
        </div> 
        : <></>}


        {type == "custom" ? <div className="codesphere-custom-testcase-container">
          <p>Enter Custom Input</p>
          <textarea id="customInput" 
                    name="customInput" 
                    placeholder="Enter your custom testcase..." 
                    className="codesphere-custom-textarea" 
                    rows={5} onChange={(e)=>{                      
                      setCustomTestcase(e.target.value);
                    }}></textarea>
          {sampleTestcaseResult.length == 1 ? <pre className="codesphere-testcase-field">your Output : {sampleTestcaseResult[testcaseId]}</pre> : <></>}
        </div> : <></>}
    </div>
  );
}
