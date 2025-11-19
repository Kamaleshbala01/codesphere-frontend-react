import { useEffect, useState } from "react"
import "./Description.css"
import ReactMarkdown from "react-markdown"
import Sample from "./SampleTestCase"
import { useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"

export default function Description(){
    const problemIndex = useSelector((state) => state.currentProblem.problemIndex);
    const problems = useSelector((state) => state.contest.problems);
    return(
        <>
            <div className="codesphere-description">
                <h1>{(problemIndex + 1) + ". " + problems[problemIndex].title}</h1>

                <div className="codesphere-description-body">
                    <ReactMarkdown>{problems[problemIndex].description}</ReactMarkdown>
                    <br />
                    <h3>Sample Test Case</h3>
                    {problems[problemIndex].testcases.map((value,index)=>(
                        <Sample key={index} testcase = {{...value, "index" : index}}/>
                    ))}
                    <br/>
                    <h3>Constrains</h3>
                    <ReactMarkdown>{problems[problemIndex].constraints}</ReactMarkdown>

                    <br />
                    <br />
                    <br />
                    <br />
                </div>

            </div>
        </>
    )
}