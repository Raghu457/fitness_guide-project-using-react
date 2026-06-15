import { useEffect, useState } from "react";
import api from "../services/api";
import WorkoutCard from "../components/WorkoutCard";
import { Link } from "react-router-dom";

function Workouts() {

  const [workouts, setWorkouts] =
    useState([]);

  const [search, setSearch] =
    useState("");

  const [difficulty,
    setDifficulty] =
    useState("");

  useEffect(() => {
    getWorkouts();
  }, []);

  async function getWorkouts() {

    try {

      const response =
        await api.get("/workouts");

      setWorkouts(response.data);

    } catch (error) {
      console.log(error);
    }
  }

  async function deleteWorkout(id) {

    await api.delete(
      `/workouts/${id}`
    );

    setWorkouts(
      workouts.filter(
        workout =>
          workout.id !== id
      )
    );
  }

  const filteredWorkouts =
    workouts.filter(workout => {

      const searchMatch =
        workout.name
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const difficultyMatch =
        difficulty === ""
          ? true
          : workout.difficulty ===
            difficulty;

      return (
        searchMatch &&
        difficultyMatch
      );

    });

  return (
    <>

      <h1>
        Workout Splits
      </h1>

      <input
        type="text"
        placeholder="Search Workout"
        value={search}
        onChange={(e) =>
          setSearch(
            e.target.value
          )
        }
      />

      <br />
      <br />

      <select
        onChange={(e) =>
          setDifficulty(
            e.target.value
          )
        }
      >

        <option value="">
          All Levels
        </option>

        <option value="Beginner">
          Beginner
        </option>

        <option value="Intermediate">
          Intermediate
        </option>

        <option value="Advanced">
          Advanced
        </option>

      </select>

      <br />
      <br />

      <Link
        to="/add-workout"
        className="submit-btn"
      >
        Add Workout
      </Link>

      <br />
      <br />

      <div className="destinations">

        {filteredWorkouts.map(
          workout => (

            <WorkoutCard
              key={workout.id}
              workout={workout}
              onDelete={
                deleteWorkout
              }
            />

          )
        )}

      </div>

    </>
  );
}

export default Workouts;