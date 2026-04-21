import { useState } from 'react';
import './index.css';

const TRAVEL_GROUPS = [
  {
    id: 1,
    title: "Bali Adventure Seekers",
    destination: "Bali, Indonesia",
    continent: "Asia",
    dates: "Oct 12 – Oct 20",
    budget: 1200,
    budgetLabel: "$1,200",
    spots: 4,
    rating: 4.8,
    tags: ["Surfing", "Culture", "Nightlife"],
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    title: "Tokyo Tech & Temples",
    destination: "Tokyo, Japan",
    continent: "Asia",
    dates: "Nov 05 – Nov 15",
    budget: 2500,
    budgetLabel: "$2,500",
    spots: 3,
    rating: 4.9,
    tags: ["Food", "History", "City"],
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    title: "Patagonia Hiking Expedition",
    destination: "Patagonia, Chile",
    continent: "South America",
    dates: "Dec 01 – Dec 14",
    budget: 3000,
    budgetLabel: "$3,000",
    spots: 5,
    rating: 4.7,
    tags: ["Hiking", "Nature", "Photography"],
    image: "https://images.unsplash.com/photo-1579979313437-0cfd6874dae5?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 4,
    title: "European Backpacking",
    destination: "Europe (Multiple)",
    continent: "Europe",
    dates: "Sep 10 – Oct 10",
    budget: 4000,
    budgetLabel: "$4,000",
    spots: 6,
    rating: 4.6,
    tags: ["Backpacking", "History", "Social"],
    image: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 5,
    title: "Santorini Sunset Escape",
    destination: "Santorini, Greece",
    continent: "Europe",
    dates: "Jul 20 – Jul 28",
    budget: 2200,
    budgetLabel: "$2,200",
    spots: 4,
    rating: 4.9,
    tags: ["Beach", "Luxury", "Photography"],
    image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 6,
    title: "Machu Picchu Trek",
    destination: "Cusco, Peru",
    continent: "South America",
    dates: "Aug 05 – Aug 14",
    budget: 1800,
    budgetLabel: "$1,800",
    spots: 8,
    rating: 4.8,
    tags: ["Hiking", "History", "Nature"],
    image: "https://images.unsplash.com/photo-1587595431973-160d0d94add1?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 7,
    title: "Dubai Luxury Weekend",
    destination: "Dubai, UAE",
    continent: "Asia",
    dates: "Nov 22 – Nov 26",
    budget: 3500,
    budgetLabel: "$3,500",
    spots: 2,
    rating: 4.7,
    tags: ["Luxury", "City", "Nightlife"],
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 8,
    title: "Serengeti Safari",
    destination: "Serengeti, Tanzania",
    continent: "Africa",
    dates: "Jan 10 – Jan 18",
    budget: 5000,
    budgetLabel: "$5,000",
    spots: 6,
    rating: 5.0,
    tags: ["Wildlife", "Nature", "Photography"],
    image: "https://images.unsplash.com/photo-1547970810-dc1eac37d174?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 9,
    title: "New York City Hustle",
    destination: "New York, USA",
    continent: "North America",
    dates: "Dec 28 – Jan 03",
    budget: 2800,
    budgetLabel: "$2,800",
    spots: 5,
    rating: 4.5,
    tags: ["City", "Culture", "Food"],
    image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 10,
    title: "Maldives Dive & Relax",
    destination: "Maldives",
    continent: "Asia",
    dates: "Feb 14 – Feb 21",
    budget: 4500,
    budgetLabel: "$4,500",
    spots: 2,
    rating: 4.9,
    tags: ["Beach", "Diving", "Luxury"],
    image: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 11,
    title: "Prague Winter Wonderland",
    destination: "Prague, Czech Republic",
    continent: "Europe",
    dates: "Dec 20 – Dec 27",
    budget: 1500,
    budgetLabel: "$1,500",
    spots: 7,
    rating: 4.6,
    tags: ["History", "Culture", "Backpacking"],
    image: "https://images.unsplash.com/photo-1541849546-216549ae216d?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 12,
    title: "Kyoto Cherry Blossom",
    destination: "Kyoto, Japan",
    continent: "Asia",
    dates: "Mar 25 – Apr 05",
    budget: 2700,
    budgetLabel: "$2,700",
    spots: 4,
    rating: 5.0,
    tags: ["Culture", "Nature", "Photography"],
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 13,
    title: "Rio Carnival Experience",
    destination: "Rio de Janeiro, Brazil",
    continent: "South America",
    dates: "Feb 28 – Mar 06",
    budget: 2000,
    budgetLabel: "$2,000",
    spots: 10,
    rating: 4.7,
    tags: ["Nightlife", "Culture", "Beach"],
    image: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 14,
    title: "Marrakech Medina Magic",
    destination: "Marrakech, Morocco",
    continent: "Africa",
    dates: "Apr 08 – Apr 15",
    budget: 1100,
    budgetLabel: "$1,100",
    spots: 5,
    rating: 4.6,
    tags: ["Culture", "Food", "History"],
    image: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=600&q=80"
  }
];

const ALL_TAGS = [...new Set(TRAVEL_GROUPS.flatMap(g => g.tags))].sort();
const CONTINENTS = ["All", "Asia", "Europe", "Africa", "North America", "South America"];
const SORT_OPTIONS = [
  { value: "default", label: "✨ Featured" },
  { value: "budget-asc", label: "💰 Budget: Low → High" },
  { value: "budget-desc", label: "💰 Budget: High → Low" },
  { value: "rating", label: "⭐ Top Rated" },
  { value: "spots", label: "👥 Most Spots" },
];

function StarRating({ rating }) {
  return (
    <div className="star-rating">
      {[1,2,3,4,5].map(i => (
        <span key={i} className={i <= Math.round(rating) ? "star filled" : "star"}>★</span>
      ))}
      <span className="rating-val">{rating.toFixed(1)}</span>
    </div>
  );
}

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTags, setSelectedTags] = useState([]);
  const [continent, setContinent] = useState('All');
  const [sortBy, setSortBy] = useState('default');
  const [joined, setJoined] = useState({});

  const toggleTag = (tag) => {
    setSelectedTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const handleJoin = (group) => {
    setJoined(prev => ({ ...prev, [group.id]: true }));
  };

  let filtered = TRAVEL_GROUPS.filter(group => {
    const matchesSearch =
      group.destination.toLowerCase().includes(searchTerm.toLowerCase()) ||
      group.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTags =
      selectedTags.length === 0 || selectedTags.every(t => group.tags.includes(t));
    const matchesContinent =
      continent === 'All' || group.continent === continent;
    return matchesSearch && matchesTags && matchesContinent;
  });

  if (sortBy === 'budget-asc') filtered = [...filtered].sort((a, b) => a.budget - b.budget);
  else if (sortBy === 'budget-desc') filtered = [...filtered].sort((a, b) => b.budget - a.budget);
  else if (sortBy === 'rating') filtered = [...filtered].sort((a, b) => b.rating - a.rating);
  else if (sortBy === 'spots') filtered = [...filtered].sort((a, b) => b.spots - a.spots);

  const totalTravelers = TRAVEL_GROUPS.reduce((s, g) => s + g.spots, 0);

  return (
    <div className="app-container">

      {/* ── HERO ── */}
      <header className="hero">
        <div className="hero-badge">✈️ &nbsp;Solo Travel Made Social</div>
        <h1 className="hero-title">
          Find Your <span className="gradient-text">Travel Tribe</span>
        </h1>
        <p className="hero-sub">
          Join curated travel groups across 14 stunning destinations worldwide.
          <br />Adventure awaits — all you need is your passport.
        </p>
        <div className="hero-stats">
          <div className="stat-pill">🌍 <strong>{TRAVEL_GROUPS.length}</strong> Destinations</div>
          <div className="stat-pill">👥 <strong>{totalTravelers}+</strong> Open Spots</div>
          <div className="stat-pill">⭐ <strong>4.8</strong> Avg Rating</div>
        </div>
      </header>

      {/* ── FILTERS ── */}
      <section className="controls-section">
        {/* Search */}
        <div className="search-wrap">
          <span className="search-icon">🔍</span>
          <input
            id="search-input"
            type="text"
            placeholder="Search destination or trip name…"
            className="search-input"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <button className="clear-btn" onClick={() => setSearchTerm('')}>✕</button>
          )}
        </div>

        {/* Two-column row: Continent + Tags */}
        <div className="controls-row">
          <div className="controls-col">
            <span className="controls-col-label">🌐 Region</span>
            <div className="continent-tabs">
              {CONTINENTS.map(c => (
                <button
                  key={c}
                  className={`cont-tab ${continent === c ? 'active' : ''}`}
                  onClick={() => setContinent(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="controls-col">
            <span className="controls-col-label">🏷️ Activities {selectedTags.length > 0 && <span style={{color:'var(--accent2)'}}>({selectedTags.length} selected)</span>}</span>
            <div className="tag-filter-row">
              {ALL_TAGS.map(tag => (
                <button
                  key={tag}
                  className={`tag-chip ${selectedTags.includes(tag) ? 'active' : ''}`}
                  onClick={() => toggleTag(tag)}
                >
                  {tag}
                </button>
              ))}
              {selectedTags.length > 0 && (
                <button className="clear-link" onClick={() => setSelectedTags([])}>Clear</button>
              )}
            </div>
          </div>
        </div>

        {/* Sort + result count */}
        <div className="sort-row">
          <span className="result-count">
            <span className="count-num">{filtered.length}</span> trips found
          </span>
          <select
            id="sort-select"
            className="sort-select"
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
          >
            {SORT_OPTIONS.map(o => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>
      </section>

      {/* ── GRID ── */}
      <main className="groups-grid">
        {filtered.length > 0 ? (
          filtered.map(group => (
            <div key={group.id} className="group-card">
              <div className="card-img-wrap">
                <img src={group.image} alt={group.title} className="card-image" loading="lazy" />
                <div className="card-overlay" />
                <span className="card-continent">{group.continent}</span>
                <span className="card-spots">{group.spots} spots left</span>
              </div>
              <div className="card-content">
                <StarRating rating={group.rating} />
                <h3 className="card-title">{group.title}</h3>
                <div className="card-destination">📍 {group.destination}</div>
                <div className="card-details">
                  <span className="detail-pill">📅 {group.dates}</span>
                  <span className="detail-pill budget-pill">💰 {group.budgetLabel}</span>
                </div>
                <div className="card-tags">
                  {group.tags.map(tag => (
                    <span
                      key={tag}
                      className={`tag ${selectedTags.includes(tag) ? 'tag-active' : ''}`}
                      onClick={() => toggleTag(tag)}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <button
                  id={`join-btn-${group.id}`}
                  className={`join-btn ${joined[group.id] ? 'joined' : ''}`}
                  onClick={() => handleJoin(group)}
                  disabled={joined[group.id]}
                >
                  {joined[group.id] ? '✅ Request Sent!' : 'Join Group →'}
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="empty-state">
            <div className="empty-icon">🌐</div>
            <h2>No trips found</h2>
            <p>Try adjusting your filters or search term.</p>
            <button className="reset-btn" onClick={() => { setSearchTerm(''); setSelectedTags([]); setContinent('All'); }}>
              Reset Filters
            </button>
          </div>
        )}
      </main>

      <footer className="footer">
        <p>🌍 TravelTribe &nbsp;·&nbsp; Connect. Explore. Remember.</p>
      </footer>
    </div>
  );
}

export default App;
