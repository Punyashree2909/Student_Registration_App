import React, { useState } from "react";
import axios from "axios";

const StudentRegistrationForm = () => {
  const [form, setForm] = useState({
      Username: "",
  Email: "",
  Age: "",
  PhoneNumber: "",
  Course: "",
  Qualification: "",
  Password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   alert("Registration successful!");
  //   console.log(form);
  // };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = {
        Username: form.Username,
        Email: form.Email,
        Age: parseInt(form.Age),
        PhoneNumber: form.PhoneNumber,
        Course: form.Course,
        Qualification: form.Qualification,
        Password: form.Password,
      };

      const response = await axios.post(
        "https://localhost:7107/api/Student/Create",
        data
      );

      if (response.status === 200) {
        alert("✅ Student registered successfully!");
        console.log("Response:", response.data);

        // Clear form after success
        setForm({
           Username: "",
  Email: "",
  Age: "",
  PhoneNumber: "",
  Course: "",
  Qualification: "",
  Password: "",
        });
      }
    } catch (error) {
      if (error.response) {
  console.error("🧩 Server responded with:", error.response.status, error.response.data);
} else if (error.request) {
  console.error("🚫 No response from server. Request:", error.request);
} else {
  console.error("❌ Error setting up request:", error.message);
}
alert("❌ Failed to register student. Check console for details.");

    }
  };



  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="bg-white p-8 rounded-lg w-full max-w-lg shadow-lg">
        <h2 className="text-2xl font-bold text-center mb-6 text-black">
          Student Registration Form
        </h2>

        <form onSubmit={handleSubmit}>
          <table className="w-full text-left text-black">
            <tbody>
              <tr className="h-14">
                <td className="pr-4 font-medium">Username:</td>
                <td>
                  <input
                    type="text"
                    name="Username"
                    value={form.Username}
                    onChange={handleChange}
                    required
                    className="w-full border-b-2 border-gray-400 py-1 px-2 focus:outline-none focus:border-black"
                  />
                </td>
              </tr>

              <tr className="h-14">
                <td className="pr-4 font-medium">Email:</td>
                <td>
                  <input
                    type="email"
                    name="Email"
                    value={form.Email}
                    onChange={handleChange}
                    required
                    className="w-full border-b-2 border-gray-400 py-1 px-2 focus:outline-none focus:border-black"
                  />
                </td>
              </tr>

              <tr className="h-14">
                <td className="pr-4 font-medium">Age:</td>
                <td>
                  <input
                    type="number"
                    name="Age"
                    value={form.Age}
                    onChange={handleChange}
                    required
                    className="w-full border-b-2 border-gray-400 py-1 px-2 focus:outline-none focus:border-black"
                  />
                </td>
              </tr>

              <tr className="h-14">
                <td className="pr-4 font-medium">PhoneNumber:</td>
                <td>
                  <input
                    type="number"
                    name="PhoneNumber"
                    value={form.PhoneNumber}
                    onChange={handleChange}
                    required
                    className="w-full border-b-2 border-gray-400 py-1 px-2 focus:outline-none focus:border-black"
                  />
                </td>
              </tr>

              <tr className="h-14">
                <td className="pr-4 font-medium">Course:</td>
                <td>
                  <input
                    type="text"
                    name="Course"
                    value={form.Course}
                    onChange={handleChange}
                    required
                    className="w-full border-b-2 border-gray-400 py-1 px-2 focus:outline-none focus:border-black"
                  />
                </td>
              </tr>

              <tr className="h-14">
                <td className="pr-4 font-medium">Qualification:</td>
                <td>
                  <input
                    type="text"
                    name="Qualification"
                    value={form.Qualification}
                    onChange={handleChange}
                    required
                    className="w-full border-b-2 border-gray-400 py-1 px-2 focus:outline-none focus:border-black"
                  />
                </td>
              </tr>

               <tr className="h-14">
                <td className="pr-4 font-medium">Password:</td>
                <td>
                  <input
                    type="password"
                    name="Password"
                    value={form.Password}
                    onChange={handleChange}
                    required
                    className="w-full border-b-2 border-gray-400 py-1 px-2 focus:outline-none focus:border-black"
                  />
                </td>
              </tr>
            </tbody>
          </table>

          <div className="text-center mt-6">
            <button
              type="submit"
              className="bg-black text-white py-2 px-6 rounded hover:bg-gray-800 transition-colors"
            >
              Register
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default StudentRegistrationForm;
