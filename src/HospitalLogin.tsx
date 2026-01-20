import "./HospitalLogin.css";


export default function HospitalLogin() {
return (
<div className="container">
{/* Floating Pills */}
<div className="pill" style={{ left: "5%", animationDelay: "0s" }} />
<div className="pill" style={{ left: "20%", animationDelay: "2s" }} />
<div className="pill" style={{ left: "40%", animationDelay: "4s" }} />
<div className="pill" style={{ left: "60%", animationDelay: "1s" }} />
<div className="pill" style={{ left: "80%", animationDelay: "3s" }} />


{/* Syringe */}
<div className="syringe" />


{/* Hospital Cross */}
<div className="cross" />


{/* ECG */}
<div className="ecg" />


{/* Login Box */}
<div className="login-box">
<h2>HealthSphere Login</h2>
<input type="text" placeholder="Username" />
<input type="password" placeholder="Password" />
<button>Login</button>
</div>
</div>
);
}