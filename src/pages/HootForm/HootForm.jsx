import { useState, useEffect } from "react";
import { useParams } from "react-router";
import * as hootService from "../../services/hootService";
import { toast } from "react-toastify";

const initialState = {
  title: "",
  text: "",
  category: "News",
};

const HootForm = ({ handleAddHoot, handleEditHoot }) => {
  const [formData, setFormData] = useState(initialState);
  const { hootId } = useParams();

  useEffect(() => {
    const fetchData = async () => {
      const hootData = await hootService.show(hootId);
      if (hootData.err) {
        return toast(hootData.err);
      }
      setFormData(hootData);
    };

    if (hootId) fetchData();

    return () => setFormData(initialState)
  }, [hootId]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (hootId) {
      handleEditHoot(formData, hootId);
    } else {
      handleAddHoot(formData);
    }

    setFormData(initialState);
  };

  return (
    <main>
      <h1>{hootId ? "Edit Hoot" : "New Hoot"}</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="title-input">Title</label>
        <input
          type="text"
          id="title-input"
          name="title"
          value={formData.title}
          onChange={handleChange}
        />

        <label htmlFor="text-input">Text</label>
        <input
          type="text"
          id="text-input"
          name="text"
          value={formData.text}
          onChange={handleChange}
        />
        <label htmlFor="category-input">Category</label>
        <select
          required
          name="category"
          id="category-input"
          value={formData.category}
          onChange={handleChange}
        >
          <option value="News">News</option>
          <option value="Games">Games</option>
          <option value="Music">Music</option>
          <option value="Movies">Movies</option>
          <option value="Sports">Sports</option>
          <option value="Television">Television</option>
        </select>
        <button type="submit">Submit</button>
      </form>
    </main>
  );
};

export default HootForm;
