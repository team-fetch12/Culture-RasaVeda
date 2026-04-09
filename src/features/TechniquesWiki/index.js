import React, { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import api from "../../api";
import "./styles.css";

// Techniques data
const techniquesData = [
  {
    id: 1,
    name: "Dum",
    nameLocal: "दम",
    meaning: "To breathe or slow cook",
    description:
      "Dum cooking is a slow-cooking method where food is cooked in a sealed pot over low heat, allowing the ingredients to cook in their own steam and juices. The pot is traditionally sealed with dough to trap the aromas and moisture.",
    method:
      "Food is partially cooked, then placed in a heavy-bottomed pot (handi). The pot is sealed with dough and placed over very low heat (charcoal or slow flame) for hours. The sealed pot traps steam, creating a pressure-cooking effect that infuses flavors deeply.",
    cookware: [
      "Handi (clay pot)",
      "Heavy-bottomed pot",
      "Dough for sealing",
      "Charcoal or slow flame",
    ],
    regions: ["Hyderabad", "Lucknow", "Delhi", "Punjab", "Kashmir"],
    commonIn: ["Biryani", "Korma", "Dum Aloo", "Rogan Josh", "Nihari"],
    difficulty: "Advanced",
    difficultyLevel: 4,
    steps: [
      {
        step: 1,
        name: "Preparation",
        description: "Marinate meat or vegetables with spices",
      },
      {
        step: 2,
        name: "Partial Cooking",
        description: "Cook the base gravy until oil separates",
      },
      {
        step: 3,
        name: "Layering",
        description: "Layer rice over meat or vegetables",
      },
      {
        step: 4,
        name: "Sealing",
        description: "Seal the pot with dough to trap steam",
      },
      {
        step: 5,
        name: "Slow Cooking",
        description: "Cook on very low heat for 2-4 hours",
      },
      {
        step: 6,
        name: "Serving",
        description: "Break the seal and serve directly",
      },
    ],
    tips: [
      "Use heavy-bottomed pot for even heat",
      "Don't open the seal until ready to serve",
      "Place a tawa under the pot to distribute heat",
    ],
    timeRequired: "2-4 hours",
    image: "🔥",
  },
  {
    id: 2,
    name: "Tadka",
    nameLocal: "तड़का",
    meaning: "Tempering",
    description:
      "Tadka is the process of blooming whole spices in hot oil or ghee to release their essential oils and flavors. This technique is added at the beginning or end of cooking for maximum aroma.",
    method:
      "Heat oil or ghee until hot but not smoking. Add whole spices like mustard seeds, cumin, curry leaves, dried red chilies, and asafoetida. Fry until spices crackle and become aromatic. Pour over dal, curry, or vegetables.",
    cookware: [
      "Small frying pan (tadka pan)",
      "Spatula",
      "Steel bowl for pouring",
    ],
    regions: [
      "Pan-India",
      "South India",
      "North India",
      "Gujarat",
      "Maharashtra",
    ],
    commonIn: [
      "Dal Tadka",
      "Sambar",
      "Rasam",
      "Curd Rice",
      "Vegetable Stir-fry",
    ],
    difficulty: "Beginner",
    difficultyLevel: 1,
    steps: [
      {
        step: 1,
        name: "Heat Oil",
        description: "Heat ghee or oil in a small pan",
      },
      {
        step: 2,
        name: "Add Mustard Seeds",
        description: "Let them crackle first",
      },
      {
        step: 3,
        name: "Add Cumin & Other Spices",
        description: "Fry until aromatic",
      },
      {
        step: 4,
        name: "Add Curry Leaves",
        description: "Fry for a few seconds",
      },
      {
        step: 5,
        name: "Pour Over Dish",
        description: "Immediately pour over prepared dish",
      },
    ],
    tips: [
      "Don't burn the spices",
      "Add hing (asafoetida) at the end",
      "Use ghee for richer flavor",
    ],
    timeRequired: "2-5 minutes",
    image: "🔥",
  },
  {
    id: 3,
    name: "Bhunao",
    nameLocal: "भुनाओ",
    meaning: "Sautéing or Roasting",
    description:
      "Bhunao is the technique of sautéing spices and masala in oil or ghee until the oil separates from the masala. This process deepens flavors and creates the base for many Indian curries.",
    method:
      "Heat oil, add onions and sauté until golden. Add ginger-garlic paste and cook until raw smell disappears. Add spice powders and cook, adding small amounts of water to prevent burning, until oil separates from the masala.",
    cookware: ["Kadai (wok)", "Heavy-bottomed pan", "Wooden spoon"],
    regions: ["North India", "Mughlai cuisine", "Punjab", "Hyderabad"],
    commonIn: [
      "Butter Chicken",
      "Paneer Makhani",
      "Korma",
      "Curries",
      "Gravy dishes",
    ],
    difficulty: "Intermediate",
    difficultyLevel: 3,
    steps: [
      { step: 1, name: "Heat Oil", description: "Heat ghee or oil in a kadai" },
      { step: 2, name: "Sauté Onions", description: "Cook until golden brown" },
      {
        step: 3,
        name: "Add Ginger-Garlic",
        description: "Cook until raw smell disappears",
      },
      { step: 4, name: "Add Spice Powders", description: "Cook on low heat" },
      {
        step: 5,
        name: "Bhunao",
        description: "Cook until oil separates from masala",
      },
    ],
    tips: [
      "Keep scraping the bottom to prevent burning",
      "Add water splash to control temperature",
      "Be patient - this takes time",
    ],
    timeRequired: "15-30 minutes",
    image: "🍳",
  },
  {
    id: 4,
    name: "Talna",
    nameLocal: "तलना",
    meaning: "Deep Frying",
    description:
      "Talna is the art of deep frying foods to achieve crispy, golden-brown results. Used for snacks, appetizers, and some main courses.",
    method:
      "Heat oil to correct temperature (350-375°F). Test with a small piece of batter - it should sizzle and float. Fry in small batches, don't overcrowd. Drain on paper towels.",
    cookware: [
      "Kadai (deep wok)",
      "Slotted spoon",
      "Thermometer",
      "Paper towels",
    ],
    regions: ["Pan-India", "Street food culture"],
    commonIn: [
      "Pakoras",
      "Samosas",
      "Kachoris",
      "Poori",
      "Bhatura",
      "Mirchi Bajji",
    ],
    difficulty: "Intermediate",
    difficultyLevel: 3,
    steps: [
      { step: 1, name: "Heat Oil", description: "Heat to 350-375°F" },
      {
        step: 2,
        name: "Test Temperature",
        description: "Drop a small piece of batter",
      },
      { step: 3, name: "Add Food", description: "Gently slide into oil" },
      { step: 4, name: "Fry", description: "Cook until golden brown" },
      {
        step: 5,
        name: "Drain",
        description: "Remove with slotted spoon, drain on paper",
      },
    ],
    tips: [
      "Don't overcrowd the oil",
      "Maintain consistent temperature",
      "Double fry for extra crispiness",
    ],
    timeRequired: "5-15 minutes",
    image: "🍟",
  },
  {
    id: 5,
    name: "Dhungar",
    nameLocal: "धूंगर",
    meaning: "Smoking",
    description:
      "Dhungar is a smoking technique that infuses dishes with a smoky, charcoal flavor. A piece of charcoal is burned and placed in a small bowl inside the dish, then covered to trap smoke.",
    method:
      "Light a piece of charcoal until red hot. Place in a small metal bowl in the center of the dish. Drizzle ghee over the charcoal - it will smoke immediately. Cover immediately for 3-5 minutes.",
    cookware: ["Charcoal", "Metal bowl", "Cover/lid", "Tongs"],
    regions: ["Punjab", "Mughlai cuisine", "North India"],
    commonIn: ["Dal Makhani", "Butter Chicken", "Paneer dishes", "Raita"],
    difficulty: "Advanced",
    difficultyLevel: 4,
    steps: [
      {
        step: 1,
        name: "Prepare Dish",
        description: "Cook the main dish completely",
      },
      {
        step: 2,
        name: "Light Charcoal",
        description: "Burn charcoal until red hot",
      },
      {
        step: 3,
        name: "Place in Dish",
        description: "Put hot charcoal in small metal bowl",
      },
      {
        step: 4,
        name: "Drizzle Ghee",
        description: "Pour ghee over charcoal to create smoke",
      },
      {
        step: 5,
        name: "Cover & Smoke",
        description: "Cover immediately for 3-5 minutes",
      },
      {
        step: 6,
        name: "Remove",
        description: "Remove charcoal bowl before serving",
      },
    ],
    tips: [
      "Work quickly to trap maximum smoke",
      "Don't over-smoke (3-5 min is enough)",
      "Use desi ghee for best results",
    ],
    timeRequired: "5-10 minutes",
    image: "💨",
  },
  {
    id: 6,
    name: "Baghar",
    nameLocal: "बघार",
    meaning: "Final Tempering",
    description:
      "Similar to tadka but specifically done at the end of cooking to add a final layer of flavor and aroma to dals and soups.",
    method:
      "Similar to tadka but added after the dish is fully cooked. The tempering is poured over the finished dish and not mixed in, allowing diners to experience the fresh, aromatic flavors.",
    cookware: ["Small pan", "Spatula"],
    regions: ["South India", "Gujarat", "Rajasthan"],
    commonIn: ["Dal", "Sambar", "Rasam", "Curd-based dishes", "Kadhi"],
    difficulty: "Beginner",
    difficultyLevel: 1,
    steps: [
      { step: 1, name: "Heat Ghee", description: "Heat ghee in small pan" },
      {
        step: 2,
        name: "Add Spices",
        description: "Add mustard seeds, cumin, curry leaves",
      },
      { step: 3, name: "Crackle", description: "Let spices crackle" },
      { step: 4, name: "Pour Over", description: "Pour over finished dish" },
    ],
    tips: [
      "Add fresh curry leaves for best aroma",
      "Don't overcook the spices",
      "Pour immediately while hot",
    ],
    timeRequired: "2-3 minutes",
    image: "✨",
  },
  {
    id: 7,
    name: "Sekna",
    nameLocal: "सेकना",
    meaning: "Roasting/Tandoor",
    description:
      "Traditional clay oven (tandoor) roasting that gives food a distinct smoky, charred flavor. Used for breads, meats, and vegetables.",
    method:
      "Heat tandoor to high temperature (400-500°C). Marinated food is placed on skewers or stuck to tandoor walls. Cook for specified time until charred and cooked through.",
    cookware: ["Tandoor (clay oven)", "Skewers", "Tongs"],
    regions: ["Punjab", "Delhi", "North India", "Mughlai cuisine"],
    commonIn: [
      "Tandoori Chicken",
      "Naan",
      "Seekh Kebab",
      "Tandoori Roti",
      "Peshawari Kebab",
    ],
    difficulty: "Advanced",
    difficultyLevel: 5,
    steps: [
      { step: 1, name: "Prepare Tandoor", description: "Heat to 400-500°C" },
      {
        step: 2,
        name: "Marinate",
        description: "Marinate food for several hours",
      },
      { step: 3, name: "Skewer", description: "Place food on skewers" },
      { step: 4, name: "Roast", description: "Cook in tandoor until charred" },
      { step: 5, name: "Serve", description: "Remove and serve immediately" },
    ],
    tips: [
      "Marinate overnight for best flavor",
      "Use yogurt in marinade for tenderness",
      "Serve with mint chutney",
    ],
    timeRequired: "10-30 minutes",
    image: "🔥",
  },
  {
    id: 8,
    name: "Patiala Shahi",
    nameLocal: "पटियाला शाही",
    meaning: "Royal Patiala Style",
    description:
      "Rich, creamy cooking style from Patiala using generous amounts of butter, cream, and nuts. Known for luxurious, decadent dishes.",
    method:
      "Cook with large amounts of butter and cream. Use slow cooking with aromatic spices. Finish with cream and dry fruits.",
    cookware: ["Heavy-bottomed pot", "Kadai"],
    regions: ["Patiala", "Punjab"],
    commonIn: ["Shahi Paneer", "Butter Chicken", "Dal Makhani", "Malai Kofta"],
    difficulty: "Intermediate",
    difficultyLevel: 3,
    steps: [
      { step: 1, name: "Sauté", description: "Sauté onions in butter" },
      {
        step: 2,
        name: "Add Masala",
        description: "Cook masala until oil separates",
      },
      { step: 3, name: "Add Cream", description: "Finish with fresh cream" },
      { step: 4, name: "Garnish", description: "Top with nuts and more cream" },
    ],
    tips: [
      "Use real butter, not oil",
      "Don't skimp on cream",
      "Slow cook for best results",
    ],
    timeRequired: "30-45 minutes",
    image: "👑",
  },
];

export default function TechniquesWiki() {
  const [techniques, setTechniques] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDifficulty, setSelectedDifficulty] = useState("All");
  const [currentStep, setCurrentStep] = useState(0);
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    // Load techniques (could be from API)
    setTimeout(() => {
      setTechniques(techniquesData);
      setLoading(false);
    }, 500);
  }, []);

  // Filter techniques based on search and difficulty
  const filteredTechniques = techniques.filter((tech) => {
    const matchesSearch =
      tech.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tech.nameLocal.includes(searchTerm) ||
      tech.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDifficulty =
      selectedDifficulty === "All" || tech.difficulty === selectedDifficulty;
    return matchesSearch && matchesDifficulty;
  });

  // If detail view (has id param)
  if (id) {
    const technique = techniques.find((t) => t.id === parseInt(id));
    if (!technique) {
      return <div className="not-found">Technique not found</div>;
    }

    return (
      <div className="technique-detail-page">
        <Link to="/techniques" className="back-btn">
          ← Back to Techniques
        </Link>

        <div className="detail-header">
          <div className="detail-icon">{technique.image}</div>
          <div className="detail-title">
            <h1>
              {technique.name}{" "}
              <span className="local-name">{technique.nameLocal}</span>
            </h1>
            <p className="meaning">"{technique.meaning}"</p>
          </div>
        </div>

        <div className="detail-meta">
          <div className="meta-item">
            <span className="meta-label">Difficulty:</span>
            <div className="difficulty-rating">
              {[...Array(5)].map((_, i) => (
                <span
                  key={i}
                  className={`difficulty-dot ${i < technique.difficultyLevel ? "filled" : ""}`}
                ></span>
              ))}
              <span className="difficulty-text">{technique.difficulty}</span>
            </div>
          </div>
          <div className="meta-item">
            <span className="meta-label">Time:</span>
            <span>{technique.timeRequired}</span>
          </div>
        </div>

        <div className="detail-section">
          <h2>📖 What is {technique.name}?</h2>
          <p>{technique.description}</p>
        </div>

        <div className="detail-section">
          <h2>🔧 How It's Done</h2>
          <p>{technique.method}</p>
        </div>

        <div className="detail-section">
          <h2>📋 Step-by-Step Guide</h2>
          <div className="step-indicator">
            {technique.steps.map((step, idx) => (
              <div
                key={idx}
                className={`step ${currentStep === idx ? "active" : currentStep > idx ? "completed" : ""}`}
                onClick={() => setCurrentStep(idx)}
              >
                <div className="step-number">{step.step}</div>
                <div className="step-content">
                  <h4>{step.name}</h4>
                  <p>{step.description}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="step-nav">
            <button
              onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
              disabled={currentStep === 0}
            >
              ← Previous Step
            </button>
            <span>
              Step {currentStep + 1} of {technique.steps.length}
            </span>
            <button
              onClick={() =>
                setCurrentStep(
                  Math.min(technique.steps.length - 1, currentStep + 1),
                )
              }
              disabled={currentStep === technique.steps.length - 1}
            >
              Next Step →
            </button>
          </div>
        </div>

        <div className="detail-section">
          <h2>🍳 Traditional Cookware</h2>
          <div className="cookware-list">
            {technique.cookware.map((item, idx) => (
              <span key={idx} className="cookware-item">
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="detail-section">
          <h2>📍 Regional Usage</h2>
          <div className="regions-list">
            {technique.regions.map((region, idx) => (
              <span key={idx} className="region-item">
                📍 {region}
              </span>
            ))}
          </div>
        </div>

        <div className="detail-section">
          <h2>🍽️ Common Recipes</h2>
          <div className="recipes-list">
            {technique.commonIn.map((recipe, idx) => (
              <Link key={idx} to="/recipes" className="recipe-link-item">
                🍲 {recipe}
              </Link>
            ))}
          </div>
        </div>

        <div className="detail-section tips-section">
          <h2>💡 Pro Tips</h2>
          <ul>
            {technique.tips.map((tip, idx) => (
              <li key={idx}>{tip}</li>
            ))}
          </ul>
        </div>
      </div>
    );
  }

  // Listing page
  return (
    <div className="techniques-page">
      <Link to="/" className="back-btn">
        ← Back to Home
      </Link>

      <div className="techniques-header">
        <span className="header-icon">👨‍🍳</span>
        <h1 className="title">
          Traditional Cooking <span className="highlight">Techniques Wiki</span>
        </h1>
        <p className="subtitle">
          Master the art of Indian cooking - from Dum to Tadka, Bhunao to
          Dhungar
        </p>
      </div>

      {/* Search and Filter Bar */}
      <div className="search-filter-bar">
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search techniques by name or description..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="difficulty-filter">
          <span>Difficulty:</span>
          {["All", "Beginner", "Intermediate", "Advanced"].map((level) => (
            <button
              key={level}
              className={`difficulty-btn ${selectedDifficulty === level ? "active" : ""}`}
              onClick={() => setSelectedDifficulty(level)}
            >
              {level}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <div className="results-info">
        <span>🔍 Found {filteredTechniques.length} techniques</span>
      </div>

      {/* Techniques Grid */}
      {loading ? (
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading techniques...</p>
        </div>
      ) : (
        <div className="techniques-grid">
          {filteredTechniques.map((technique) => (
            <div
              key={technique.id}
              className="technique-card"
              onClick={() => navigate(`/techniques/${technique.id}`)}
            >
              <div className="card-icon">{technique.image}</div>
              <div className="card-content">
                <h3>
                  {technique.name}{" "}
                  <span className="local-name">{technique.nameLocal}</span>
                </h3>
                <div
                  className="difficulty-badge"
                  data-level={technique.difficulty}
                >
                  {technique.difficulty}
                </div>
                <p className="card-desc">
                  {technique.description.substring(0, 100)}...
                </p>
                <div className="card-meta">
                  <span>⏱️ {technique.timeRequired}</span>
                  <span>📍 {technique.regions[0]}</span>
                </div>
                <div className="view-link">View Technique →</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
