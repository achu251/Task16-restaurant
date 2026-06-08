import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import useFetchData from '../hooks/useFetchData';
import { ArrowLeft } from 'lucide-react';

const ItemDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data, loading, error } = useFetchData(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);

  if (loading) return <div className="spinner"></div>;
  if (error) return <div className="container" style={{ color: 'var(--accent-color)' }}>Error: {error}</div>;
  
  if (!data || !data.meals) return <div className="container">Item not found.</div>;

  const meal = data.meals[0];

  // Extract ingredients
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    if (meal[`strIngredient${i}`]) {
      ingredients.push(`${meal[`strIngredient${i}`]} - ${meal[`strMeasure${i}`]}`);
    } else {
      break;
    }
  }

  return (
    <div className="container" style={{ padding: '60px 0' }}>
      <button onClick={() => navigate(-1)} className="btn btn-outline" style={{ marginBottom: '30px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <ArrowLeft size={16} /> Back to Menu
      </button>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px' }}>
        <div style={{ flex: '1 1 400px' }}>
          <img 
            src={meal.strMealThumb} 
            alt={meal.strMeal} 
            style={{ width: '100%', borderRadius: '16px', boxShadow: 'var(--card-shadow)' }} 
          />
        </div>
        <div style={{ flex: '1 1 400px' }}>
          <h1 style={{ marginBottom: '10px', color: 'var(--accent-color)' }}>{meal.strMeal}</h1>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '20px' }}>
            <strong>Category:</strong> {meal.strCategory} | <strong>Area:</strong> {meal.strArea}
          </p>

          <h3 style={{ marginBottom: '15px' }}>Ingredients</h3>
          <ul style={{ marginBottom: '30px', paddingLeft: '20px', color: 'var(--text-secondary)' }}>
            {ingredients.map((ing, idx) => (
              <li key={idx} style={{ marginBottom: '5px' }}>{ing}</li>
            ))}
          </ul>

          <h3 style={{ marginBottom: '15px' }}>Instructions</h3>
          <p style={{ color: 'var(--text-secondary)', whiteSpace: 'pre-line', lineHeight: '1.8' }}>
            {meal.strInstructions}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ItemDetails;
