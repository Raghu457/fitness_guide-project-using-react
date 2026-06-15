import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function AddWorkout() {

  const navigate = useNavigate();

  const [formData, setFormData] =
    useState({
      name: "",
      category: "",
      difficulty: "",
      image: "",
      description: "",
      frequency: "",
      duration: "",
      calories: "",
      rating: ""
    });

  function handleChange(e) {

    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value
    });

  }

  async function handleSubmit(e) {

    e.preventDefault();

    const workoutData = {
      ...formData,
      exercises: []
    };

    await api.post(
      "/workouts",
      workoutData
    );

    navigate("/workouts");
  }

  return (
    <div className="form-container">

      <form
        onSubmit={handleSubmit}
      >

        <input
          type="text"
          name="name"
          placeholder="Workout Name"
          onChange={handleChange}
        />

        <input
          type="text"
          name="category"
          placeholder="Category"
          onChange={handleChange}
        />

        <input
          type="text"
          name="difficulty"
          placeholder="Difficulty"
          onChange={handleChange}
        />

        <input
          type="text"
          name="image"
          placeholder="Image URL"
          onChange={handleChange}
        />

        <textarea
          name="description"
          placeholder="Description"
          onChange={handleChange}
        />

        <input
          type="text"
          name="frequency"
          placeholder="Frequency"
          onChange={handleChange}
        />

        <input
          type="text"
          name="duration"
          placeholder="Duration"
          onChange={handleChange}
        />

        <input
          type="text"
          name="calories"
          placeholder="Calories"
          onChange={handleChange}
        />

        <input
          type="text"
          name="rating"
          placeholder="Rating"
          onChange={handleChange}
        />

        <button
          className="submit-btn"
        >
          Add Workout
        </button>

      </form>

    </div>
  );
}

export default AddWorkout;