import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Login.css";
import { useDispatch } from "react-redux";
import { login } from "./redux/slice/userSlice";
import api from "./assets/api.js";

export default function Login() {
  const [username, setUsername] = useState("");
  const [loginBtn,setLoginBtn] = useState(true);
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || "/dashboard";
  const dispatch = useDispatch();

  const handleLogin =async (e) => {
    setLoginBtn(false);
    e.preventDefault();

    try {
      const response = await api.post("/login",{username,password});
      if(response.status == 200) {
        dispatch(login(response.data));
        navigate(from,{replace : true});
      }
    } catch (error) {
      setLoginBtn(true);
      console.log(error);
    }
  };

  return (
    <div className="login-container">
      <h2>Login</h2>
      <form onSubmit={handleLogin} className="login-form">
        <div className="form-group">
          <label>Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            placeholder="Enter username"
          />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="Enter password"
          />
        </div>

        {loginBtn ? <button type="submit" className="btn-login">Login</button> : <div>Loading...</div>}
      </form>
    </div>
  );
}
