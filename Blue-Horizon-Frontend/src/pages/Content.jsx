import DOMPurify from "dompurify";
import { useParams } from "react-router-dom";
import { useEffect, useState} from "react";
import postServices from "../services/post.Service";

function Content() {
  const { id } = useParams(); // destructure id directly
  const [data, setData] = useState(null);
  const [notFound, setNotFound] = useState(false);

  async function fetchPost(postId) {
    setNotFound(false);
    try {
      const res = await postServices.getPostById(postId);
      if (res) {
        setData(res);
      } else {
        setData(null);
        setNotFound(true);
      }
    } catch (error) {
      setNotFound(true);
      console.log(`Error: ${error}`);
    }
  }

  useEffect(() => {
    if (id) fetchPost(id);
  }, [id]);

  if (notFound) {
    return <div className="text-center mt-10">This story could not be found.</div>;
  }

  if (!data) {
    return <div className="text-center mt-10">Loading...</div>;
  }

  return (
    <div className="max-w-3xl mx-auto mt-10 px-4">
      {/* Title */}
      <h1 className="text-3xl font-bold text-center mb-6">{data.title}</h1>

      {/* Thumbnail */}
      {data.thumbnail_url && (
        <div className="flex justify-center mb-6">
          <img
            src={data.thumbnail_url}
            alt="Post Thumbnail"
            className="max-w-full rounded-lg shadow-lg"
          />
        </div>
      )}

      {/* HTML Content */}
      <div
        className="prose max-w-none"
        dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(data.content || "") }}
      />
    </div>
  );
}

export default Content;
