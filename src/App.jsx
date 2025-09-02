import "./App.css";
import ComponenteHeader from "./components/ComponenteHeader.jsx";
import ComponenteContainer from "./components/ComponenteContainer.jsx";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center gap-6 p-6">
      <ComponenteHeader />
      <ComponenteContainer />
    </div>
  );
}

