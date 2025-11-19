import { createSlice } from "@reduxjs/toolkit";
import { data } from "../../assets/constants";


const currentProblemDetailsSlice = createSlice({
    name : "currentProblem",
    initialState : {
        problemIndex : 0,
        language  : data[0]
    },

    reducers : {
         setLanguage : (state,action)=>{
            state.language = action.payload;
        },
        setProblemIndex : (state,action)=>{
            state.problemIndex = action.payload;
        }
    }
})

export const {setLanguage,setProblemIndex} = currentProblemDetailsSlice.actions;
export default currentProblemDetailsSlice.reducer;