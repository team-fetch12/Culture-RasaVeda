import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./styles.css";

// Complete set of 24 mock recipes to power the filters and pagination
const mockRecipes = [
  {
    id: 1,
    name: "Rogan Josh",
    region: "Kashmir",
    community: "Kashmiri",
    language: "Kashmiri",
    dietaryTag: "Non-Veg",
    description:
      "A classic slow-cooked lamb curry with intense Kashmiri spices.",
    origin: "Srinagar",
    ingredients: ["Lamb", "Kashmiri chilies", "Yogurt", "Fennel powder"],
  },
  {
    id: 2,
    name: "Kashmiri Dum Aloo",
    region: "Kashmir",
    community: "Kashmiri",
    language: "Kashmiri",
    dietaryTag: "Veg",
    description: "Baby potatoes slow-cooked in a rich yogurt and fennel gravy.",
    origin: "Kashmir Valley",
    ingredients: [
      "Baby potatoes",
      "Yogurt",
      "Mustard oil",
      "Dry ginger powder",
    ],
  },
  {
    id: 3,
    name: "Butter Chicken",
    region: "Punjab",
    community: "Punjabi",
    language: "Punjabi",
    dietaryTag: "Non-Veg",
    description: "Tender chicken cooked in a rich, creamy tomato gravy.",
    origin: "Amritsar",
    ingredients: ["Chicken", "Tomatoes", "Cream", "Butter", "Kasuri methi"],
  },
  {
    id: 4,
    name: "Chole Bhature",
    region: "Punjab",
    community: "Punjabi",
    language: "Punjabi",
    dietaryTag: "Veg",
    description: "Spicy chickpea curry served with fluffy fried bread.",
    origin: "Punjab",
    ingredients: ["Chickpeas", "Maida (flour)", "Onions", "Chana masala"],
  },
  {
    id: 5,
    name: "Sarson Da Saag",
    region: "Punjab",
    community: "Sikh",
    language: "Punjabi",
    dietaryTag: "Veg",
    description: "A winter staple made of mustard greens and spices.",
    origin: "Punjab Rural",
    ingredients: ["Mustard greens", "Spinach", "Maize flour", "Garlic", "Ghee"],
  },
  {
    id: 6,
    name: "Misal Pav",
    region: "Maharashtra",
    community: "Marathi",
    language: "Marathi",
    dietaryTag: "Vegan",
    description:
      "A spicy sprouted moth bean curry served with soft bread rolls.",
    origin: "Pune",
    ingredients: ["Moth beans", "Godha masala", "Onions", "Tomatoes", "Pav"],
  },
  {
    id: 7,
    name: "Vada Pav",
    region: "Maharashtra",
    community: "Marathi",
    language: "Marathi",
    dietaryTag: "Vegan",
    description:
      "The iconic Mumbai street food; a fried potato dumpling inside a bun.",
    origin: "Mumbai",
    ingredients: ["Potatoes", "Besan (gram flour)", "Garlic chutney", "Pav"],
  },
  {
    id: 8,
    name: "Kolhapuri Chicken",
    region: "Maharashtra",
    community: "Marathi",
    language: "Marathi",
    dietaryTag: "Non-Veg",
    description:
      "A fiery chicken curry made with specially roasted Kolhapuri spices.",
    origin: "Kolhapur",
    ingredients: ["Chicken", "Coconut", "Kolhapuri masala", "Sesame seeds"],
  },
  {
    id: 9,
    name: "Goan Fish Curry",
    region: "Goa",
    community: "Goan",
    language: "Konkani",
    dietaryTag: "Non-Veg",
    description: "A tangy and spicy fish curry made with coconut and kokum.",
    origin: "Coastal Goa",
    ingredients: ["Kingfish", "Coconut", "Kokum", "Tamarind", "Red chilies"],
  },
  {
    id: 10,
    name: "Pork Vindaloo",
    region: "Goa",
    community: "Goan",
    language: "Konkani",
    dietaryTag: "Non-Veg",
    description: "A deeply flavorful, sweet, spicy, and sour pork dish.",
    origin: "Goa",
    ingredients: ["Pork", "Vinegar", "Garlic", "Kashmiri chilies", "Cloves"],
  },
  {
    id: 11,
    name: "Dhokla",
    region: "Gujarat",
    community: "Gujarati",
    language: "Gujarati",
    dietaryTag: "Veg",
    description: "A savory, steamed cake made from gram flour.",
    origin: "Ahmedabad",
    ingredients: ["Gram flour", "Yogurt", "Mustard seeds", "Green chilies"],
  },
  {
    id: 12,
    name: "Undhiyu",
    region: "Gujarat",
    community: "Gujarati",
    language: "Gujarati",
    dietaryTag: "Jain",
    description:
      "A mixed vegetable dish that is a regional specialty of Surat.",
    origin: "Surat",
    ingredients: ["Surti papdi", "Sweet potato", "Raw banana", "Muthiya"],
  },
  {
    id: 13,
    name: "Kosha Mangsho",
    region: "Bengal",
    community: "Bengali",
    language: "Bengali",
    dietaryTag: "Non-Veg",
    description: "A rich, dark, and spicy Bengali mutton curry.",
    origin: "Kolkata",
    ingredients: ["Mutton", "Mustard oil", "Onions", "Yogurt", "Garam masala"],
  },
  {
    id: 14,
    name: "Shorshe Ilish",
    region: "Bengal",
    community: "Bengali",
    language: "Bengali",
    dietaryTag: "Non-Veg",
    description: "Hilsa fish cooked in a pungent mustard sauce.",
    origin: "West Bengal",
    ingredients: [
      "Hilsa fish",
      "Mustard paste",
      "Green chilies",
      "Mustard oil",
    ],
  },
  {
    id: 15,
    name: "Chholar Dal",
    region: "Bengal",
    community: "Bengali",
    language: "Bengali",
    dietaryTag: "Veg",
    description: "Bengal gram lentils cooked with coconut and subtle spices.",
    origin: "Bengal",
    ingredients: ["Chana dal", "Coconut chunks", "Raisins", "Ghee"],
  },
  {
    id: 16,
    name: "Chettinad Chicken",
    region: "Tamil Nadu",
    community: "Tamil",
    language: "Tamil",
    dietaryTag: "Non-Veg",
    description:
      "One of the spiciest and most aromatic chicken dishes in India.",
    origin: "Chettinad",
    ingredients: [
      "Chicken",
      "Black pepper",
      "Fennel seeds",
      "Star anise",
      "Coconut",
    ],
  },
  {
    id: 17,
    name: "Idli Sambar",
    region: "Tamil Nadu",
    community: "Tamil",
    language: "Tamil",
    dietaryTag: "Vegan",
    description: "Steamed rice cakes served with a lentil and vegetable stew.",
    origin: "Chennai",
    ingredients: [
      "Rice",
      "Urad dal",
      "Toor dal",
      "Tamarind",
      "Mixed vegetables",
    ],
  },
  {
    id: 18,
    name: "Bisi Bele Bath",
    region: "Karnataka",
    community: "Kannada",
    language: "Kannada",
    dietaryTag: "Veg",
    description: "A spicy, tangy rice and lentil dish packed with vegetables.",
    origin: "Mysore",
    ingredients: [
      "Rice",
      "Toor dal",
      "Tamarind",
      "Bisi bele bath powder",
      "Ghee",
    ],
  },
  {
    id: 19,
    name: "Neer Dosa",
    region: "Karnataka",
    community: "Kannada",
    language: "Kannada",
    dietaryTag: "Vegan",
    description: "Delicate, lacy crepes made from a watery rice batter.",
    origin: "Mangalore",
    ingredients: ["Rice", "Salt", "Water", "Coconut (optional)"],
  },
  {
    id: 20,
    name: "Appam with Stew",
    region: "Kerala",
    community: "Malayali",
    language: "Malayalam",
    dietaryTag: "Veg",
    description:
      "Lacy rice pancakes served with a mild, coconut milk-based vegetable stew.",
    origin: "Kerala",
    ingredients: [
      "Fermented rice batter",
      "Coconut milk",
      "Carrots",
      "Potatoes",
      "Cardamom",
    ],
  },
  {
    id: 21,
    name: "Kerala Beef Fry",
    region: "Kerala",
    community: "Malayali",
    language: "Malayalam",
    dietaryTag: "Non-Veg",
    description: "Spicy roasted beef with coconut slices and curry leaves.",
    origin: "Kerala",
    ingredients: [
      "Beef",
      "Coconut slices",
      "Black pepper",
      "Curry leaves",
      "Coconut oil",
    ],
  },
  {
    id: 22,
    name: "Hyderabadi Biryani",
    region: "Delhi",
    community: "Hyderabadi",
    language: "Urdu",
    dietaryTag: "Non-Veg",
    description:
      "A royal dish of marinated meat cooked with fragrant basmati rice.",
    origin: "Hyderabad",
    ingredients: [
      "Basmati rice",
      "Mutton/Chicken",
      "Saffron",
      "Yogurt",
      "Fried onions",
    ],
  },
  {
    id: 23,
    name: "Litti Chokha",
    region: "Bihar",
    community: "Bihari",
    language: "Hindi",
    dietaryTag: "Veg",
    description:
      "Roasted wheat balls stuffed with sattu, served with mashed vegetables.",
    origin: "Patna",
    ingredients: [
      "Whole wheat flour",
      "Sattu (roasted gram flour)",
      "Eggplant",
      "Tomatoes",
      "Mustard oil",
    ],
  },
  {
    id: 24,
    name: "Laal Maas",
    region: "Rajasthan",
    community: "Rajasthani",
    language: "Hindi",
    dietaryTag: "Non-Veg",
    description:
      "A fiery Rajasthani meat curry prepared in a sauce of yoghurt and hot spices.",
    origin: "Jaipur",
    ingredients: ["Mutton", "Mathania chilies", "Yogurt", "Garlic", "Ghee"],
  },
];

export default function RecipeEncyclopedia() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    region: "",
    community: "",
    language: "",
    diet: "",
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [viewMode, setViewMode] = useState("grid");
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  useEffect(() => {
    // Simulates an API call delay, then loads the local mock data
    const timer = setTimeout(() => {
      setRecipes(mockRecipes);
      setLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  const filterOptions = {
    regions: [
      "Kashmir",
      "Punjab",
      "Himachal",
      "Rajasthan",
      "Gujarat",
      "Maharashtra",
      "Goa",
      "Karnataka",
      "Kerala",
      "Tamil Nadu",
      "Bengal",
      "Assam",
      "Bihar",
      "Delhi",
    ],
    communities: [
      "Kashmiri",
      "Punjabi",
      "Sikh",
      "Marathi",
      "Gujarati",
      "Rajasthani",
      "Bengali",
      "Tamil",
      "Telugu",
      "Kannada",
      "Malayali",
      "Bihari",
      "Hyderabadi",
      "Goan",
    ],
    languages: [
      "Kashmiri",
      "Punjabi",
      "Hindi",
      "Marathi",
      "Gujarati",
      "Bengali",
      "Tamil",
      "Telugu",
      "Kannada",
      "Malayalam",
      "Odia",
      "Urdu",
      "Konkani",
    ],
    diets: ["Veg", "Non-Veg", "Eggetarian", "Vegan", "Jain"],
  };

  const filteredRecipes = recipes.filter(
    (r) =>
      (!filters.region || r.region === filters.region) &&
      (!filters.community || r.community === filters.community) &&
      (!filters.language || r.language === filters.language) &&
      (!filters.diet || r.dietaryTag === filters.diet),
  );

  const updateFilter = (key, value) => {
    setFilters({ ...filters, [key]: value });
    setCurrentPage(1); // Reset to page 1 when filtering
  };

  const clearFilters = () => {
    setFilters({ region: "", community: "", language: "", diet: "" });
    setCurrentPage(1);
  };

  const activeFilters = Object.values(filters).filter(Boolean).length;
  const itemsPerPage = 9;
  const totalPages = Math.ceil(filteredRecipes.length / itemsPerPage);
  const paginatedRecipes = filteredRecipes.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  return (
    <div className="recipe-page">
      <Link to="/" className="back-btn">
        ← Back to Home
      </Link>

      <div className="page-header">
        <h1 className="title">
          Regional Recipe <span className="highlight">Encyclopedia</span>
        </h1>
        <p className="subtitle">
          Discover authentic recipes from India's diverse culinary heritage
        </p>
      </div>

      {/* Filters Section */}
      <div className="filters-section">
        <div className="filters-grid">
          {Object.entries({
            region: { label: "🌍 Region", options: filterOptions.regions },
            community: {
              label: "👥 Community",
              options: filterOptions.communities,
            },
            language: {
              label: "🗣️ Language",
              options: filterOptions.languages,
            },
            diet: { label: "🥗 Diet", options: filterOptions.diets },
          }).map(([key, { label, options }]) => (
            <div className="filter-group" key={key}>
              <label>{label}</label>
              <select
                value={filters[key]}
                onChange={(e) => updateFilter(key, e.target.value)}
              >
                <option value="">All {label.split(" ")[1]}</option>
                {options.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>

        <div className="filter-stats">
          <div className="live-count">
            <span className="count-number">{filteredRecipes.length}</span>
            <span className="count-text">recipes found</span>
            {activeFilters > 0 && (
              <button onClick={clearFilters} className="clear-btn">
                ✕ Clear all
              </button>
            )}
          </div>
          <div className="view-toggle">
            {["grid", "list"].map((mode) => (
              <button
                key={mode}
                className={`toggle-btn ${viewMode === mode ? "active" : ""}`}
                onClick={() => setViewMode(mode)}
              >
                {mode === "grid" ? "📱 Grid" : "📋 List"}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Recipe Container */}
      <div className={`recipes-container ${viewMode}`}>
        {loading ? (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Loading recipes...</p>
          </div>
        ) : paginatedRecipes.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon">😢</span>
            <p>No recipes found matching your criteria</p>
            <button onClick={clearFilters}>Clear filters</button>
          </div>
        ) : (
          paginatedRecipes.map((recipe) => (
            <div
              key={recipe.id}
              className="recipe-card"
              onClick={() => setSelectedRecipe(recipe)}
            >
              <div className="card-badge">
                {["Veg", "Vegan", "Jain"].includes(recipe.dietaryTag)
                  ? "🌱"
                  : "🍖"}
              </div>
              <div className="card-image">
                <span className="food-emoji">
                  {["Veg", "Vegan", "Jain"].includes(recipe.dietaryTag)
                    ? "🥘"
                    : "🍛"}
                </span>
              </div>
              <div className="card-content">
                <h3>{recipe.name}</h3>
                <div className="card-meta">
                  <span>📍 {recipe.region}</span>
                  <span>👥 {recipe.community || "Traditional"}</span>
                </div>
                <div className="card-tags">
                  <span className="tag diet">{recipe.dietaryTag}</span>
                  <span className="tag lang">
                    {recipe.language || "Regional"}
                  </span>
                </div>
                <p className="card-description">
                  {recipe.description?.substring(0, 80)}...
                </p>
                <div className="card-footer">View Details →</div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="pagination">
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
          >
            ← Prev
          </button>

          {[...Array(Math.min(totalPages, 5))].map((_, i) => {
            let page =
              currentPage <= 3
                ? i + 1
                : currentPage >= totalPages - 2
                  ? totalPages - 4 + i
                  : currentPage - 2 + i;
            if (page > 0 && page <= totalPages) {
              return (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={currentPage === page ? "active" : ""}
                >
                  {page}
                </button>
              );
            }
            return null;
          })}

          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
          >
            Next →
          </button>
        </div>
      )}

      {/* Detail Modal */}
      {selectedRecipe && (
        <div className="modal-overlay" onClick={() => setSelectedRecipe(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close"
              onClick={() => setSelectedRecipe(null)}
            >
              ✕
            </button>
            <div className="modal-header">
              <h2>{selectedRecipe.name}</h2>
              <p className="modal-subtitle">
                {selectedRecipe.community || "Traditional"} Cuisine
              </p>
            </div>
            <div className="modal-body">
              <div className="detail-section">
                <h4>📍 Place of Origin</h4>
                <p>{selectedRecipe.origin || selectedRecipe.region}</p>
              </div>
              <div className="detail-section">
                <h4>📖 Description</h4>
                <p>{selectedRecipe.description}</p>
              </div>
              <div className="detail-section">
                <h4>🥕 Ingredients</h4>
                <ul className="ingredients-list">
                  {(
                    selectedRecipe.ingredients || [
                      "Traditional spices",
                      "Fresh ingredients",
                      "Regional specialties",
                    ]
                  ).map((ing, i) => (
                    <li key={i}>{ing}</li>
                  ))}
                </ul>
              </div>
              <div className="modal-tags">
                <span className="tag">📍 {selectedRecipe.region}</span>
                <span className="tag">
                  👥 {selectedRecipe.community || "Traditional"}
                </span>
                <span className="tag">
                  🗣️ {selectedRecipe.language || "Regional"}
                </span>
                <span className="tag">🥗 {selectedRecipe.dietaryTag}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
