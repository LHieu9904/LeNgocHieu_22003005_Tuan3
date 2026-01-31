function StatusBadge({ status }) {
  const getStyle = () => {
    switch (status) {
      case "online":
        return { backgroundColor: "green" };
      case "offline":
        return { backgroundColor: "gray" };
      case "busy":
        return { backgroundColor: "red" };
      default:
        return { backgroundColor: "black" };
    }
  };

  return (
    <span
      style={{
        ...getStyle(),
        color: "white",
        padding: "8px 16px",
        borderRadius: "20px",
        fontWeight: "bold",
      }}
    >
      {status}
    </span>
  );
}

export default StatusBadge;
