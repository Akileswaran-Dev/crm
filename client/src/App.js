import "./App.css";

import { useState } from "react";

import Login from "./Login";
import Signup from "./Signup";

function App() {

  const [showLogin, setShowLogin] = useState(false);

  return (

    <div className="main-container">

      <div className="auth-container">

        <div className="left-section">

          <h1>Course CRM</h1>

          <p>
            Manage courses, users and admin controls
            with modern CRM dashboard.
          </p>

        </div>

        <div className="right-section">

          {
            showLogin
            ? <Login setShowLogin={setShowLogin} />
            : <Signup setShowLogin={setShowLogin} />
          }

        </div>

      </div>

    </div>

  );

}

export default App;