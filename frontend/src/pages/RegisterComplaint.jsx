import { useState } from "react";
import axios from "axios";

function RegisterComplaint() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    complaint: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log("FORM SUBMIT TRIGGERED");
    console.log("FORM DATA:", form);

    try {
      console.log("CALLING BACKEND API...");

      const res = await axios.post(
        "http://localhost:5000/api/complaints/add",
        {
          name: form.name,
          email: form.email,
          complaint: form.complaint,
        }
      );

      console.log("SUCCESS RESPONSE:", res.data);

      alert("Complaint Submitted Successfully!");

      setForm({
        name: "",
        email: "",
        complaint: "",
      });

    } catch (error) {
      console.log("FULL ERROR:", error);
      console.log("ERROR MESSAGE:", error.message);
      console.log("SERVER RESPONSE:", error.response?.data);
      console.log("STATUS CODE:", error.response?.status);

      alert("Post failed");
    }
  };

  return (
    <div>
      <h1>Register Complaint</h1>

      {/* IMPORTANT: THIS MUST BE HERE */}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={form.name}
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={form.email}
          onChange={handleChange}
        />
        <br /><br />

        <textarea
          name="complaint"
          placeholder="Enter Complaint"
          value={form.complaint}
          onChange={handleChange}
        />
        <br /><br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default RegisterComplaint;