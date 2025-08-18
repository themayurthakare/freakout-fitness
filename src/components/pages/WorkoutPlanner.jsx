import React, { useState } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../../auth/useAuth";
import { db } from "../../../firebase";
import { doc, setDoc } from "firebase/firestore";
import "./WorkoutPlanner.css"; // external CSS

const WorkoutPlanner = () => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;

  const [formData, setFormData] = useState({
    age: "",
    gender: "",
    height: "",
    weight: "",
    goal: "",
    activityLevel: "",
    workoutExperience: "",
    injuries: "",
    foodPreferences: "",
    mealFrequency: "",
    workoutDays: "",
    budget: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Send to n8n webhook
      await fetch(
        "http://localhost:5678/webhook-test/c294337e-4e86-4d59-9195-690d2c0c1c0d",
        {
          //   await fetch("http://localhost:5678/webhook-test/fitness-plan", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userId: user.uid, ...formData }),
        }
      );

      // Save to Firestore
      await setDoc(doc(db, "workoutPlans", user.uid), {
        ...formData,
        createdAt: new Date(),
      });

      alert("Data sent to n8n and saved to Firebase!");
    } catch (error) {
      console.error(error);
      alert("Error saving data.");
    }
  };

  return (
    <div className="workout-container">
      <h2>Workout Planner</h2>
      <form className="workout-form" onSubmit={handleSubmit}>
        {Object.keys(formData).map((key) => (
          <input
            key={key}
            name={key}
            placeholder={key
              .replace(/([A-Z])/g, " $1")
              .replace(/^./, (str) => str.toUpperCase())}
            value={formData[key]}
            onChange={handleChange}
            required
          />
        ))}
        <button type="submit" className="submit-btn">
          Submit
        </button>
      </form>
    </div>
  );
};

export default WorkoutPlanner;
