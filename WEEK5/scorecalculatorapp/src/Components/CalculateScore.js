import React from "react";
import "../Stylesheets/mystyle.css";

function CalculateScore(props) {

    const average = props.total / props.goal;

    return (
        <div className="box">
            <h2>Student Score Details</h2>

            <p><b>Name :</b> {props.name}</p>

            <p><b>School :</b> {props.school}</p>

            <p><b>Total Score :</b> {props.total}</p>

            <p><b>Subjects :</b> {props.goal}</p>

            <h3>Average Score : {average}</h3>
        </div>
    );
}

export default CalculateScore;