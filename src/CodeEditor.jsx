// App.js
import React, { useState,useRef } from "react";
import Editor from "@monaco-editor/react";
import './CodeEditor.css';
import {data} from "./assets/constants.js"
import { useDispatch, useSelector } from "react-redux";
import { updateProblem } from "./redux/slice/problemsSlice.js";
import { setLanguage } from "./redux/slice/currentProblemDetailsSlice.js";

export default function CodeEditor() {
  const language = useSelector((state) => state.currentProblem.language);
  const problemIndex = useSelector((state) => state.currentProblem.problemIndex);
  const problems = useSelector((state) => state.problems.savedProblems);
  const dispatch = useDispatch();

  const appRef = useRef(null);


  function handleFullScreen(){
    const elem = appRef.current;
    console.log("fullScreen");
    
    if(elem.requestFullscreen){
      elem.requestFullscreen();
    }else{
      alert("Full screen not support");
    }
  }

  function handleLanguageSelector(e){
      dispatch(setLanguage(e.target.value));
  }

  function handleCode(value){
    const data = {
        "language" : language,
        "problemIndex" : problemIndex,
        "code" : value
    }
    dispatch(updateProblem(data));
  }

  return (
    <>    
    <div className="codesphere-code-editor-container" ref={appRef}>
      <select className="codesphere-code-selector" value={language} onChange={handleLanguageSelector}>
        {data.map((val,index)=>(
          <option value={val} key={index}>{val}</option>
        ))}
      </select>
      <Editor
      className="editor"
        language={language}
        theme="vs-dark"
        value={problems[problemIndex][language]}
        onChange={handleCode}
        options={{
          automaticLayout: true,
          autoClosingBrackets: "always",
          tabSize: 4,
        }}
      />
    </div>
    </>
  );
}
