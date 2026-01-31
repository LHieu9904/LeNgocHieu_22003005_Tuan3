function StudentInfo({ hoTen, mssv, lop }) {
  return (
    <div style={{ padding: "20px", border: "1px solid #ccc", borderRadius: "8px" }}>
      <p><strong>Họ tên:</strong> {hoTen}</p>
      <p><strong>MSSV:</strong> {mssv}</p>
      <p><strong>Lớp:</strong> {lop}</p>
    </div>
  );
}

export default StudentInfo;

