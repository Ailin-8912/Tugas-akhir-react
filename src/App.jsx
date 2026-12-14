import heroImg from "./assets/hero.png";
import viteLogo from "./assets/vite.svg";
import hsiLogo from "./assets/hsi-logo.webp";
import StudentList from "./components/StudentList";
import StudentVoting from "./components/StudentVoting";
import Counter from "./components/counter";
import "./App.css";

function App() {
  return (
    <main id="center">
      <header className="page-header">
        <div className="intro">
          <h1>Assalamu'alaikum! 👋</h1>
          <h2>Welcome to HSI-BS React Class</h2>
          <p>My first React application.</p>
        </div>
      </header>
      <StudentList />
      <StudentVoting />
      <Counter />
    </main>
  );
}

export default App;
