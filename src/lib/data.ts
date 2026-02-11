import type { Property, Agent } from '@/types';

/**
 * Mock property data generator
 * Realistic real estate listings across multiple price tiers and neighborhoods
 */

const NEIGHBORHOODS = [
  'Pacific Heights',
  'Tribeca',
  'Beverly Hills',
  'Back Bay',
  'Georgetown',
];

const AMENITIES = [
  'Hardwood Floors',
  'Granite Countertops',
  'Stainless Steel Appliances',
  'Walk-in Closets',
  'Central Air',
  'In-Unit Laundry',
  'Balcony',
  'Fireplace',
  'High Ceilings',
  'Natural Light',
  'Updated Kitchen',
  'Updated Bathrooms',
  'Storage Space',
  'Pet Friendly',
  'Doorman',
  '24/7 Concierge',
  'Fitness Center',
  'Rooftop Terrace',
  'Swimming Pool',
  'Spa',
  'Business Center',
  'Parking Garage',
  'EV Charging',
  'Bike Storage',
  'Wine Cellar',
  'Private Elevator',
  'Smart Home Technology',
  'Security System',
];

const PROPERTY_TITLES = [
  'Sophisticated Urban Sanctuary',
  'Timeless Architectural Masterpiece',
  'Luxurious Modern Residence',
  'Elegant Historic Townhouse',
  'Spectacular Penthouse Suite',
  'Pristine Contemporary Estate',
  'Refined Waterfront Living',
  'Exquisite Designer Home',
  'Grand Mediterranean Villa',
  'Stunning Skyline Apartment',
];

const DESCRIPTIONS = [
  'An extraordinary residence that seamlessly blends timeless elegance with contemporary sophistication. This meticulously crafted home features soaring ceilings, expansive windows, and luxurious finishes throughout.',
  'Exceptional attention to detail defines this magnificent property. From the custom millwork to the state-of-the-art amenities, every element has been thoughtfully designed for the most discerning buyer.',
  'Discover unparalleled luxury in this stunning residence. Offering breathtaking views, premium finishes, and an enviable location, this home represents the pinnacle of refined living.',
  'A rare opportunity to own a piece of architectural excellence. This distinguished property showcases impeccable craftsmanship, generous proportions, and modern conveniences while maintaining its historic charm.',
];

/**
 * Generate mock property images using Unsplash
 */
function generatePropertyImages(seed: number): string[] {
  const imageCount = Math.floor(Math.random() * 5) + 8; // 8-12 images
  const themes = ['luxury-interior', 'modern-architecture', 'kitchen-design', 'bathroom-design', 'bedroom-design'];
  
  return Array.from({ length: imageCount }, (_, i) => {
    const theme = themes[i % themes.length];
    return `https://images.unsplash.com/photo-${1500000000000 + seed + i}?w=1200&h=800&fit=crop&q=80`;
  });
}

/**
 * Generate single property
 */
function generateProperty(index: number): Property {
  const seed = index * 1000;
  const neighborhood = NEIGHBORHOODS[index % NEIGHBORHOODS.length];
  const propertyTypes: Array<Property['type']> = [
    'single-family',
    'condo',
    'townhouse',
    'multi-family',
    'luxury-estate',
  ];
  const type = propertyTypes[index % propertyTypes.length];
  
  // Logarithmic price distribution
  const basePrices = [595000, 875000, 1250000, 2150000, 4500000, 8900000, 15000000];
  const basePrice = basePrices[index % basePrices.length];
  const priceVariation = Math.floor(Math.random() * 0.2 * basePrice);
  const price = basePrice + priceVariation;
  
  const bedrooms = Math.min(Math.floor(price / 500000) + 1, 6);
  const bathrooms = Math.min(bedrooms + 1, 7);
  const squareFeet = Math.floor(price / 800 + Math.random() * 500);
  const yearBuilt = 2024 - Math.floor(Math.random() * 30);
  
  // Luxury street names by city
  const luxuryStreetsByCityIndex = [
    ['Broadway', 'Pacific Avenue', 'Vallejo Street', 'Washington Street', 'Jackson Street'], // San Francisco
    ['Park Avenue', 'Fifth Avenue', 'Madison Avenue', 'Lexington Avenue', 'Broadway'], // New York
    ['Rodeo Drive', 'Canon Drive', 'Beverly Drive', 'Wilshire Boulevard', 'Sunset Boulevard'], // Los Angeles
    ['Commonwealth Avenue', 'Beacon Street', 'Marlborough Street', 'Newbury Street', 'Boylston Street'], // Boston
    ['Massachusetts Avenue', 'Connecticut Avenue', 'Wisconsin Avenue', 'Pennsylvania Avenue', 'K Street'] // Washington
  ];
  
  const amenitiesCount = Math.floor(Math.random() * 8) + 6;
  const selectedAmenities = AMENITIES.sort(() => 0.5 - Math.random())
    .slice(0, amenitiesCount);
  
  const featured = index % 7 === 0; // ~15% featured
  
  return {
    id: `prop-${String(index + 1).padStart(4, '0')}`,
    title: PROPERTY_TITLES[index % PROPERTY_TITLES.length],
    description: DESCRIPTIONS[index % DESCRIPTIONS.length],
    type,
    status: index % 20 === 0 ? 'pending' : 'active',
    transactionType: index % 10 === 0 ? 'rent' : 'sale',
    location: {
      address: `${100 + (index * 10)} ${luxuryStreetsByCityIndex[index % 5][index % luxuryStreetsByCityIndex[index % 5].length]}`,
      city: ['San Francisco', 'New York', 'Los Angeles', 'Boston', 'Washington'][index % 5],
      state: ['CA', 'NY', 'CA', 'MA', 'DC'][index % 5],
      zipCode: String(10000 + index),
      neighborhood,
      coordinates: {
        lat: 37.7749 + (Math.random() - 0.5) * 0.1,
        lng: -122.4194 + (Math.random() - 0.5) * 0.1,
      },
    },
    features: {
      bedrooms,
      bathrooms,
      squareFeet,
      lotSize: type === 'single-family' ? squareFeet * 2 : undefined,
      yearBuilt,
      parkingSpaces: Math.min(Math.floor(bedrooms / 2) + 1, 4),
      stories: type === 'single-family' ? Math.min(Math.floor(bedrooms / 3) + 1, 3) : undefined,
      hasPool: price > 3000000 && Math.random() > 0.5,
      hasGym: price > 2000000 && Math.random() > 0.6,
      hasElevator: type === 'luxury-estate' || (type === 'condo' && Math.random() > 0.5),
      hasConcierge: type === 'condo' && price > 2000000,
    },
    financials: {
      price,
      pricePerSqFt: Math.floor(price / squareFeet),
      estimatedPayment: Math.floor(price * 0.0045), // Rough 6.5% rate estimate
      hoaFees: type === 'condo' ? Math.floor(Math.random() * 800) + 200 : undefined,
      propertyTax: Math.floor(price * 0.012 / 12),
      insurance: Math.floor(price * 0.005 / 12),
    },
    media: {
      images: generatePropertyImages(seed),
      virtualTourUrl: Math.random() > 0.7 ? 'https://my.matterport.com/show/?m=example' : undefined,
      videoUrl: Math.random() > 0.8 ? 'https://example.com/video.mp4' : undefined,
    },
    amenities: selectedAmenities,
    tags: [
      type === 'luxury-estate' && 'Luxury',
      price > 5000000 && 'Ultra Premium',
      yearBuilt > 2020 && 'New Construction',
      'Move-in Ready',
      featured && 'Featured',
    ].filter(Boolean) as string[],
    mlsNumber: `MLS${String(100000 + index).padStart(8, '0')}`,
    listedDate: new Date(Date.now() - Math.floor(Math.random() * 90) * 24 * 60 * 60 * 1000),
    agentId: `agent-${String((index % 8) + 1).padStart(3, '0')}`,
    viewCount: Math.floor(Math.random() * 500) + 50,
    savedCount: Math.floor(Math.random() * 100) + 5,
    featured,
  };
}

/**
 * Generate agent profiles
 */
function generateAgent(index: number): Agent {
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
  
  const firstNames = ['Michael', 'Sarah', 'David', 'Jennifer', 'Robert', 'Emily', 'James', 'Alexandra'];
  const lastNames = ['Anderson', 'Chen', 'Martinez', 'Williams', 'Thompson', 'Davis', 'Rodriguez', 'Cohen'];
  
  const name = `${firstNames[index]} ${lastNames[index]}`;
  const yearsExperience = Math.floor(Math.random() * 15) + 5;
  const transactionCount = yearsExperience * (Math.floor(Math.random() * 20) + 10);
  
  // Realistic phone numbers with proper area codes for major luxury markets
  const areaCodes = ['415', '310', '212', '305', '617', '646', '650', '424'];
  const areaCode = areaCodes[index % areaCodes.length];
  const exchange = 200 + Math.floor(Math.random() * 799);
  const lineNumber = 1000 + Math.floor(Math.random() * 8999);
  
  return {
    id: `agent-${String(index + 1).padStart(3, '0')}`,
    name,
    title: ['Senior Real Estate Advisor', 'Luxury Property Specialist', 'Principal Broker'][index % 3],
    specialty: [
      ['Luxury Estates', 'Waterfront Properties'],
      ['Urban Condos', 'Investment Properties'],
      ['Historic Homes', 'Architectural Properties'],
      ['New Construction', 'Modern Design'],
    ][index % 4],
    location: NEIGHBORHOODS[index % NEIGHBORHOODS.length],
    photoUrl: professionalPhotos[index % professionalPhotos.length],
    rating: 4.5 + Math.random() * 0.5,
    reviewCount: Math.floor(Math.random() * 80) + 20,
    transactionCount,
    yearsExperience,
    bio: `With over ${yearsExperience} years of experience in luxury real estate, ${name} has established a reputation for exceptional service and market expertise. Specializing in high-end properties, ${name} brings unparalleled knowledge and dedication to every transaction.`,
    phone: `(${areaCode}) ${exchange}-${lineNumber}`,
    email: `${name.toLowerCase().replace(' ', '.')}@luxerealty.com`,
    languages: [['English', 'Spanish'], ['English', 'Mandarin'], ['English', 'French'], ['English']][index % 4],
    certifications: ['Certified Luxury Home Marketing Specialist', 'Accredited Buyer\'s Representative'],
  };
}

// Generate all properties
export const properties: Property[] = Array.from({ length: 150 }, (_, i) => generateProperty(i));

// Generate all agents
export const agents: Agent[] = Array.from({ length: 8 }, (_, i) => generateAgent(i));

/**
 * Search and filter properties
 */
export function searchProperties(query: string = '', filters: any = {}): Property[] {
  let results = [...properties];
  
  // Text search
  if (query) {
    const lowerQuery = query.toLowerCase();
    results = results.filter(
      (p) =>
        p.title.toLowerCase().includes(lowerQuery) ||
        p.description.toLowerCase().includes(lowerQuery) ||
        p.location.neighborhood.toLowerCase().includes(lowerQuery) ||
        p.location.city.toLowerCase().includes(lowerQuery)
    );
  }
  
  // Property type filter
  if (filters.propertyTypes?.length) {
    results = results.filter((p) => filters.propertyTypes.includes(p.type));
  }
  
  // Price range filter
  if (filters.priceRange) {
    const [min, max] = filters.priceRange;
    results = results.filter((p) => p.financials.price >= min && p.financials.price <= max);
  }
  
  // Bedrooms filter
  if (filters.bedrooms?.length) {
    results = results.filter((p) => filters.bedrooms.includes(p.features.bedrooms));
  }
  
  // Bathrooms filter
  if (filters.bathrooms?.length) {
    results = results.filter((p) => filters.bathrooms.includes(p.features.bathrooms));
  }
  
  // Neighborhoods filter
  if (filters.neighborhoods?.length) {
    results = results.filter((p) => filters.neighborhoods.includes(p.location.neighborhood));
  }
  
  // Status filter
  if (filters.status?.length) {
    results = results.filter((p) => filters.status.includes(p.status));
  }
  
  return results;
}

/**
 * Get property by ID
 */
export function getPropertyById(id: string): Property | undefined {
  return properties.find((p) => p.id === id);
}

/**
 * Get agent by ID
 */
export function getAgentById(id: string): Agent | undefined {
  return agents.find((a) => a.id === id);
}

/**
 * Get similar properties
 */
export function getSimilarProperties(propertyId: string, limit: number = 6): Property[] {
  const property = getPropertyById(propertyId);
  if (!property) return [];
  
  const similar = properties
    .filter((p) => p.id !== propertyId)
    .map((p) => {
      let score = 0;
      
      // Same neighborhood
      if (p.location.neighborhood === property.location.neighborhood) score += 5;
      
      // Similar price (within 20%)
      const priceDiff = Math.abs(p.financials.price - property.financials.price);
      const priceRatio = priceDiff / property.financials.price;
      if (priceRatio < 0.2) score += 3;
      
      // Same property type
      if (p.type === property.type) score += 2;
      
      // Similar bedrooms
      if (Math.abs(p.features.bedrooms - property.features.bedrooms) <= 1) score += 1;
      
      return { property: p, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.property);
  
  return similar;
}

/**
 * Get featured properties
 */
export function getFeaturedProperties(limit: number = 8): Property[] {
  return properties.filter((p) => p.featured).slice(0, limit);
}