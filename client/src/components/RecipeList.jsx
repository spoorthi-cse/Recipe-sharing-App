import axios from "axios";

const RecipeList = ({ recipes, onRecipeUpdated }) => {
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this recipe?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/recipes/${id}`);
      onRecipeUpdated();
    } catch (error) {
      console.error("Error deleting recipe:", error);
    }
  };

  if (!Array.isArray(recipes) || recipes.length === 0) {
    return <p style={{ textAlign: "center" }}>No recipes yet! Add one above 👆</p>;
  }

  return (
    <div className="recipe-list">
      {recipes.map((recipe) => (
        <div key={recipe._id} className="recipe-card">
          <img
            src={recipe.image}
            alt={recipe.title}
            className="recipe-image"
          />
          <h2>{recipe.title}</h2>
          <p>{recipe.description}</p>
          <p>
            <strong>Ingredients:</strong> {recipe.ingredients.join(", ")}
          </p>
          <button className="delete-btn" onClick={() => handleDelete(recipe._id)}>
            Delete ❌
          </button>
        </div>
      ))}
    </div>
  );
};

export default RecipeList;
