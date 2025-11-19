import { createSlice } from "@reduxjs/toolkit";
import { data } from "../../assets/constants";

const contestSlice = createSlice({
    name : "contest",
    initialState : {
                id : "",
                startAt : "",
                endAt : "",
                duration : "",
                problems : [],
    },
    reducers : {
        addContest : (state,action)=>{
            const data = action.payload;
            state.id = data.id;
            state.startAt = data.startAt;
            state.endAt = data.endAt;
            state.problems = data.problems;
            state.duration = data.duration;
            
        },
        deleteContest : (state,action)=>{
            state.id = "";
            state.problemIndex = 0;
            state.startAt = "";
            state.endAt = "";
            state.duration = "";
            state.problems = [];
        },
    }
});


export const {addContest,deleteContest} = contestSlice.actions;
export default contestSlice.reducer;