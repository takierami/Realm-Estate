/**
 * Mock Data Generator for Luxury Real Estate Platform
 * Production-grade seed data with realistic distributions
 */

export type PropertyType = 'Single Family' | 'Condo' | 'Townhouse' | 'Multi-Family' | 'Land' | 'Estate';
export type PropertyStatus = 'For Sale' | 'Sold' | 'Pending' | 'Coming Soon';

export interface Property {
  id: string;
  title: string;
  price: number;
  address: string;
  neighborhood: string;
  city: string;
  state: string;
  zipCode: string;
  type: PropertyType;
  status: PropertyStatus;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  lotSize: number;
  yearBuilt: number;
  description: string;
  features: string[];
  images: string[];
  agentId: string;
  listed: string;
  views: number;
  lat: number;
  lng: number;
}

export interface Agent {
  id: string;
  name: string;
  title: string;
  specialty: string[];
  experience: number;
  rating: number;
  reviews: number;
  sold: number;
  volume: number;
  image: string;
  phone: string;
  email: string;
  bio: string;
}

const neighborhoods = [
  { name: 'Pacific Heights', city: 'San Francisco', priceMultiplier: 2.5, lat: 37.7914, lng: -122.4363 },
  { name: 'Beverly Hills', city: 'Los Angeles', priceMultiplier: 3.2, lat: 34.0736, lng: -118.4004 },
  { name: 'Upper East Side', city: 'New York', priceMultiplier: 2.8, lat: 40.7736, lng: -73.9566 },
  { name: 'Coral Gables', city: 'Miami', priceMultiplier: 1.8, lat: 25.7217, lng: -80.2685 },
  { name: 'Buckhead', city: 'Atlanta', priceMultiplier: 1.5, lat: 33.8485, lng: -84.3782 },
];

// Luxury street names by neighborhood
const luxuryStreetsByNeighborhood: Record<string, string[]> = {
  'Pacific Heights': ['Broadway', 'Pacific Avenue', 'Vallejo Street', 'Washington Street', 'Jackson Street', 'Divisadero Street'],
  'Beverly Hills': ['Rodeo Drive', 'Canon Drive', 'Beverly Drive', 'Roxbury Drive', 'Loma Vista Drive', 'Benedict Canyon Drive'],
  'Upper East Side': ['Park Avenue', 'Fifth Avenue', 'Madison Avenue', 'Lexington Avenue', 'East End Avenue', 'Sutton Place'],
  'Coral Gables': ['Coral Way', 'Alhambra Circle', 'Granada Boulevard', 'Anastasia Avenue', 'Venetian Boulevard', 'Majorca Avenue'],
  'Buckhead': ['West Paces Ferry Road', 'Tuxedo Road', 'Blackland Road', 'Habersham Road', 'Peachtree Road', 'Valley Road']
};

const propertyFeatures = [
  'Smart Home Technology', 'Wine Cellar', 'Home Theater', 'Chef\'s Kitchen',
  'Walk-in Closets', 'Hardwood Floors', 'Marble Countertops', 'High Ceilings',
  'Pool', 'Spa', 'Gym', 'Sauna', 'Rooftop Deck', 'Private Garden',
  'Fireplace', 'Bay Windows', 'Gourmet Kitchen', 'Butler\'s Pantry',
  'Library', 'Office', 'Guest Suite', 'Mountain Views', 'Ocean Views',
  'City Views', 'Gated Community', 'Concierge Service', '24/7 Security',
];

const firstNames = ['James', 'Sarah', 'Michael', 'Emily', 'David', 'Jessica', 'Robert', 'Amanda'];
const lastNames = ['Harrison', 'Mitchell', 'Anderson', 'Thompson', 'Reynolds', 'Wellington', 'Sterling', 'Blackwell'];

function generateAgents(): Agent[] {
  // Professional business photos for luxury real estate agents
  const professionalPhotos = [
    'https://images.unsplash.com/photo-1689600944138-da3b150d9cb8?w=400&h=400&fit=crop&crop=faces',
    'https://images.unsplash.com/photo-1629507208649-70919ca33793?w=400&h=400&fit=crop&crop=faces',
    'https://images.unsplash.com/photo-1610387694365-19fafcc86d86?w=400&h=400&fit=crop&crop=faces',
    'https://images.unsplash.com/photo-1737574821698-862e77f044c1?w=400&h=400&fit=crop&crop=faces',
    'https://images.unsplash.com/photo-1770199105692-9e52ff137cad?w=400&h=400&fit=crop&crop=faces',
    'https://images.unsplash.com/photo-1543132220-7bc04a0e790a?w=400&h=400&fit=crop&crop=faces',
    'https://images.unsplash.com/photo-1717068341198-95cce0b54b26?w=400&h=400&fit=crop&crop=faces',
    'https://images.unsplash.com/photo-1758520144420-3e5b22e9b9a4?w=400&h=400&fit=crop&crop=faces',
  ];
  
  return Array.from({ length: 8 }, (_, i) => {
    const firstName = firstNames[i % firstNames.length];
    const lastName = lastNames[i % lastNames.length];
    
    // Realistic phone numbers with proper area codes for luxury markets
    const areaCodes = ['415', '310', '212', '305', '404', '617', '650', '424'];
    const areaCode = areaCodes[i % areaCodes.length];
    const exchange = 200 + Math.floor(Math.random() * 799);
    const lineNumber = 1000 + Math.floor(Math.random() * 8999);
    
    return {
      id: `agent-${i + 1}`,
      name: `${firstName} ${lastName}`,
      title: ['Senior Luxury Advisor', 'Executive Broker', 'Principal Agent', 'Senior Partner'][i % 4],
      specialty: [
        ['Luxury Estates', 'Waterfront Properties'],
        ['Urban Condos', 'Investment Properties'],
        ['Historic Homes', 'Penthouses'],
        ['New Construction', 'International Properties']
      ][i % 4],
      experience: 5 + (i * 2) + Math.floor(Math.random() * 3),
      rating: 4.7 + (Math.random() * 0.3),
      reviews: 45 + (i * 12) + Math.floor(Math.random() * 20),
      sold: 120 + (i * 30),
      volume: 45000000 + (i * 15000000),
      image: professionalPhotos[i],
      phone: `(${areaCode}) ${exchange}-${lineNumber}`,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@luxestate.com`,
      bio: `${firstName} specializes in luxury real estate with over ${8 + (i * 2)} years of experience in high-end property transactions. Known for exceptional client service and market expertise.`,
    };
  });
}

function getRandomElements<T>(arr: T[], count: number): T[] {
  const shuffled = [...arr].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

function generateProperties(): Property[] {
  const properties: Property[] = [];
  const agents = generateAgents();
  
  // Generate 150 properties with logarithmic price distribution
  for (let i = 0; i < 150; i++) {
    const neighborhood = neighborhoods[i % neighborhoods.length];
    const basePrice = 500000;
    const maxPrice = 50000000;
    
    // Logarithmic distribution for realistic high-end market
    const logMin = Math.log(basePrice);
    const logMax = Math.log(maxPrice);
    const scale = Math.random();
    const price = Math.exp(logMin + scale * (logMax - logMin));
    const roundedPrice = Math.round(price / 50000) * 50000;
    
    const typeOptions: PropertyType[] = ['Single Family', 'Condo', 'Townhouse', 'Multi-Family', 'Estate'];
    const type = roundedPrice > 5000000 ? 
      (Math.random() > 0.5 ? 'Estate' : 'Single Family') : 
      typeOptions[Math.floor(Math.random() * typeOptions.length)];
    
    const bedrooms = type === 'Estate' ? 5 + Math.floor(Math.random() * 4) :
                    type === 'Condo' ? 1 + Math.floor(Math.random() * 3) :
                    2 + Math.floor(Math.random() * 4);
    
    const bathrooms = Math.max(bedrooms - 1, 1) + (Math.random() > 0.5 ? 0.5 : 0);
    
    const sqft = type === 'Estate' ? 5000 + Math.floor(Math.random() * 10000) :
                type === 'Condo' ? 800 + Math.floor(Math.random() * 2200) :
                1800 + Math.floor(Math.random() * 4000);
    
    const lotSize = type === 'Condo' ? 0 : sqft * (2 + Math.random() * 4);
    
    const statusOptions: PropertyStatus[] = ['For Sale', 'For Sale', 'For Sale', 'Pending', 'Coming Soon'];
    const status = statusOptions[Math.floor(Math.random() * statusOptions.length)];
    
    // Generate 8-15 property images
    const imageCount = 8 + Math.floor(Math.random() * 8);
    const images = Array.from({ length: imageCount }, (_, idx) => {
      const themes = ['architecture', 'interior-design', 'living-room', 'kitchen', 'bedroom', 'bathroom', 'house', 'luxury'];
      const theme = themes[idx % themes.length];
      return `https://images.unsplash.com/photo-${1500000000000 + (i * 1000000) + (idx * 10000)}?w=1200&h=800&fit=crop&q=80`;
    });
    
    const propertyFeatureCount = 6 + Math.floor(Math.random() * 10);
    const features = getRandomElements(propertyFeatures, propertyFeatureCount);
    
    const streetNumber = 100 + Math.floor(Math.random() * 9900);
    const streetNames = luxuryStreetsByNeighborhood[neighborhood.name];
    const streetName = streetNames[i % streetNames.length];
    
    const latOffset = (Math.random() - 0.5) * 0.1;
    const lngOffset = (Math.random() - 0.5) * 0.1;
    
    properties.push({
      id: `prop-${String(i + 1).padStart(3, '0')}`,
      title: `${type === 'Estate' ? 'Magnificent' : 'Stunning'} ${type} in ${neighborhood.name}`,
      price: roundedPrice,
      address: `${streetNumber} ${streetName}`,
      neighborhood: neighborhood.name,
      city: neighborhood.city,
      state: neighborhood.city === 'San Francisco' ? 'CA' : 
             neighborhood.city === 'Los Angeles' ? 'CA' :
             neighborhood.city === 'New York' ? 'NY' :
             neighborhood.city === 'Miami' ? 'FL' : 'GA',
      zipCode: String(90000 + i),
      type,
      status,
      bedrooms,
      bathrooms,
      sqft,
      lotSize,
      yearBuilt: 1980 + Math.floor(Math.random() * 44),
      description: `Experience unparalleled luxury in this ${type.toLowerCase()} featuring ${bedrooms} bedrooms and ${bathrooms} bathrooms. This exceptional property spans ${sqft.toLocaleString()} square feet of meticulously designed living space. ${features.slice(0, 3).join(', ')} and more await the discerning buyer.`,
      features,
      images,
      agentId: agents[i % agents.length].id,
      listed: new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000).toISOString(),
      views: Math.floor(Math.random() * 500) + 50,
      lat: neighborhood.lat + latOffset,
      lng: neighborhood.lng + lngOffset,
    });
  }
  
  return properties;
}

// Generate and export data
export const agents = generateAgents();
export const properties = generateProperties();

// Helper functions
export function getPropertyById(id: string): Property | undefined {
  return properties.find(p => p.id === id);
}

export function getAgentById(id: string): Agent | undefined {
  return agents.find(a => a.id === id);
}

export function getPropertiesByAgent(agentId: string): Property[] {
  return properties.filter(p => p.agentId === agentId);
}

export const neighborhoods = neighborhoods.map(n => n.name);
export const cities = [...new Set(neighborhoods.map(n => n.city))];