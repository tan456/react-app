
import { useState } from "react";

export default function Signup({
  closemodal,
  showToast,
  mode,
  setMode,
  onAuthSuccess
}) {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  // Handle input changes
  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });

  };

  // Handle Signup and Signin
  const handleSubmit = (e) => {

    e.preventDefault();

    const users = JSON.parse(
      localStorage.getItem("users") || "[]"
    );

    const email = formData.email.trim().toLowerCase();

    // SIGN UP
    if (mode === "signup") {

      const userExists = users.find(
        (user) => user.email === email
      );

      if (userExists) {
        showToast("Email already registered!", "error");
        return;
      }

      const newUser = {
        id: Date.now(),
        name: formData.name.trim(),
        email: email,
        password: formData.password
      };

      users.push(newUser);

      localStorage.setItem(
        "users",
        JSON.stringify(users)
      );

      const loggedInUser = {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email
      };

      localStorage.setItem(
        "currentUser",
        JSON.stringify(loggedInUser)
      );

      showToast("Signup successful!", "success");

      onAuthSuccess(loggedInUser);

    }

    // SIGN IN
    else {

      const user = users.find(
        (user) =>
          user.email === email &&
          user.password === formData.password
      );

      if (!user) {
        showToast("Invalid email or password!", "error");
        return;
      }

      const loggedInUser = {
        id: user.id,
        name: user.name,
        email: user.email
      };

      localStorage.setItem(
        "currentUser",
        JSON.stringify(loggedInUser)
      );

      showToast("Login successful! Welcome back.", "success");

      onAuthSuccess(loggedInUser);

    }

  };

  return (

    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[100]">

      <div className="bg-white w-full max-w-md p-6 rounded-xl shadow-xl relative">

        {/* Close Button */}
        <button
          type="button"
          onClick={closemodal}
          className="absolute top-3 right-4 text-gray-500 text-2xl"
        >
          &times;
        </button>

        {/* Heading */}
        <h2 className="text-2xl font-bold mb-6 text-center">

          {mode === "signup" ? "Create Account" : "Welcome Back"}

        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Name - Signup Only */}
          {mode === "signup" && (

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full border p-2 rounded-md"
            />

          )}

          {/* Email */}
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full border p-2 rounded-md"
          />

          {/* Password */}
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
            minLength={6}
            className="w-full border p-2 rounded-md"
          />

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700"
          >

            {mode === "signup" ? "Sign Up" : "Sign In"}

          </button>

        </form>

        {/* Switch Signup / Signin */}
        <p className="text-center mt-5 text-sm text-gray-600">

          {mode === "signup"
            ? "Already have an account?"
            : "Don't have an account?"}

          <button
            type="button"
            onClick={() => {
              setMode(mode === "signup" ? "signin" : "signup");

              setFormData({
                name: "",
                email: "",
                password: ""
              });
            }}
            className="text-indigo-600 font-semibold ml-1 hover:underline"
          >

            {mode === "signup" ? "Sign In" : "Sign Up"}

          </button>

        </p>

      </div>

    </div>

  );

}
