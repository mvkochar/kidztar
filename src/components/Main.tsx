import { Route, Routes } from "react-router-dom"
import { About, Classes, Home, Teachers } from "../pages"

const Main = () => {
    return (
        <Routes>
            <Route
                path="/"
                element={<Home />}
            />
            <Route
                path="about"
                element={<About />}
            />
            <Route
                path="classes"
                element={<Classes />}
            />
            <Route
                path="teachers"
                element={<Teachers />}
            />
        </Routes>
    )
}

export default Main