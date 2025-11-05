import axios from "axios";

const RecipeCard = ({ recipe, onRecipeUpdated }) => {
  const handleDelete = async () => {
    await axios.delete(`/api/recipes/${recipe._id}`);
    onRecipeUpdated();
  };

  return (
    <div className="card">
      {recipe.image && <img src={recipe.image} alt={recipe.title} />}
      <h3>{recipe.title}</h3>
      <p>{recipe.description}</p>
      <p><b>Ingredients:</b> {recipe.ingredients}</p>
      <button onClick={handleDelete}>Delete</button>
    </div>
  );
};

export default RecipeCard;
