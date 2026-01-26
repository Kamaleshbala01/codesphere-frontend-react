import { useNavigate } from "react-router-dom"
import "./ContestCard.css"

const ContestCard = ({title,data})=>{
    const navigate = useNavigate();

    const handleClickContest = (data)=>{
        navigate(`/authkey/${data.id}`);
    }

    const formateStartIn = (data)=>{
        const start = new Date(data.startDate); 
        const end = new Date(start.getTime() + data.duration * 60 * 1000); 
        const now = new Date(); 


        const totalMinutes = data.startIn;
        const days = Math.floor(totalMinutes / (24 * 60));
        const hours = Math.floor((totalMinutes % (24 * 60)) / 60);
        const minutes = totalMinutes % 60;

        let result = [];
        if (days > 0) result.push(`${days} day${days > 1 ? 's' : ''}`);
        if (hours > 0) result.push(`${hours} hour${hours > 1 ? 's' : ''}`);
        if (minutes > 0) result.push(`${minutes} minute${minutes > 1 ? 's' : ''}`);

        if (now < start) {
            result.push(" Minutes")
            return result.join(' ');
        } else if (now >= start && now <= end) {
            return "ongoing"; 
        } else {
            return "ended"; 
        }

    }

return(<>
    <div className="contests-upcoming">
                <div className="contests-title">{title}</div>
                <table className="contests-table">
                    <thead className="contests-table-head">
                        <tr>
                            <th>Name</th>
                            <th>Start</th>
                            <th>Duration</th>
                            <th>Starts In</th>
                        </tr>
                    </thead>

                    <tbody className="contests-table-body">
                        {data.map((data, index) => (
                            <tr className="contests-table-row" key={data.id || index} onClick={()=>{
                                handleClickContest(data);
                            }}>
                                <td className="contests-table-cell">{data.title}</td>
                                <td className="contests-table-cell">{new Date(data.startDate).toLocaleString()}</td>
                                <td className="contests-table-cell">{data.duration}</td>
                                <td className="contests-table-cell">{formateStartIn(data)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
</>)

}

export default ContestCard;