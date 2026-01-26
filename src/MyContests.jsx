import { useSelector } from "react-redux";
import "./MyContests.css"
import ContestCard from "./ContestCard";

const MyContests = ()=>{
    const contests = useSelector((state) => state.allContests);
    return (<>
        <div className="mycontest-container">
            <ContestCard data={contests.upcommingContests} title={"My Contest"} />
        </div>
    </>)

}

export default MyContests;