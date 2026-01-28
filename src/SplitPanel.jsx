import { useEffect, useRef, useState } from "react";
import {
  Panel,
  PanelGroup,
  PanelResizeHandle,
} from "react-resizable-panels";

import "./SplitPanel.css";
import "./App.css"
import CodeEditor from "./CodeEditor";
import Description from "./Description";
import SubmissionsPage from "./SubmissionsPage";
import TestcasesPage from "./TestcasesPage";
import { useDispatch, useSelector } from "react-redux";
import {  useNavigate } from "react-router-dom";
import { setProblemIndex } from "./redux/slice/currentProblemDetailsSlice";
import { toast } from "react-toastify";
import ClassAuditComponent from "./ClassAuditComponent";
import api from "./assets/api";

export default function Split() {
  const [showPopup,setShowPopup] = useState(false);

  const count = useSelector((state) => state.problems.length);
  const problemCount = Array.from({ length: count }, (_, i) => i + 1);
  const contest = useSelector(state => state.contest);
  const problemIndex = useSelector((state) => state.currentProblem.problemIndex);
  const user = useSelector((state) => state.user);

  const dispatch = useDispatch();
  const [isActive,setIsActive] = useState(true);
  const navigate = useNavigate();

const handleVoilation = async(type,message) =>{
  console.log("Contest Details from split pannel : ",contest);
  
  const response = await api.post("/voilation",{
    "contestId": contest.id,
    "type": type,
    "message" : message
  },
 {
    headers: {
      Authorization: `Bearer ${user.token}`,
    }});
    console.log(response.data);
  navigate(-1);
}

const enableFullscreen = () => {
  const element = document.documentElement;
  if (element.requestFullscreen) {
    element.requestFullscreen();
  } else if (element.webkitRequestFullscreen) {
    element.webkitRequestFullscreen();
  } else if (element.msRequestFullscreen) {
    element.msRequestFullscreen();
  }
};

useEffect(()=>{
  enableFullscreen();
},[]);

document.addEventListener("fullscreenchange", () => {
  if (!document.fullscreenElement) {
    setShowPopup(true);
  }
});



  function handleProblemIndex(index){
    dispatch(setProblemIndex(index));
  }

  return (
    <div className="split-screen">
      {showPopup ? <div className="codesphere-alert-popup-div-container">
          <h3>Are you sure?</h3>
          <p>You are trying to exit fullscreen.</p>
          <div className="codesphere-alert-popup-div-button">
            <button className="codesphere-alert-popup-button-fullscreen" onClick={()=>{
              setShowPopup(false);
              enableFullscreen();
            }}>
                Stay in Fullscreen
              </button>
              <button className="codesphere-alert-popup-button-exitfullscreen" onClick={()=>{
                handleVoilation("FULL_SCREEN_EXIT","leaved full screen");
                setShowPopup(false);
              }}>
                Leave
              </button>
          </div>
      </div> 
      :
       <></>}
    <ClassAuditComponent handleVoilation = {handleVoilation}/>
      <PanelGroup direction="horizontal">
        <Panel defaultSize={3} minSize={3} maxSize={3}>
          <div className="codesphere-problem-list-container">
              {problemCount.map((val,idx)=>(
                <div className={`codesphere-problem-list ${problemIndex === idx ? "codesphere-isActive" : ""}`} key={idx} onClick={() => {
                  handleProblemIndex(idx);

              }}>{val}</div>
              ))}
          </div>
        </Panel>
        <PanelResizeHandle/>
        <Panel defaultSize={40} minSize={20}>
            <div className="codesphere-description-head">
              <div className="codesphere-header">
                <div className={`codesphere-header-container ${isActive?"codesphere-isActive":""}`} onClick={()=>{
                  setIsActive(!isActive);
                }}>
                  <p className="codesphere-description-para">Description</p>
                </div>
                <div className={`codesphere-header-container ${!isActive?"codesphere-isActive":""}`} onClick={()=>{
                  setIsActive(!isActive);
                }}>
                  <p className="codesphere-description-para">Submissions</p>
                </div>
            </div>
              {isActive?<Description/>:<SubmissionsPage/>}
            </div>
        </Panel>

        <PanelResizeHandle className="codesphere-panel-vertical-resize"/>
        <Panel defaultSize={57} minSize={20}>
            <PanelGroup direction="vertical">
                <Panel defaultSize={80} minSize={20}>
                    <CodeEditor/>
                </Panel>
                 <PanelResizeHandle className="codesphere-panel-horizontal-resize"/>
                <Panel defaultValue={20}>
                    <TestcasesPage/>
                </Panel>
            </PanelGroup>
        </Panel>
      </PanelGroup>
    </div>
  );
} 
