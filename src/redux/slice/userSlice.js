import { createSlice } from "@reduxjs/toolkit";


const userSlice = createSlice({
    name : "user",
    initialState : {
        token : "",
        isLogin : false
    },
    reducers : {
        login : (state,action) =>{
            sessionStorage.setItem("token",action.payload);
            console.log(sessionStorage.getItem("token"));
            
            state.token = action.payload;
            state.isLogin = true;
        },

        logout : (state,action)=>{
            sessionStorage.removeItem("token");
            state.token = "";
            state.isLogin = false;
        }
    }

});

export const {login,logout} = userSlice.actions;
export default userSlice.reducer;