import Sidebar from "@/Component/Sidebar";
import Header from "@/Component/layout/header";
import MainSection from "@/Component/mainContent";
import Head from "next/head";

function App() {
  return (
    <div>
      <Header />
      <div className="flex">
        <Sidebar />
      </div>
    </div>
  );
}

export default App;
