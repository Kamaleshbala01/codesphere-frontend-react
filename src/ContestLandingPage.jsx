import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import "./ContestLandingPage.css";
import { addContest } from "./redux/slice/contestSlice";
import { createProblem } from "./redux/slice/problemsSlice";

export default function ContestPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [contest, setContest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [timeLeft, setTimeLeft] = useState("");
  const [canAttend,setCanAttend] = useState(true);

  const dispatch = useDispatch();

  useEffect(() => {
    const fetchContest = async () => {
      try {
        const res = await axios.get(`http://localhost:8080/api/contest/${id}`);
        
        if(res.status == 200){
          console.log(res.data);
          dispatch(addContest(res.data));
          dispatch(createProblem(res.data.problems.length));
        }
        setContest(res.data);
      } catch (err) {
        console.log(err.response);
        if(err.response.status == 404){
          setCanAttend(false);
        }else{
            console.error("Error fetching contest:", err);
            setError("Failed to load contest details");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchContest();
  }, [id]);

  // countdown effect
  useEffect(() => {
    if (!contest) return;

    const updateTimer = () => {
      const now = new Date().getTime();
      const start = new Date(contest.startAt).getTime();
      const diff = start - now;

      if (diff <= 0) {
        setTimeLeft("Contest has started!");
        return;
      }

      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft(`${hours}h ${minutes}m ${seconds}s`);
    };

    updateTimer(); // run immediately
    const timerId = setInterval(updateTimer, 1000);

    return () => clearInterval(timerId);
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

  // Convert ISO time into readable local format
  const startTime = new Date(contest.startAt).toLocaleString();
  const endTime = new Date(contest.endAt).toLocaleString();

  const formatDuration = (isoDuration) => {
    const match = isoDuration.match(/PT(\d+)H?(\d*)M?/);
    if (!match) return isoDuration;
    const hours = match[1] ? parseInt(match[1]) : 0;
    const minutes = match[2] ? parseInt(match[2]) : 0;
    let text = "";
    if (hours > 0) text += `${hours} hr `;
    if (minutes > 0) text += `${minutes} min`;
    return text.trim();
  };

  const hasStarted = new Date() >= new Date(contest.startAt);
  // const hasStarted = true;

  return (
    <div className="codesphere-contest-page">
      <div className="codesphere-contest-card">
        <h2 className="codesphere-contest-title">{contest.title}</h2>

        <div className="codesphere-contest-details">
          <p><strong>🕒 Start:</strong> {startTime}</p>
          <p><strong>⏳ End:</strong> {endTime}</p>
          <p><strong>⏱ Duration:</strong> {formatDuration(contest.duration)}</p>
          {!hasStarted && (
            <p className="codesphere-contest-timer">
              <strong>⏳ Starts in:</strong> {timeLeft}
            </p>
          )}
        </div>

        <div className="codesphere-contest-actions">
          {hasStarted ? ( canAttend ? <button
              className="codesphere-btn codesphere-btn-blue"
              onClick={() => navigate(`/contest`)}
            >
              Start Contest
            </button> :  <button
              className="codesphere-btn codesphere-btn-gray"
              onClick={() => navigate(`/contest`)}
            >
              voilated
            </button>
          ) : (
            <button className="codesphere-btn codesphere-btn-gray" disabled>
              Contest Not Started
            </button>
          )}
          <button className="codesphere-btn codesphere-btn-gray" onClick={() => navigate(-1)}>
            Back
          </button>
        </div>
      </div>
    </div>
  );
}
