import { useParams } from 'react-router-dom';
import recipe from '../recipe';
function RecipeDetailPage() {
    const { recipeId } = useParams();
    const currentRecipe = recipe.find(item => item.id == Number(recipeId));
    return (
        <div>
            <h1>{currentRecipe.name}</h1>
            <p>{currentRecipe.ingredients}</p>
            <p>{currentRecipe.instructions}</p>
        </div>
    );
};

export default RecipeDetailPage;