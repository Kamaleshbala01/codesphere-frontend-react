
import { Routes ,Route, Navigate} from 'react-router-dom';
import './App.css';
import Login from './login';
import Split from './SplitPanel';
import { useSelector } from 'react-redux';
import ContestPage from './ContestLandingPage';
import ProtectedRoute from './ProtectedRoute';
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useEffect } from 'react';
import Dashboard from './Dashboard';


export default function App() {

  const isLogin = useSelector((state) => state.user);
  
  return(
    <>
    <Routes>
        <Route path='/' element = {<Login/>}/>
        <Route path='/dashboard' element = {<Dashboard/>}/>
        <Route path='/contest/' element = {<Split/>}/>
        <Route path='/authkey/:id' element = {
          <ProtectedRoute>
          <ContestPage/>
          </ProtectedRoute>
          }/>
        <Route path="*" element={<Navigate to="/" replace />} />
        <Route path="/notfound" element={<div> Not Found</div>} />
    </Routes>
    <ToastContainer position="top-right" autoClose={3000} />
    </>
  )
}
