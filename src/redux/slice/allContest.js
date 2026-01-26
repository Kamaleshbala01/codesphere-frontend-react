import { createSlice } from "@reduxjs/toolkit"


const allContestSlice = createSlice({
    name : "allContests",
    initialState : {
        upcommingContests : [],
        ongoingContests : [],
        pastContests : []
    },

    reducers : {
      initContest : (state,action)=>{
        state.upcommingContests = action.payload.upcomingContests;
        state.ongoingContests = action.payload.ongoingContests;
        state.pastContests = action.payload.pastContests;
      }
    }
})

export const {initContest} = allContestSlice.actions;
export default allContestSlice.reducer;