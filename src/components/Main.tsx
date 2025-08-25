import { Route, Routes } from "react-router-dom"
import { About, Blog, Classes, Contact, Events, Home, Teachers } from "../pages"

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
            <Route
                path="events"
                element={<Events />}
            />
            <Route
                path="blog"
                element={<Blog />}
            />
            <Route
                path="contact"
                element={<Contact />}
            />
        </Routes>
    )
}

export default Main