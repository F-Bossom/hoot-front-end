import { useState, useContext, useEffect } from "react";
import "./App.css";
import Navbar from "./components/Navbar/Navbar";
import SignUpForm from "./components/SignUpForm/SignUpForm";
import { Routes, Route, useNavigate } from "react-router";
import { ToastContainer, toast } from "react-toastify";
import SignInForm from "./components/SignInForm/SignInForm";
import HomePage from "./components/HomePage/HomePage";
import Dashboard from "./components/Dashboard/Dashboard";
import { UserContext } from "./contexts/UserContext";
import HootList from "./pages/HootList/HootList";
import * as hootService from "./services/hootService";
import HootDetail from "./pages/HootDetail/HootDetail";
import HootForm from "./pages/HootForm/HootForm";
import CommentForm from "./components/CommentForm/CommentForm";

function App() {
  const makeToastMessage = (text) => toast(text);
  const { user } = useContext(UserContext);
  const [hoots, setHoots] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      const allHoots = await hootService.index();
      if (allHoots.err) {
        return toast(allHoots.err);
      }
      setHoots(allHoots);
    };

    fetchData();
  }, []);

  const handleAddHoot = async (formData) => {
    try {
      const newHoot = await hootService.create(formData);
      if (newHoot.err) {
        throw new Error(newHoot.err);
      }
      setHoots((prev) => [...prev, newHoot]);
      navigate(`/hoots/${newHoot._id}`);
    } catch (error) {
      toast(error.message);
    }
  };

  const handleDeleteHoot = async (hootId) => {
    try {
      const deletedHoot = await hootService.deleteHoot(hootId);
      if (deletedHoot.err) {
        throw new Error(deletedHoot.err);
      }

      setHoots(hoots.filter((hoot) => hoot._id !== hootId));
      toast("Your Hoot has been deleted");
      navigate("/hoots");
    } catch (error) {
      toast(error.message);
    }
  };
  const handleEditHoot = async (formData, hootId) => {
    try {
      const updatedHoot = await hootService.updateHoot(formData, hootId);
      if (updatedHoot.err) {
        throw new Error(updatedHoot.err);
      }
      setHoots(hoots.map((h) => (h._id === hootId ? updatedHoot : h)));
      toast("Successfully updated your Hoot!");
      navigate(`/hoots/${hootId}`);
    } catch (error) {
      toast(error.message);
    }
  };

  const handleUpdateComment = async (comment, commentId, hootId) => {
    try {
      const updatedComment = await hootService.updateComment(
        commentId,
        hootId,
        comment,
      );
      
      if (updatedComment.err) throw new Error(updatedComment.err);
      
      toast("Updated Comment Successfully")
      navigate(`/hoots/${hootId}`);

    } catch (error) {
      toast(error.message);
    }
  };
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={user ? <Dashboard /> : <HomePage />} />
        {user ? (
          <>
            <Route path="/hoots" element={<HootList hoots={hoots} />} />
            <Route
              path="/hoots/new"
              element={<HootForm handleAddHoot={handleAddHoot} />}
            />
            <Route
              path="/hoots/:hootId"
              element={<HootDetail handleDeleteHoot={handleDeleteHoot} />}
            />
            <Route
              path="/hoots/:hootId/edit"
              element={<HootForm handleEditHoot={handleEditHoot} />}
            />
            <Route
              path="/hoots/:hootId/comments/:commentId/edit"
              element={
                <CommentForm handleUpdateComment={handleUpdateComment} />
              }
            />
          </>
        ) : (
          <>
            <Route
              path="/sign-up"
              element={<SignUpForm makeToastMessage={makeToastMessage} />}
            />
            <Route path="/sign-in" element={<SignInForm />} />
          </>
        )}
      </Routes>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
        // transition={Bounce}
      />
    </>
  );
}

export default App;

/*

    <Container>
          <h1>My Fancy list</h1>
          <ul>
            <li>1</li>
            <li>1</li>
            <li>1</li>
            <li>1</li>
            <li>1</li>
            <li>1</li>
          </ul>
      </Container> */

function Container({ children }) {
  return (
    <div
      style={{
        height: "50vh",
        width: "50vw",
        backgroundColor: "white",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "item",
        color: "black",
      }}
    >
      {children}
    </div>
  );
}
