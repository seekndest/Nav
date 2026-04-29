import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Route, Routes, NavLink } from 'react-router-dom';
import RecipeListPage from './pages/RecipeListPage';
import RecipeDetailPage from './pages/RecipeDetailPage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
  return (
    <BrowserRouter>
    <header>
      <nav>
       <NavLink 
            to="/" 
            className={({ isActive }) => isActive ? "active-link" : "link"}
          >Главная</NavLink>
           <NavLink 
            to="/recipes" 
            className={({ isActive }) => isActive ? "active-link" : "link"}
          >Рецепты</NavLink>
          </nav>
    </header>
    <Routes>
      <Route path="/" element={<div>Добро пожаловать в книгу рецептов</div>}/>
      <Route path="/recipes" element={<RecipeListPage/>}/>
    <Route path="/recipes/:recipeId" element={<RecipeDetailPage></RecipeDetailPage>}></Route>
    <Route path="*" element={<NotFoundPage />} />
    </Routes>
    </BrowserRouter>
  );
}

export default App;
