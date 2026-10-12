import CategoryGallery from "../components/CategoryGallery";
import { modelCollections } from "../data/categoryData";

function ModelPage() {
  return (
    <main className="model-page-collections">
      {modelCollections.map((collection) => (
        <CategoryGallery
          key={collection.id}
          categoryNumber={`${collection.number} — ${collection.name}`}
          categoryTitle={collection.name}
          photos={collection.photos}
        />
      ))}
    </main>
  );
}

export default ModelPage;
