import Header from "./components/Header";
import Footer from "./components/Footer";
import StudentInfo from "./components/StudentInfo";

function App() {
  const student = {
    hoTen: "Le Ngoc Hieu",
    mssv: "22003005",
    lop: "DHKHMT",
  };

  return (
    <div style={{ maxWidth: "600px", margin: "0 auto" }}>
      <Header />
      <StudentInfo
        hoTen={student.hoTen}
        mssv={student.mssv}
        lop={student.lop}
      />
      <Footer />
    </div>
  );
}

export default App;