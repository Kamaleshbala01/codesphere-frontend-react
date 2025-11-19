import { createSlice } from "@reduxjs/toolkit";
import {defaultLanguage} from "../../assets/constants";
const problemsSlice = createSlice({
    name : "problem",
    initialState : {
        length : 0,
        savedProblems : []
    },
    reducers : {
        createProblem : (state,action)=>{
            const len = action.payload;
            var code = [];

            for(let i = 0;i<len;i++){
                code.push(defaultLanguage);
            }
            state.savedProblems = code;
            state.length = len;
        },

        updateProblem : (state,action)=>{
            const {problemIndex,language,code} = action.payload;
            state.savedProblems[problemIndex][language] = code; 
        }
    }
})


export const {createProblem,updateProblem} = problemsSlice.actions;
export default problemsSlice.reducer;