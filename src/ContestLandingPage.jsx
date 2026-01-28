import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useDispatch } from "react-redux";
import "./ContestLandingPage.css";
import { addContest } from "./redux/slice/contestSlice";
import { createProblem } from "./redux/slice/problemsSlice";
import { toast } from "react-toastify";
import api from "./assets/api";

export default function ContestPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [contest, setContest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [timeLeft, setTimeLeft] = useState("");
  const [canAttend, setCanAttend] = useState(true);
  const [violation,setViolation] = useState(null);

  const dispatch = useDispatch();

  const handleAddFullContest = async () => {
    try {
      const res = await axios.get(`http://localhost:8080/api/contest/${id}`);
      if (res.status === 200) {
        dispatch(addContest(res.data));
        dispatch(createProblem(res.data.problems.length));
        console.log("Contest Res :  ",res);
        
        return true;
      }
    } catch (err) {
      if (err.response?.status === 404) {
        setCanAttend(false);
      } else {
        setError("Failed to load contest details");
      }
    }
    return false;
  };

  const handleIsAllowed = async () => {
    try {
      const res = await api.get(`voilation/canAttend/${id}`);
      setCanAttend(res.data);
      return true;
    } catch {
      toast.error("Internal Server error");
      setCanAttend(false);
    }
    return false;
  };

  useEffect(() => {
    const fetchContest = async () => {
      try {
        const res = await api.get(`api/contest/skeleton/${id}`);
        if (res.status === 200) {
          setContest(res.data);
        }
      } catch (error) {
        setError("Failed to load contest");
      }finally{
        setLoading(false);
      }
    };

    const fetchViolaiton = async () => {
      try {
        const res = await api.get(`voilation/contest/${id}`);
        if (res.status === 200) {
          setViolation(res.data);
          console.log("response for Violation : ",res);
          
        }
      } catch (error) {
        setError("Failed to load violation");
      }
    };

    fetchContest();
    fetchViolaiton();
  }, [id]);

  // countdown timer
  useEffect(() => {
    if (!contest) return;

    const updateTimer = () => {
      const now = Date.now();
      const start = new Date(contest.startDate || now).getTime();
      const diff = start - now;

      if (diff <= 0) {
        setTimeLeft("Contest has started!");
        return;
      }

      const h = Math.floor(diff / (1000 * 60 * 60));
      const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const s = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft(`${h}h ${m}m ${s}s`);
    };

    updateTimer();
    const timer = setInterval(updateTimer, 1000);
    return () => clearInterval(timer);
  }, [contest]);

  if (loading) {
    return (
      <div className="codesphere-contest-page">
        <p>⏳ Loading contest...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="codesphere-contest-page">
        <p style={{ color: "red" }}>{error}</p>
      </div>
    );
  }

  const now = new Date();
  const startDate = new Date(contest.startDate);
  const endDate = new Date(
    now.getTime() + 10 * 60 * 1000
  );

  const hasStarted = now >= startDate;
  const hasEnded = now >= endDate;

  const startTime = startDate.toLocaleString();
  const endTime = endDate.toLocaleString();

  return (
    <div className="codesphere-contest-page">
      <div className="codesphere-contest-card">
        <h2 className="codesphere-contest-title">{contest.title}</h2>

        <div className="codesphere-contest-details">
          <p><strong>🕒 Start:</strong> {startTime}</p>
          <p><strong>⏳ End:</strong> {endTime}</p>
          <p><strong>⏱ Duration:</strong> {contest.duration} minutes</p>

          {!hasStarted && !hasEnded && (
            <p className="codesphere-contest-timer">
              <strong>⏳ Starts in:</strong> {timeLeft}
            </p>
          )}

          {hasEnded && (
            <p style={{ color: "red", fontWeight: "bold" }}>
              ❌ Contest Ended
            </p>
          )}
        </div>

        <div className="codesphere-contest-actions">
          {hasEnded ? (
            <button className="codesphere-btn codesphere-btn-gray" disabled>
              Contest Ended
            </button>
          ) : hasStarted ? (
            canAttend ? (
              <button
                className="codesphere-btn codesphere-btn-blue"
                onClick={ async() => {
                  if(await handleIsAllowed() && await handleAddFullContest()) navigate("/contest");
                }}
              >
                Start Contest
              </button>
            ) : (
              <button
                className="codesphere-btn codesphere-btn-gray"
                onClick={() => toast.error("Not allowed!")}
              >
                Violated
              </button>
            )
          ) : (
            <button className="codesphere-btn codesphere-btn-gray" disabled>
              Contest Not Started
            </button>
          )}

          <button
            className="codesphere-btn codesphere-btn-gray"
            onClick={() => navigate(-1)}
          >
            Back
          </button>
        </div>
        {violation !== null && violation != ''?  
        <div className="violation-container">
            <h2 className="violation-title">Contest Violations</h2>
              <ul className="violation-list">
                {violation.violationDetails?.map((violation, index) => (
                  <li key={violation.id} className="violation-card">
                    <div className="violation-header">
                      <span className="violation-index">#{index + 1}</span>
                      <span className="violation-type">
                        {violation.violationType.replaceAll("_", " ")}
                      </span>
                    </div>
                    <p className="violation-desc">{violation.description}</p>
                  </li>
                ))}
              </ul>
        </div> 
          : 
          <></>}


            </div>
          </div>
  );
}
