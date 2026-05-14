import "./Login.css";

function Login({ setIsLoggedIn, setUserId }) {
  const login = (id) => {
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("userId", id);

    setUserId(id);
    setIsLoggedIn(true);
  };

  return (
    <div className="login-page">

      <div className="login-box">
        <h1>Hintro Login</h1>

        <div className="login-buttons">

          <button onClick={() => login("u1")}>
            Login as U1
          </button>

          <button onClick={() => login("u2")}>
            Login as U2
          </button>

        </div>
      </div>

    </div>
  );
}

export default Login;