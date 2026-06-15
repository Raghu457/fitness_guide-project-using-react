import { useState } from "react";

function BMI() {

  const [weight, setWeight] =
    useState("");

  const [height, setHeight] =
    useState("");

  const [bmi, setBmi] =
    useState(null);

  const [status, setStatus] =
    useState("");

  function calculateBMI() {

    if (!weight || !height) {

      alert(
        "Please enter weight and height"
      );

      return;

    }

    const heightInMeters =
      height / 100;

    const bmiValue =
      (
        weight /
        (
          heightInMeters *
          heightInMeters
        )
      ).toFixed(1);

    setBmi(bmiValue);

    if (bmiValue < 18.5) {

      setStatus("Underweight");

    }

    else if (bmiValue < 25) {

      setStatus(
        "Normal Weight"
      );

    }

    else if (bmiValue < 30) {

      setStatus(
        "Overweight"
      );

    }

    else {

      setStatus("Obese");

    }

  }

  return (

    <div className="bmi-container">

      <h1>
        BMI Calculator
      </h1>

      <div className="bmi-card">

        <input
          type="number"
          placeholder="Weight (kg)"
          value={weight}
          onChange={(e) =>
            setWeight(
              e.target.value
            )
          }
        />

        <input
          type="number"
          placeholder="Height (cm)"
          value={height}
          onChange={(e) =>
            setHeight(
              e.target.value
            )
          }
        />

        <button
          className="submit-btn"
          onClick={
            calculateBMI
          }
        >
          Calculate BMI
        </button>

        {
          bmi && (

            <div
              className="bmi-result"
            >

              <h2>
                BMI :
                {bmi}
              </h2>

              <h3>
                {status}
              </h3>

            </div>

          )
        }

      </div>

    </div>

  );

}

export default BMI;