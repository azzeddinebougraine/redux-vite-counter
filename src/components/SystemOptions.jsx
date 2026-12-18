import { useSelector, useDispatch } from "react-redux";
import { toggleOption } from "../store/optionsSlice";

const labels = { wifi: "Wi-Fi", bluetooth: "Bluetooth", gps: "GPS" };

export default function SystemOptions() {
  const options = useSelector((state) => state.options);
  const dispatch = useDispatch();

  return (
    <div>
      <h2>Options système</h2>
      {Object.keys(labels).map((key) => (
        <p key={key}>
          {labels[key]} :{" "}
          <b style={{ color: options[key] ? "green" : "red" }}>
            {options[key] ? "ON" : "OFF"}
          </b>{" "}
          <button onClick={() => dispatch(toggleOption(key))}>Changer</button>
        </p>
      ))}
    </div>
  );
}