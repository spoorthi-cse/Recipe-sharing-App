import { useState, useEffect } from "react";
import axios from "axios";
import AddRecipeForm from "./components/AddRecipeForm";
import RecipeList from "./components/RecipeList";
import "./App.css";

function App() {
  const [recipes, setRecipes] = useState([]);

  // Fetch recipes from backend
  const fetchRecipes = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/recipes");
      setRecipes(res.data);
    } catch (error) {
      console.error("Error fetching recipes:", error);
    }
  };

  useEffect(() => {
    fetchRecipes();
  }, []);

  return (
    <div className="container">
      <h1> Recipe Sharing App</h1>
      <AddRecipeForm onRecipeAdded={fetchRecipes} />
      <RecipeList recipes={recipes} onRecipeUpdated={fetchRecipes} />
    </div>
  );
}

export default App;
