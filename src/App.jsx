import Header from "./components/header";
import Footer from "./components/footer";
import ToDos from "./components/toDos";

function App() {
  return (
    <>
      <Header title="Amazon" searchBar="{false}" />
      <ToDos/>
      <Footer />
      
    </>
  );
}

export default App;
