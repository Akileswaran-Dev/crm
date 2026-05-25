function Login({ setShowLogin }) {

  return (

    <div className="auth-box">

      <h2>Welcome Back</h2>

      <input type="email" placeholder="Enter Email" />

      <input type="password" placeholder="Enter Password" />

      <button>Login</button>

      <p className="switch-text">
        Don't have account?
        <span onClick={() => setShowLogin(false)}>
          Signup
        </span>
      </p>

    </div>

  );

}

export default Login;