import {
  useDispatch,
  useSelector
} from "react-redux";

import {
  removeFavorite
} from "../features/favoriteSlice";

function Favorites() {

  const dispatch =
    useDispatch();

  const favorites =
    useSelector(
      state =>
        state.favorites
    );

  return (

    <div className="favorites-container">

      <h1 className="page-title">
        Favorite Workouts
      </h1>

      {
        favorites.length === 0 ?

        (
          <div className="empty-favorites">

            <h2>
              No Favorite Workouts
            </h2>

            <p>
              Add workouts from
              workout page.
            </p>

          </div>
        )

        :

        (

          <div className="favorites-grid">

            {
              favorites.map(
                workout => (

                  <div
                    key={workout.id}
                    className="favorite-card"
                  >

                    <img
                      src={workout.image}
                      alt={workout.name}
                    />

                    <div className="favorite-content">

                      <h2>
                        {workout.name}
                      </h2>

                      <p>
                        {workout.category}
                      </p>

                      <p>
                        {workout.difficulty}
                      </p>

                      <p>
                        ⭐ {workout.rating}
                      </p>

                      <button
                        onClick={() =>
                          dispatch(
                            removeFavorite(
                              workout.id
                            )
                          )
                        }
                      >
                        Remove
                      </button>

                    </div>

                  </div>

                )
              )
            }

          </div>

        )
      }

    </div>

  );
}

export default Favorites;