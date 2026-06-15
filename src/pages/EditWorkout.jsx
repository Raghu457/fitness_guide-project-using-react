import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function EditWorkout() {

  const { id } = useParams();

  const navigate = useNavigate();

  const [formData, setFormData] =
    useState({});

  useEffect(() => {
    getWorkout();
  }, []);

  async function getWorkout() {

    const response =
      await api.get(
        `/workouts/${id}`
      );

    setFormData(response.data);
  }

  function handleChange(e) {

    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value
    });

  }

  async function handleSubmit(e) {

    e.preventDefault();

    await api.put(
      `/workouts/${id}`,
      formData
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
          value={formData.name || ""}
          onChange={handleChange}
        />

        <input
          type="text"
          name="category"
          value={formData.category || ""}
          onChange={handleChange}
        />

        <input
          type="text"
          name="difficulty"
          value={formData.difficulty || ""}
          onChange={handleChange}
        />

        <input
          type="text"
          name="image"
          value={formData.image || ""}
          onChange={handleChange}
        />

        <textarea
          name="description"
          value={formData.description || ""}
          onChange={handleChange}
        />

        <button
          className="submit-btn"
        >
          Update Workout
        </button>

      </form>

    </div>
  );
}

export default EditWorkout;