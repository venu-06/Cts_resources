import trainers from "../TrainersMock";
import { Link } from "react-router-dom";

function TrainersList() {
    return (
        <div>
            <h2>Trainers List</h2>

            <ul>
                {trainers.map((trainer) => (
                    <li key={trainer.TrainerId}>
                        <Link to={`/trainers/${trainer.TrainerId}`}>
                            {trainer.Name}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default TrainersList;