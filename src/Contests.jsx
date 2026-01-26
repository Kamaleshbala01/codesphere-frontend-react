import { useDispatch, useSelector } from "react-redux";
import "./Contests.css";
import ContestCard from "./ContestCard";

const Contests = () => {

    const contests = useSelector((state) => state.allContests);

    return (
        <div className="contests-container">
            <ContestCard data={contests.upcommingContests} title={"Upcomming Contest"} />
            <ContestCard data={contests.ongoingContests} title={"Ongoing Contest"} />
            <ContestCard data={contests.pastContests} title={"Past Contest"} />
        </div>
    );
};

export default Contests;
