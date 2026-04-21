import { useState } from 'react';
import './index.css';

const MOCK_GROUPS = [
  {
    id: 1,
    title: "Bali Adventure Seekers",
    destination: "Bali, Indonesia",
    dates: "Oct 12 - Oct 20",
    budget: "$1200",
    tags: ["Surfing", "Culture", "Nightlife"],
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    title: "Tokyo Tech & Temples",
    destination: "Tokyo, Japan",
    dates: "Nov 05 - Nov 15",
    budget: "$2500",
    tags: ["Food", "History", "City"],
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    title: "Patagonia Hiking Expedition",
    destination: "Patagonia, Chile",
    dates: "Dec 01 - Dec 14",
    budget: "$3000",
    tags: ["Hiking", "Nature", "Photography"],
    image: "https://images.unsplash.com/photo-1579979313437-0cfd6874dae5?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 4,
    title: "European Backpacking",
    destination: "Europe (Multiple)",
    dates: "Sep 10 - Oct 10",
    budget: "$4000",
    tags: ["Backpacking", "History", "Social"],
    image: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=600&q=80"
  }
];

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [budgetFilter, setBudgetFilter] = useState('');

  const filteredGroups = MOCK_GROUPS.filter(group => {
    const matchesSearch = group.destination.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          group.title.toLowerCase().includes(searchTerm.toLowerCase());
    // Simple budget string match for demonstration purposes
    const matchesBudget = budgetFilter ? group.budget.includes(budgetFilter) : true;
    
    return matchesSearch && matchesBudget;
  });

  return (
    <div className="app-container">
      <header className="header">
        <h1>Travel Group Finder</h1>
        <p>Connect with solo travelers and explore the world together.</p>
      </header>

      <div className="filter-section">
        <input 
          type="text" 
          placeholder="Search destination or group name..." 
          className="filter-input"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <input 
          type="text" 
          placeholder="Budget (e.g. 1200)" 
          className="filter-input"
          value={budgetFilter}
          onChange={(e) => setBudgetFilter(e.target.value)}
        />
      </div>

      <main className="groups-grid">
        {filteredGroups.length > 0 ? (
          filteredGroups.map(group => (
            <div key={group.id} className="group-card">
              <img src={group.image} alt={group.title} className="card-image" />
              <div className="card-content">
                <h3 className="card-title">{group.title}</h3>
                <div className="card-destination">
                  📍 {group.destination}
                </div>
                <div className="card-details">
                  <span>📅 {group.dates}</span>
                  <span>💰 {group.budget}</span>
                </div>
                <div className="card-tags">
                  {group.tags.map(tag => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>
                <button className="join-btn" onClick={() => alert(`Request sent to join ${group.title}!`)}>
                  Join Group
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="empty-state">
            <h2>No travel groups found.</h2>
            <p>Try adjusting your search filters or be the first to create one!</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
