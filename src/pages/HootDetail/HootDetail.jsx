import { useState, useEffect, useContext } from "react";
import { useParams, Link } from "react-router";
import { show } from "../../services/hootService";
import { toast } from "react-toastify";
import CommentForm from "../../components/CommentForm/CommentForm";
import { addComment, deleteComment } from "../../services/hootService";
import { UserContext } from "../../contexts/UserContext";

const HootDetail = ({ handleDeleteHoot }) => {
  const [hoot, setHoot] = useState(null);
  const { hootId } = useParams();
  const { user } = useContext(UserContext);

  useEffect(() => {
    const fetchData = async () => {
      const fetchedHoot = await show(hootId);
      if (fetchedHoot.err) {
        return toast(fetchedHoot.err);
      }
      setHoot(fetchedHoot);
    };

    fetchData();
  }, [hootId]);

  if (!hoot) {
    return <main>Loading....</main>;
  }

  const handleAddComment = async (comment) => {
    const newComment = await addComment(comment, hoot._id);
    if (newComment.err) {
      return toast(newComment.err);
    }
    // const hootCopy = {...hoot}
    // hootCopy.comments.push(newComment)
    setHoot({ ...hoot, comments: [...hoot.comments, newComment] });
  };

  const handleDeleteComment = async (commentId) => {
    try {
      const deletedComment = await deleteComment(commentId, hootId);

      if (deletedComment.err) throw new Error(deleteComment.err);

      setHoot({
        ...hoot,
        comments: hoot.comments.filter((c) => c._id !== commentId),
      });
      toast("Successfully Deleted!");
    } catch (error) {
      toast(error.message);
    }
  };

  return (
    <main>
      <section>
        <header>
          <p>{hoot.category.toUpperCase()}</p>
          <h1>{hoot.title}</h1>
          <p>{`${hoot.author.username} posted on ${new Date(hoot.createdAt).toLocaleDateString()}`}</p>
        </header>
        <p>{hoot.text}</p>
        <Link to={`/hoots/${hootId}/edit`}>Edit</Link>
        {hoot.author._id === user._id && (
          <button onClick={() => handleDeleteHoot(hootId)}>
            Delete Button
          </button>
        )}
      </section>
      <section>
        <h2>Comments</h2>
        <CommentForm handleAddComment={handleAddComment} />

        {!hoot.comments.length && <p>There are no comments.</p>}

        {hoot.comments.map((comment) => {
          return (
            <article key={comment._id}>
              <header>
                <p>{`${comment.author.username} posted on ${new Date(comment.createdAt).toLocaleDateString()}`}</p>
              </header>
              <p>{comment.text}</p>
              {comment.author._id === user._id && (
                <>
                  <Link to={`/hoots/${hootId}/comments/${comment._id}/edit`}>
                    <button> Edit Comment </button>
                  </Link>
                  <button onClick={() => handleDeleteComment(comment._id)}>
                    Delete Button
                  </button>
                </>
              )}
            </article>
          );
        })}
      </section>
    </main>
  );
};

export default HootDetail;
