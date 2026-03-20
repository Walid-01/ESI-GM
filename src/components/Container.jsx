import { LuDot } from "react-icons/lu";

export default function Container() {
  return (
    <>
    <div id="container">
            <div className="demo-account">
            <p className="demo">Demo Accounts :</p>
            <p className="account"><LuDot />Admin: a.admin@esi-sba.dz</p>
            <p className="account"><LuDot />Storekeeper: s.keeper@esi-sba.dz</p>
            <p className="account"><LuDot />Student: m.student@esi-sba.dz</p>
        </div>
        <p className="text-primary">Email Address</p>
        <div className="input-box">
            <input type="email" className="box" placeholder="a.student@esi-sba.dz" />
            <img src="public\Mail.svg" />
        </div>
        <p className="explain">Use your ESI email: x.xxxx@esi-sba.dz</p>
        <p className="text-primary">Password</p>
        <div className="input-box">
            <input type="password" className="box" placeholder="Enter your password" />
            <img src="public\Lock.svg" />
        </div>
        <div className="sign-in">
            <a href="#">Sign In</a>
        </div>
        <p className="register">Don't have an account?<a href="#"> Register here</a></p>
        <div className="back-home"><a href="#">← Back to Home</a></div>
    </div>
    </> 
  )
}
