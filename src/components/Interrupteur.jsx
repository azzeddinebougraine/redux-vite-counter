import { useSelector, useDispatch } from "react-redux";
import { toggle } from "../store/switchSlice";

export function Interrupteur() {
  const isOn = useSelector((state) => state.interrupteur.isOn);
  const dispatch = useDispatch();

  return (
    <div style={{ border: "2px solid #4a86d8", width: 220, margin: "40px auto", padding: 20, textAlign: "center" }}>
      <h2>État : {isOn ? "ON" : "OFF"}</h2>
      <img
        src={isOn ? "/lamp-on.png" : "/lamp-off.png"}
        alt={isOn ? "lampe allumée" : "lampe éteinte"}
        width={100}
      />
      <br />
      <button onClick={() => dispatch(toggle())}>Changer l'état</button>
    </div>
  );
}