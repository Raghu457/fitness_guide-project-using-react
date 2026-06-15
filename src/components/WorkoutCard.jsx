import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";

import {
  addFavorite
} from "../features/favoriteSlice";

function WorkoutCard({
  workout,
  onDelete
}) {

  const dispatch =
    useDispatch();

  function handleFavorite() {

    dispatch(
      addFavorite(workout)
    );

  }

  return (

    <div className="card">

      <img
        src={workout.image}
        alt={workout.name}
      />

      <h3>{workout.name}</h3>

      <p>
        Category :
        {workout.category}
      </p>

      <p>
        Difficulty :
        {workout.difficulty}
      </p>

      <p>
        ⭐ {workout.rating}
      </p>

      <button
        className="favorite-btn"
        onClick={handleFavorite}
      >
        ❤ Add To Favorites
      </button>

      <div className="card-actions">

        <Link
          className="view-btn"
          to={`/workouts/${workout.id}`}
        >
          View
        </Link>

        <Link
          className="edit-btn"
          to={`/edit-workout/${workout.id}`}
        >
          Edit
        </Link>

        <button
          className="delete-btn"
          onClick={() =>
            onDelete(workout.id)
          }
        >
          Delete
        </button>

      </div>

    </div>

  );
}

export default WorkoutCard;