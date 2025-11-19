import { createSlice } from "@reduxjs/toolkit";

const submissionSlice = createSlice({
    name : "submission",
    initialState : {
        submissions : []
    },
    reducers : {
        addSubmission : (state,action) => {
            state.submissions.unshift(action.payload);
        }
    }
})

export const {addSubmission} = submissionSlice.actions;
export default submissionSlice.reducer;