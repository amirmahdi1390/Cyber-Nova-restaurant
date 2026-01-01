import { BrowserRouter } from "react-router";
import Home from "./features/home/pages/Home";
import ProjectRoutes from "./features/routes/ProjectRoutes";
import Header from "./features/shared/components/Header";
import Footer from "./features/shared/components/Footer";
function App() {
  return (
    <BrowserRouter>
    <Header></Header>
    <ProjectRoutes></ProjectRoutes>
    <Footer></Footer>
    </BrowserRouter>
  )
}

export default App;
