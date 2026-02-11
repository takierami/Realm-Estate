import type { Property, Agent, Neighborhood, PropertyType, PropertyStatus, ListingType } from '@/types';

const neighborhoods = [
  { name: 'Pacific Heights', city: 'San Francisco', lat: 37.7929, lng: -122.4364 },
  { name: 'Beverly Hills', city: 'Los Angeles', lat: 34.0736, lng: -118.4004 },
  { name: 'Tribeca', city: 'New York', lat: 40.7163, lng: -74.0086 },
  { name: 'South Beach', city: 'Miami', lat: 25.7907, lng: -80.1300 },
  { name: 'Back Bay', city: 'Boston', lat: 42.3505, lng: -71.0815 },
];

// Luxury street names by neighborhood
const luxuryStreets = {
  'Pacific Heights': ['Broadway', 'Pacific Avenue', 'Vallejo Street', 'Washington Street', 'Jackson Street', 'Divisadero Street'],
  'Beverly Hills': ['Rodeo Drive', 'Canon Drive', 'Beverly Drive', 'Roxbury Drive', 'Loma Vista Drive', 'Benedict Canyon Drive'],
  'Tribeca': ['Franklin Street', 'Hudson Street', 'Greenwich Street', 'Chambers Street', 'Warren Street', 'Duane Street'],
  'South Beach': ['Ocean Drive', 'Collins Avenue', 'Washington Avenue', 'Meridian Avenue', 'Alton Road', 'West Avenue'],
  'Back Bay': ['Commonwealth Avenue', 'Marlborough Street', 'Beacon Street', 'Newbury Street', 'Boylston Street', 'Clarendon Street']
};

const propertyTypes: PropertyType[] = ['Single Family', 'Condo', 'Townhouse', 'Multi-Family', 'Land', 'Luxury Estate'];
const statuses: PropertyStatus[] = ['For Sale', 'For Rent', 'Coming Soon'];
const listingTypes: ListingType[] = ['Sale', 'Rent'];

const firstNames = ['Michael', 'Sarah', 'David', 'Jennifer', 'James', 'Emily', 'Robert', 'Jessica'];
const lastNames = ['Anderson', 'Thompson', 'Martinez', 'Williams', 'Chen', 'Patel', 'Johnson', 'Davis'];

const features = [
  'Hardwood Floors',
  'Granite Countertops',
  'Stainless Steel Appliances',
  'Walk-in Closet',
  'Updated Kitchen',
  'Smart Home Technology',
  'High Ceilings',
  'Natural Light',
  'Crown Molding',
  'Recessed Lighting',
  'Built-in Storage',
  'Wine Cellar',
  'Home Theater',
  'Gym',
  'Spa',
  'Sauna',
  'Energy Efficient',
  'Solar Panels',
  'Electric Car Charging',
  'Security System',
];

const amenities = [
  'Swimming Pool',
  'Hot Tub',
  'Outdoor Kitchen',
  'Fire Pit',
  'Landscaped Yard',
  'Private Garden',
  'Rooftop Deck',
  'Balcony',
  'Patio',
  'Gated Community',
  'Concierge Service',
  'Fitness Center',
  '24/7 Security',
  'Elevator',
  'Parking Garage',
  'EV Charging Stations',
  'Pet Spa',
  'Business Center',
  'Guest Suites',
  'Storage Units',
];

/**
 * Generate random number between min and max
 */
function random(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Pick random item from array
 */
function pick<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

/**
 * Pick multiple random items from array
 */
function pickMultiple<T>(array: T[], count: number): T[] {
  const shuffled = [...array].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

/**
 * Generate mock agents
 */
export function generateAgents(count: number = 8): Agent[] {
  // Professional business photos for agents
  const professionalPhotos = [
    'https://images.unsplash.com/photo-1689600944138-da3b150d9cb8?w=400&h=400&fit=crop&crop=faces', // Professional woman in suit
    'https://images.unsplash.com/photo-1629507208649-70919ca33793?w=400&h=400&fit=crop&crop=faces', // Professional man in suit
    'https://images.unsplash.com/photo-1610387694365-19fafcc86d86?w=400&h=400&fit=crop&crop=faces', // Corporate woman
    'https://images.unsplash.com/photo-1737574821698-862e77f044c1?w=400&h=400&fit=crop&crop=faces', // Corporate man
    'https://images.unsplash.com/photo-1770199105692-9e52ff137cad?w=400&h=400&fit=crop&crop=faces', // Real estate professional
    'https://images.unsplash.com/photo-1543132220-7bc04a0e790a?w=400&h=400&fit=crop&crop=faces', // Business executive
    'https://images.unsplash.com/photo-1717068341198-95cce0b54b26?w=400&h=400&fit=crop&crop=faces', // Professional headshot
    'https://images.unsplash.com/photo-1758520144420-3e5b22e9b9a4?w=400&h=400&fit=crop&crop=faces', // Corporate executive
  ];
  
  return Array.from({ length: count }, (_, i) => {
    const firstName = pick(firstNames);
    const lastName = pick(lastNames);
    const yearsExperience = random(3, 25);
    
    // Realistic phone numbers with proper area codes
    const areaCodes = ['415', '310', '212', '305', '617', '646', '650', '424'];
    const areaCode = pick(areaCodes);
    const exchange = random(200, 999);
    const lineNumber = random(1000, 9999);
    
    return {
      id: `agent-${i + 1}`,
      name: `${firstName} ${lastName}`,
      title: pick(['Senior Real Estate Advisor', 'Luxury Property Specialist', 'Real Estate Broker', 'Senior Agent']),
      company: 'Prestige Realty Group',
      avatar: professionalPhotos[i % professionalPhotos.length],
      phone: `(${areaCode}) ${exchange}-${lineNumber}`,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@prestigerealty.com`,
      bio: `${firstName} ${lastName} is a distinguished real estate professional with ${yearsExperience} years of experience in luxury property markets. Known for exceptional client service and deep market knowledge, ${firstName} has helped hundreds of clients find their dream homes.`,
      specialties: pickMultiple(['Luxury Estates', 'Waterfront Properties', 'Investment Properties', 'First-Time Buyers', 'Commercial Real Estate', 'New Construction'], random(2, 4)),
      yearsExperience,
      propertiesSold: random(50, 500),
      rating: Number((4 + Math.random()).toFixed(1)),
      reviewCount: random(15, 150),
      languages: pickMultiple(['English', 'Spanish', 'Mandarin', 'French', 'Portuguese'], random(1, 3)),
      certifications: pickMultiple(['Certified Luxury Home Marketing Specialist', 'Accredited Buyer\'s Representative', 'Certified Residential Specialist', 'Green Designation'], random(1, 3)),
      socialMedia: {
        linkedin: `linkedin.com/in/${firstName.toLowerCase()}-${lastName.toLowerCase()}`,
        instagram: `@${firstName.toLowerCase()}${lastName.toLowerCase()}homes`,
      },
    };
  });
}

/**
 * Generate mock properties
 */
export function generateProperties(count: number = 150, agents: Agent[]): Property[] {
  return Array.from({ length: count }, (_, i) => {
    const neighborhood = pick(neighborhoods);
    const propertyType = pick(propertyTypes);
    const listingType = pick(listingTypes);
    const status: PropertyStatus = listingType === 'Rent' ? 'For Rent' : pick(statuses as PropertyStatus[]);
    const bedrooms = random(1, 8);
    const bathrooms = random(1, 6) + (Math.random() > 0.5 ? 0.5 : 0);
    const sqft = random(800, 12000);
    const yearBuilt = random(1950, 2024);
    const daysOnMarket = random(1, 120);
    const listedDate = new Date(Date.now() - daysOnMarket * 24 * 60 * 60 * 1000);
    
    // Price calculation based on property type and size
    let basePrice = sqft * random(300, 1500);
    if (propertyType === 'Luxury Estate') basePrice *= random(2, 5);
    if (listingType === 'Rent') basePrice = Math.floor(basePrice / 200);
    
    const price = Math.floor(basePrice / 10000) * 10000;
    const pricePerSqFt = Math.floor(price / sqft);
    
    const agent = pick(agents);
    
    // Generate realistic images from Unsplash with architecture/interior themes
    const imageSeeds = [
      'luxury-house-exterior',
      'modern-kitchen-interior',
      'elegant-living-room',
      'luxury-bedroom',
      'modern-bathroom',
      'backyard-pool',
      'home-office',
      'dining-room',
    ];
    
    const propertyId = i + 1;
    const images = imageSeeds.map((seed, idx) => 
      `https://images.unsplash.com/photo-${1600000000000 + propertyId * 1000 + idx}?w=1200&q=85`
    );
    
    return {
      id: `property-${propertyId}`,
      title: `${propertyType === 'Luxury Estate' ? 'Magnificent' : 'Beautiful'} ${propertyType} in ${neighborhood.name}`,
      address: {
        street: `${random(100, 9999)} ${pick(luxuryStreets[neighborhood.name])}`,
        city: neighborhood.city,
        state: pick(['CA', 'NY', 'FL', 'MA']),
        zipCode: `${random(10000, 99999)}`,
        neighborhood: neighborhood.name,
        coordinates: {
          lat: neighborhood.lat + (Math.random() - 0.5) * 0.02,
          lng: neighborhood.lng + (Math.random() - 0.5) * 0.02,
        },
      },
      price,
      pricePerSqFt,
      type: propertyType,
      status,
      listingType,
      bedrooms,
      bathrooms: Math.floor(bathrooms),
      halfBathrooms: bathrooms % 1 === 0.5 ? 1 : 0,
      sqft,
      lotSize: propertyType !== 'Condo' ? random(2000, 50000) : undefined,
      yearBuilt,
      description: `Experience luxury living in this stunning ${propertyType.toLowerCase()} located in the prestigious ${neighborhood.name} neighborhood of ${neighborhood.city}. This ${bedrooms}-bedroom, ${bathrooms}-bathroom residence features ${sqft.toLocaleString()} square feet of meticulously designed living space with high-end finishes throughout. Built in ${yearBuilt}, this property combines timeless elegance with modern amenities. The open floor plan seamlessly connects living spaces, perfect for both intimate gatherings and grand entertaining. Premium features include gourmet kitchen with top-of-the-line appliances, spa-like bathrooms, and expansive windows that flood the home with natural light. ${propertyType !== 'Condo' ? 'The beautifully landscaped grounds offer private outdoor living spaces ideal for relaxation and entertainment.' : 'Building amenities provide resort-style living in the heart of the city.'} This is a rare opportunity to own in one of ${neighborhood.city}'s most sought-after locations.`,
      features: pickMultiple(features, random(6, 12)),
      amenities: pickMultiple(amenities, random(4, 10)),
      images,
      thumbnail: images[0],
      virtualTourUrl: Math.random() > 0.7 ? 'https://my.matterport.com/show/?m=example' : undefined,
      videoUrl: Math.random() > 0.8 ? 'https://youtube.com/watch?v=example' : undefined,
      agent,
      views: random(50, 5000),
      saves: random(5, 500),
      daysOnMarket,
      listedDate,
      updatedDate: new Date(),
      mlsNumber: `MLS${random(100000, 999999)}`,
      hoaFees: propertyType === 'Condo' || propertyType === 'Townhouse' ? random(200, 800) : undefined,
      propertyTax: Math.floor(price * 0.012),
      parkingSpaces: random(1, 4),
      garage: random(1, 3),
      pool: propertyType !== 'Condo' && Math.random() > 0.6,
      fireplace: Math.random() > 0.5,
      heating: pick(['Central', 'Forced Air', 'Radiant', 'Heat Pump']),
      cooling: pick(['Central A/C', 'Multi-Zone', 'Ductless']),
      walkScore: random(60, 100),
      transitScore: random(40, 95),
      bikeScore: random(50, 98),
    };
  });
}

/**
 * Generate neighborhood data
 */
export function generateNeighborhoods(): Neighborhood[] {
  return neighborhoods.map((n, i) => ({
    id: `neighborhood-${i + 1}`,
    name: n.name,
    city: n.city,
    description: `${n.name} is one of ${n.city}'s most prestigious neighborhoods, known for its stunning architecture, tree-lined streets, and proximity to world-class dining and shopping.`,
    image: `https://images.unsplash.com/photo-${1600000000000 + i * 10000}?w=800&q=85`,
    averagePrice: random(800000, 5000000),
    propertyCount: random(50, 200),
    walkScore: random(70, 98),
    transitScore: random(60, 95),
    highlights: pickMultiple([
      'Top-Rated Schools',
      'Fine Dining',
      'Luxury Shopping',
      'Parks & Recreation',
      'Cultural Attractions',
      'Nightlife',
      'Waterfront Access',
      'Golf Courses',
    ], random(3, 5)),
  }));
}

// Generate and export data
export const mockAgents = generateAgents(8);
export const mockProperties = generateProperties(150, mockAgents);
export const mockNeighborhoods = generateNeighborhoods();