import { configureStore } from "@reduxjs/toolkit";
import user from "./slice/userSlice.js"
import contest from "./slice/contestSlice.js"
import problems from "./slice/problemsSlice.js"
import submission from "./slice/submission.js"
import currentProblemDetails from "./slice/currentProblemDetailsSlice.js"


const store = configureStore({
    reducer : {
        user : user,
        contest : contest,
        problems : problems,
        submissions : submission,
        currentProblem : currentProblemDetails
    }
})

export default store;