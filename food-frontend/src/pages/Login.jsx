import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const loginUser = async () => {

    try {

      const response = await axios.post(
        "http://localhost:8081/users/login",
        {
          email,
          password
        }
      );

      if (response.data === "Login Successful") {

        alert("Login Successful");

        navigate("/foods");

      } else {

        alert("Invalid Email or Password");

      }

    } catch (error) {

      console.error(error);

      alert("Login Failed");

    }
  };

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "100px"
      }}
    >
      <h1>Login</h1>

      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{
          padding: "10px",
          width: "250px"
        }}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{
          padding: "10px",
          width: "250px"
        }}
      />

      <br /><br />

      <button
        onClick={loginUser}
        style={{
          padding: "10px 20px",
          backgroundColor: "green",
          color: "white",
          border: "none",
          cursor: "pointer"
        }}
      >
        Login
      </button>

      <br /><br />

      <button
        onClick={() => navigate("/register")}
        style={{
          padding: "10px 20px",
          backgroundColor: "blue",
          color: "white",
          border: "none",
          cursor: "pointer"
        }}
      >
        Register
      </button>
    </div>
  );
}

export default Login;