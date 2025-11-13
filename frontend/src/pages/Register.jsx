import { useState } from "react";
import Input from "../components/ui/input";

function Register() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    fetch("http://localhost:3000/api/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    })
      .then((response) => response.json())
      .then((data) => {
        localStorage.setItem("userToken", data.data.token);
      });
  };

  const handleOnChange = (e) => {
    if (e.target.value.trim() === "") return;
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <Input
          name="username"
          onChange={handleOnChange}
          value={formData.username}
        />
        <Input
          name="email"
          onChange={handleOnChange}
          value={formData.email}
          type="email"
        />
        <Input
          name="password"
          onChange={handleOnChange}
          value={formData.password}
        />
        <button>Register</button>
      </form>
    </div>
  );
}

export default Register;
