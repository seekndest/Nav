import recipe from "../recipe";
import { Link } from 'react-router-dom';

function RecipeListPage() {
    return (
        <div>
        {recipe.map((recip) => (
            <div key={recip.id}>
                <ul>
                    <Link to={`/recipes/${recip.id}`}><li>{recip.name}</li></Link>
                    <li>{recip.ingredients}</li>
                    <li>{recip.instructions}</li>
                </ul>
            </div>
        ))}
        </div>
    )
};

export default RecipeListPage;