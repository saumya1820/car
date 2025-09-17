export const eras = [
    {
      id: 1,
      name: 'The Dawn of the Automobile (1886-1919)',
      description: 'A period of innovation where the horseless carriage transformed from a curiosity into a viable form of transport. Engineers experimented with steam, electricity, and the internal combustion engine.',
      yearRange: '1886-1919',
    },
    {
      id: 2,
      name: 'The Roaring Twenties (1920-1929)',
      description: 'Mass production, pioneered by Henry Ford, made cars affordable. Designs became more stylish and comfortable, with closed bodies becoming common, reflecting the vibrant culture of the era.',
      yearRange: '1920-1929',
    },
    {
      id: 3,
      name: 'The Post-War Boom (1945-1965)',
      description: 'After WWII, the automotive industry boomed. Cars became larger, more powerful, and featured extravagant styling with tailfins and chrome. This era saw the birth of the American muscle car.',
      yearRange: '1945-1965',
    },
  ];
  
  export const carData = [
    {
      id: 1,
      eraId: 1,
      slug: 'benz-patent-motorwagen-1886',
      name: 'Benz Patent-Motorwagen',
      year: 1886,
      heroImage: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Benz-Patent-Motorwagen_Nr.1_%281886%29.jpg/1280px-Benz-Patent-Motorwagen_Nr.1_%281886%29.jpg',
      description: 'Widely regarded as the first internal combustion automobile.',
    },
    {
      id: 2,
      eraId: 2,
      slug: 'ford-model-t-1925',
      name: 'Ford Model T',
      year: 1925,
      heroImage: 'https://images.unsplash.com/photo-1616782530492-50b5f1345d17?auto=format&fit=crop&w=1200&q=80',
      description: 'The car that put the world on wheels thanks to its affordability and mass production.',
    },
    {
      id: 3,
      eraId: 3,
      slug: 'chevrolet-bel-air-1957',
      name: 'Chevrolet Bel Air',
      year: 1957,
      heroImage: 'https://images.unsplash.com/photo-1603952936853-f2081745e698?auto=format&fit=crop&w=1200&q=80',
      description: 'An icon of the 1950s, famous for its tailfins and chrome.',
    },
    {
      id: 4,
      eraId: 3,
      slug: 'ford-mustang-1965',
      name: 'Ford Mustang',
      year: 1965,
      heroImage: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80',
      description: 'The original pony car that defined a generation of affordable, sporty coupes.',
    },
    // ... add more cars for each era
  ];