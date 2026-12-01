
import heroImg from "./assets/hero.png";
import viteLogo from "./assets/vite.svg";
import hsiLogo from "./assets/logo nb.png";

import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
import StudentVoting from "./components/StudentVoting";

import "./App.css";

function App() {
  return (
    <>
      <section id="center">
        <div className="hero">
          <img
            src={heroImg}
            className="base"
            width="170"
            height="179"
            alt=""
          />

          <img
            src={hsiLogo}
            className="framework"
            alt="HSI BS logo"
          />

          <img
            src={viteLogo}
            className="vite"
            alt="Vite logo"
          />
        </div>

        <div>
          <h1>Wassup!🤟🏿</h1>
          <h2>Welcome to HSI-BS Basketball Club</h2>
          <p>My first Basket application.</p>
        </div>

        <StudentList />
        <StudentForm />
        {/* Student Voting App */}
        <StudentVoting />
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  );
}

export default App;
