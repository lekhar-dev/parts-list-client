import AboutUs from "./pages/static/AboutUs";
import Contact from "./pages/static/Contact";
import CreateUser from "./pages/user/CreateUser";
import EditUser from "./pages/user/EditUser";
import RemoveUser from "./pages/user/RemoveUser";
import RetrieveUser from "./pages/user/RetrieveUser";
import UsersList from "./pages/user/UsersList";

import CreatePart from "./pages/part/CreatePart";
import EditPart from "./pages/part/EditPart";
import RemovePart from "./pages/part/RemovePart";
import RetrievePart from "./pages/part/RetrievePart";
import PartsList from "./pages/part/PartsList";

import ProtectedRoute from "./helpers/ProtectedRoute.jsx";

import "bootstrap/dist/css/bootstrap.min.css";
import "react-toastify/dist/ReactToastify.css";

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./components/layout/Home";
import Login from "./components/layout/Login";

const App = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />

                <Route path="/auth/register" element={<CreateUser />} />
                <Route path="/login" element={<Login />} />

                <Route element={<ProtectedRoute />}>
                    <Route path="/users" element={<UsersList />} />
                    <Route path="/edit/:userId" element={<EditUser />} />
                    <Route path="/remove/:userId" element={<RemoveUser />} />
                    <Route path="/user/:userId" element={<RetrieveUser />} />

                    <Route path="/parts" element={<PartsList />} />
                    <Route path="/create-part" element={<CreatePart />} />
                    <Route path="/edit-part/:partId" element={<EditPart />} />
                    <Route path="/remove-part/:partId" element={<RemovePart />} />
                    <Route path="/parts/:partId" element={<RetrievePart />} />
                </Route>

                <Route path="/contact" element={<Contact />} />
                <Route path="/about" element={<AboutUs />} />
            </Routes>
        </BrowserRouter>
    );
};

export default App;