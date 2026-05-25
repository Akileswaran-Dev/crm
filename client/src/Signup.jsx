function Signup({ setShowLogin }) {

  return (

    <div className="auth-box">

      <h2>Create Account</h2>

      <input type="text" placeholder="Enter Name" />

      <input type="email" placeholder="Enter Email" />

      <input type="password" placeholder="Enter Password" />

      <select>
        <option>Select Role</option>
        <option>Admin</option>
        <option>User</option>
      </select>

      <button>Signup</button>

      <p className="switch-text">
        Already have account?
        <span onClick={() => setShowLogin(true)}>
          Login
        </span>
      </p>

    </div>

  );

}

export default Signup;