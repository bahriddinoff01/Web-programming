export const profile = {
  name: "Abdulazizbek",
  role: "Computer Engineering student & web developer",
  university: "Gachon University",
  studentId: "202537225",
  location: "Seongnam, South Korea",
  bio: "I build accessible, responsive websites with HTML, CSS, JavaScript and React. I like clean code, clear UI, and projects that work for everyone.",
  photo: "../../main container/self img.jpg",
  github: "https://github.com/bahriddinoff01",
  email: "202537225@gachon.ac.kr",
  stats: [
    { label: "Projects", value: "14+" },
    { label: "Exercises", value: "118+" },
    { label: "Weeks", value: "13" },
  ],
};

export const projects = [
  { id: "weather-dashboard", title: "Weather dashboard", tech: ["React", "API"], description: "Current weather from Open-Meteo for any city or coordinates, with loading/error states and geolocation.", highlights: ["useEffect + AbortController", "City geocoding + forecast API", "Use my location button"] },
  { id: "shopping-cart", title: "Shopping cart", tech: ["React"], description: "A React shopping cart with products, quantity controls and a total computed from state.", highlights: ["Lifted state in ShoppingCart", "Immutable updates with map/filter", "Cart remembered with localStorage"] },
  { id: "profile-editor", title: "Student profile editor", tech: ["React", "Forms"], description: "A full controlled form with validation, photo preview, skill tags and a profile preview card.", highlights: ["One handler for many fields", "Live bio counter", "File preview with cleanup"] },
  { id: "shelf-finder", title: "Shelf Finder", tech: ["JavaScript", "API"], description: "A book search app on the Open Library API with live search, filters and a reading list.", highlights: ["Debounced search", "Sort/filter", "Saved reading list"] },
  { id: "travelai", title: "TravelAI", tech: ["JavaScript", "Team"], description: "A team AI travel planner that creates a trip plan for a chosen destination.", highlights: ["Team project", "API-driven UI", "Deployed live site"] },
  { id: "accessibility-audit", title: "Accessibility audit", tech: ["Accessibility"], description: "A Lighthouse audit of TravelAI with fixes for labels, contrast and heading structure.", highlights: ["Lighthouse audit", "WCAG fixes", "Score improved to 100"] },
];
