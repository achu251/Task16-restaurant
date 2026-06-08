import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import useFetchData from '../hooks/useFetchData';

const MenuList = () => {
  // useParams for nested route category
  const { categoryName } = useParams();
  
  // useSearchParams for search filtering
  const [searchParams, setSearchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') || '';

  // Determine API URL based on category
  const apiUrl = categoryName 
    ? `https://www.themealdb.com/api/json/v1/1/filter.php?c=${categoryName}`
    : `https://www.themealdb.com/api/json/v1/1/search.php?s=`;

  const { data, loading, error } = useFetchData(apiUrl);
  
  // Local state for filtered items when searching
  const [meals, setMeals] = useState([]);

  useEffect(() => {
    if (data && data.meals) {
      if (searchQuery) {
        setMeals(data.meals.filter(meal => meal.strMeal.toLowerCase().includes(searchQuery.toLowerCase())));
      } else {
        setMeals(data.meals);
      }
    } else {
      setMeals([]);
    }
  }, [data, searchQuery]);

  const handleSearch = (e) => {
    const value = e.target.value;
    if (value) {
      setSearchParams({ search: value });
    } else {
      setSearchParams({});
    }
  };

  if (loading) return <div className="spinner"></div>;
  if (error) return <div style={{ color: 'var(--accent-color)', textAlign: 'center' }}>Error: {error}</div>;

  return (
    <div>
      <div className="menu-search">
        <input 
          type="text" 
          placeholder="Search meals..." 
          className="form-input" 
          value={searchQuery}
          onChange={handleSearch}
          style={{ maxWidth: '400px', margin: '0 auto 30px auto', display: 'block' }}
        />
      </div>

      {meals.length === 0 ? (
        <p style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>No meals found.</p>
      ) : (
        <div className="menu-grid">
          {meals.map((meal) => (
            <div key={meal.idMeal} className="meal-card">
              <img src={meal.strMealThumb} alt={meal.strMeal} loading="lazy" />
              <div className="meal-card-content">
                <h3>{meal.strMeal}</h3>
                <Link to={`/item/${meal.idMeal}`} className="btn btn-outline" style={{ marginTop: '15px', width: '100%', textAlign: 'center' }}>
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MenuList;
