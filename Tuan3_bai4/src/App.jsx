import { useState } from "react";
import StatusBadge from "./components/StatusBadge";

function App() {
  const [status, setStatus] = useState("offline");

  const changeStatus = () => {
    if (status === "offline") setStatus("online");
    else if (status === "online") setStatus("busy");
    else setStatus("offline");
  };

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "50px",
      }}
    >
      <h2>User Status</h2>

      <StatusBadge status={status} />

      <br /><br />

      <button onClick={changeStatus}>
        Đổi trạng thái
      </button>
    </div>
  );
}

export default App;
