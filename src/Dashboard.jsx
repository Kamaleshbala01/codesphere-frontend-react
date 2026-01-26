import { useState } from "react";
import "./Dashboard.css"
import LeaderBoard from "./LeaderBoard";
import Contests from "./Contests";
import MyContests from "./MyContests";
import { useEffect } from "react";
import api from "./assets/api";
import { initContest } from "./redux/slice/allContest";
import { useDispatch } from "react-redux";

const Dashboard = ()=>{
    const [activeTab,setActiveTab] = useState("leaderboard");
    const dispatch = useDispatch();

    const fetchContest = async()=>{
        const response = await api.get("/api/contest/all");
        console.log(response.data);
        dispatch(initContest(response.data));
    };

    useEffect(()=>{
        fetchContest();

    },[]);
    return(
        <>
            <div className="dashboard-container">
                <nav className="dashboard-nav">
                    <div className={`dashboard-nav-leaderboard ${activeTab === "leaderboard" ?"isActive":""}`} onClick={()=>{
                        setActiveTab("leaderboard");
                    }}>
                        LeaderBoard
                    </div>
                    <div className={`dashboard-nav-contests ${activeTab === "contest"?"isActive":""}`} onClick={()=>{
                        setActiveTab("contest");
                    }}>
                        Contests
                    </div>
                    <div className={`dashboard-nav-my-contest ${activeTab === "my-contest"?"isActive":""}`} onClick={()=>{
                        setActiveTab("my-contest");
                    }}>
                        My Contests
                    </div>
                </nav>
                <div className="dashboard-body">
                    {activeTab === "leaderboard" ?
                        <LeaderBoard/> : 
                            (activeTab === "contest" ? 
                                <Contests/> :
                                    <MyContests/>)}
                </div>
            </div>
        </>
    )

}

export default Dashboard;