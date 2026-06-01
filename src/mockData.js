// A stable, high-fidelity collection of 150 digital art and cybernetic collectibles.
// Optimized for client-side sorting, filtering, and interactive pagination.

const categories = ["Cybernetics", "Abstract", "Dimensions", "Cosmic", "Architectures"];
const rarities = ["Common", "Rare", "Epic", "Legendary"];
const creators = [
  "Kaelen Vex", "Nyx Draven", "Aria Thorne", "Zev Sterling", "Luna Vesper", 
  "Ren Cipher", "Nova Stryker", "Silas Frost", "Echo Bloom", "Kai Cyber", 
  "Aero Shift", "Vektor Gray", "Trixie Volt", "Aether Weaver", "Matrix Core"
];

const adjectives = [
  "Aether", "Hyperion", "Chroma", "Synthetic", "Cybernetic", "Spectral", 
  "Neural", "Quantum", "Neon", "Solarix", "Vortex", "Chrono", "Eldritch", 
  "Astro", "Glitch", "Plasma", "Bio", "Meta", "Prism", "SubZero"
];

const nouns = [
  "Core", "Grid", "Nova", "Horizon", "Oasis", "Protocol", "Nebula", 
  "Zenith", "Engine", "Pulse", "Warp", "Matrix", "Cipher", "Scythe", 
  "Nexus", "Beacon", "Flux", "Catalyst", "Spectra", "Echo"
];

// Curated selection of premium abstract/tech Unsplash images to guarantee a gorgeous visual interface
const unsplashImages = [
  "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=400&h=300&q=80", // Fluid pink/blue
  "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=400&h=300&q=80", // 3D geometry glow
  "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?auto=format&fit=crop&w=400&h=300&q=80", // Neon gradient
  "https://images.unsplash.com/photo-1618005198143-d366800e49de?auto=format&fit=crop&w=400&h=300&q=80", // Abstract glass
  "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=400&h=300&q=80", // Glowing lines
  "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=400&h=300&q=80", // Cyberpunk neon alley
  "https://images.unsplash.com/photo-1617791160505-6f006e121980?auto=format&fit=crop&w=400&h=300&q=80", // Surreal digital landscape
  "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=400&h=300&q=80", // Futuristic vibrant artwork
  "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=400&h=300&q=80", // 3D sphere grid
  "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=400&h=300&q=80", // Cyber security matrix
  "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=400&h=300&q=80", // Dupes for overflow safety
  "https://images.unsplash.com/photo-1614850523060-8da1d56ae167?auto=format&fit=crop&w=400&h=300&q=80", // Warm vector flow
  "https://images.unsplash.com/photo-1642543492481-44e81e3914a7?auto=format&fit=crop&w=400&h=300&q=80", // Glass sculpture
  "https://images.unsplash.com/photo-1604871000636-074fa5117945?auto=format&fit=crop&w=400&h=300&q=80", // Minimal vibrant face/art
  "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&w=400&h=300&q=80"  // Deep neon waves
];

const generateMockData = () => {
  const items = [];
  
  // Seeded random number generator to keep data identical across renders and hot reloads
  let seed = 42;
  const random = () => {
    const x = Math.sin(seed++) * 10000;
    return x - Math.floor(x);
  };

  for (let i = 1; i <= 150; i++) {
    const adj = adjectives[Math.floor(random() * adjectives.length)];
    const noun = nouns[Math.floor(random() * nouns.length)];
    const title = `${adj} ${noun} #${1000 + i}`;
    
    const creator = creators[Math.floor(random() * creators.length)];
    const category = categories[Math.floor(random() * categories.length)];
    const rarity = rarities[Math.floor(random() * rarities.length)];
    
    // Float with 2 decimal places (0.15 to 14.85 Credits)
    const price = parseFloat((0.15 + random() * 14.7).toFixed(2));
    // Views from 800 to 24500
    const views = Math.floor(800 + random() * 23700);
    // Likes from 50 to views / 4
    const likes = Math.floor(50 + random() * (views / 4));
    
    // Select stable image from pool
    const image = unsplashImages[(i - 1) % unsplashImages.length];

    items.push({
      id: i,
      title,
      creator,
      category,
      rarity,
      price,
      views,
      likes,
      image,
      createdAt: new Date(2026, 0, 1, 12, 0, 0).getTime() - i * 24 * 60 * 60 * 1000 // stable dates spreading back 150 days
    });
  }
  
  return items;
};

export const mockData = generateMockData();
