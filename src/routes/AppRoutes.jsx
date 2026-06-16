import {
  Routes,
  Route
} from "react-router-dom";

import Home from "../pages/Home";

import Workouts from "../pages/Workouts";

import WorkoutDetails from "../pages/WorkoutDetails";

import AddWorkout from "../pages/AddWorkout";

import EditWorkout from "../pages/EditWorkout";

import Login from "../pages/Login";

import Register from "../pages/Register";

import Logout from "../pages/Logout";

import Favorites from "../pages/Favorites";

import Bmi from "../pages/Bmi";

import ProtectedRoute
from "./ProtectedRoute";

function AppRoutes() {

  return (

    <Routes>

      <Route
        path="/"
        element={<Home />}
      />

      <Route
        path="/workouts"
        element={<Workouts />}
      />

      <Route
        path="/workouts/:id"
        element={<WorkoutDetails />}
      />

      <Route
        path="/favorites"
        element={<Favorites />}
      />

      <Route
        path="/bmi"
        element={<Bmi />}
      />

      <Route
        path="/register"
        element={<Register />}
      />

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/logout"
        element={<Logout />}
      />

      <Route
        path="/add-workout"
        element={
          <ProtectedRoute>
            <AddWorkout />
          </ProtectedRoute>
        }
      />

      <Route
        path="/edit-workout/:id"
        element={
          <ProtectedRoute>
            <EditWorkout />
          </ProtectedRoute>
        }
      />

    </Routes>

  );

}

export default AppRoutes;