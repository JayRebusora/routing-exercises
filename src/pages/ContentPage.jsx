import { useParams } from "react-router-dom";
import celestialObjects from "../data/celestialObjects";
import NavigateBackButton from "../components/NavigateBackButton";

function ContentPage() {
  const { id } = useParams();
  const object = celestialObjects.find((obj) => obj.id === id);

  if (!object) {
    return (
      <div className="content-page">
        <NavigateBackButton />
        <h1>Object Not Found</h1>
        <p>
          The celestial object you're looking for doesn't exist in our
          encyclopedia.
        </p>
      </div>
    );
  }

  return (
    <div className="content-page">
      <NavigateBackButton />
      <span className="category">{object.category}</span>
      <h1>{object.title}</h1>
      <p>{object.content}</p>
    </div>
  );
}

export default ContentPage;
