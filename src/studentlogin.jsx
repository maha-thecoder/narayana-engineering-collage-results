import { useState } from "react";
import "./StudentLogin.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const StudentLogin = () => {
    const [loading, setLoading] = useState(false);

    const navigate=useNavigate()

    const [formdata,setFormData]=useState({
        rollno:""
    })

    const handleChange = (e) => {
    setFormData({
      ...formdata,
      [e.target.name]: e.target.value
    });
  };


  const handleSubmit = async(e) => {
    e.preventDefault();
    setLoading(true);
    console.log("Login Data:", formdata);
    try{
      const API_BASE_URL = window.location.hostname === 'localhost'
        ? 'http://localhost:4000'
        : 'https://sare-kart-backend-production.up.railway.app';
      const res = await axios.post(`${API_BASE_URL}/api/v1/sarekart/clglogin`,formdata);
      console.log(res)
      console.log("Form Data Submitted:", res.data);

navigate("/Result", {
      state: { rollno: formdata.rollno }
    });
      // Cookie is set by backend; navigate to main site
    }
    catch(err){
      if(err.response&&err.response.data&&err.response.data.message){
      } else {
        console.log("Login failed! Please try again.");
      }
    }
    finally{
      setLoading(false);
    }
  };
  return (
    <div className="login-page">
      {/* Left Logo Section */}
      <div className="logo-section">
        
          <img
          src="src\assets\collegelogo_1.webp"
          alt="Narayana Engineering College"
          width={100}
          className="college-logo logo_1"
        />
        
        
      </div>

 <div className="marquee-container">
      <marquee behavior="scroll" direction="left" scrollamount="6">
        <span className="alert-icon">📢</span>
        <span className="alert-text">
          New: 1st Year 1st Semester Results Are Out
        </span>
      </marquee>
    </div>
      {/* Login Box */}
      <div className="imgcenter">
        <img src="src\assets\hatlogo.jpeg" alt="hatlogo" />
      </div>
      <form className="login-box login-page-1" onSubmit={handleSubmit}>
        <h3>Student Login</h3>

        <div className="form-row ">
          <label>Enter Student Registration No.</label>
          <input type="text" name="rollno" value={formdata.rollno} required onChange={handleChange}/>
          <button type="submit" disabled={loading}>            {loading ? "Logging in..." : "Login"}
</button>
        </div>

        

        <p className="note">
          
        </p>
      </form>
    </div>
  );
};

export default StudentLogin;
