import { Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";

const Home = lazy(() => import("./components/home"));
const Jobs = lazy(() => import("./components/jobs"));
const JobDetailes = lazy(() => import("./components/jobDetailes"));

import Login from "./Components/login";
import ProtectedRoute from "./components/protectedRoute";
import NotFound from "./components/notFound";

const App = () => (

    <Suspense fallback={
        <div className="d-flex justify-content-center">
            <div className="spinner-border" role="status">
                <span className="sr-only">Loading...</span>
            </div>
        </div>
    }>

        <Routes>

            <Route path="/" element={<ProtectedRoute Component={Home} />}></Route>

            <Route path="/jobs" element={<ProtectedRoute Component={Jobs} />}></Route>

            <Route path="/jobs/:id" element={<ProtectedRoute Component={JobDetailes} />}></Route>

            <Route path="/login" element={<Login />}></Route>

            <Route path="/*" element={<NotFound />}></Route>

        </Routes>

    </Suspense>
)

export default App
