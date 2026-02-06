const BASE_URL = `${import.meta.env.VITE_BACKEND_SERVER_URL}/hoots`;

export const index = async () => {
  try {
    const res = await fetch(BASE_URL, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });

    const data = await res.json();

    return data;
  } catch (error) {
    throw new Error(error.message);
  }
};

export const show = async (hootId) => {
  try {
    const res = await fetch(`${BASE_URL}/${hootId}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });

    const data = await res.json();

    return data;
  } catch (error) {
    throw new Error(error.message);
  }
};

export const create = async (formData) => {
  try {
    const res = await fetch(BASE_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const data = await res.json();

    return data;
  } catch (error) {
    throw new Error(error.message);
  }
};

export const deleteHoot = async (hootId) => {
  try {
    const res = await fetch(`${BASE_URL}/${hootId}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
    const data = await res.json();

    return data;
  } catch (error) {
    throw new Error(error.message);
  }
};

export const updateHoot = async (hoot, hootId) => {
  try {
    const res = await fetch(`${BASE_URL}/${hootId}/`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(hoot),
    });
    const data = await res.json();
    return data;
  } catch (error) {
    throw new Error(error.message);
  }
};

export const addComment = async (comment, hootId) => {
  try {
    const res = await fetch(`${BASE_URL}/${hootId}/comments/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify(comment),
    });

    const data = res.json();

    return data;
  } catch (error) {
    throw new Error(error.message);
  }
};

export const deleteComment = async (commentId, hootId) => {
  try {
    const res = await fetch(`${BASE_URL}/${hootId}/comments/${commentId}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
    const data = res.json();

    return data;
  } catch (error) {
    throw new Error(error.message);
  }
};

export const updateComment = async (commentId, hootId, comment) => {
  try {
    const res = await fetch(`${BASE_URL}/${hootId}/comments/${commentId}`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": 'application/json'
      },
      body: JSON.stringify(comment)
    });
    const data = res.json();

    return data;
  } catch (error) {
    throw new Error(error.message);
  }
};
