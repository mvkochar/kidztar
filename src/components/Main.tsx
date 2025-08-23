import { Route, Routes } from "react-router-dom"
import { About, Classes, Home } from "../pages"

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
        </Routes>
    )
}

export default Main