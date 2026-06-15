import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../services/api";

function WorkoutDetails() {

  const { id } = useParams();

  const [workout, setWorkout] =
    useState(null);

  useEffect(() => {
    getWorkout();
  }, []);

  async function getWorkout() {

    try {

      const response =
        await api.get(
          `/workouts/${id}`
        );

      setWorkout(response.data);

    } catch (error) {
      console.log(error);
    }
  }

  if (!workout) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className="details">

      <img
        src={workout.image}
        alt={workout.name}
      />

      <h1>{workout.name}</h1>

      <p>{workout.description}</p>

      <h3>Category</h3>
      <p>{workout.category}</p>

      <h3>Difficulty</h3>
      <p>{workout.difficulty}</p>

      <h3>Frequency</h3>
      <p>{workout.frequency}</p>

      <h3>Duration</h3>
      <p>{workout.duration}</p>

      <h3>Calories Burned</h3>
      <p>{workout.calories}</p>

      <h3>Rating</h3>
      <p>{workout.rating}</p>

      <h3>Exercises</h3>

      <ul>
        {workout.exercises.map(
          (exercise, index) => (
            <li key={index}>
              {exercise}
            </li>
          )
        )}
      </ul>

    </div>
  );
}

export default WorkoutDetails;