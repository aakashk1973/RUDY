export const sources = {
  rudy: 'https://sites.google.com/view/rudy-aurin/home',
  project: 'https://sites.google.com/view/rudy-aurin/activities/ai-driven-semantic-3d-mapping-for-urban-digital-twins',
  aurin: 'https://aurin.org.au/',
  dataset: 'https://data.aurin.org.au/dataset/high_resolution_pm25_in_melbourne_metropolitan_area',
  map: 'https://ryn-trnr.github.io/RUDY-cesium-app/',
};

export const pilotProject = {
  id: 'semantic-3d-mapping',
  title: 'AI-Driven Semantic 3D Mapping for Urban Digital Twins',
  location: 'Greater Melbourne, Victoria',
  lead: 'Chayn Sun',
  mapContributor: 'Ryan Turner',
  summary: 'The project uses community sports facilities in Greater Melbourne to examine how exposure to heat and fine-particle air pollution varies across the city.',
  outputs: [
    { title: 'High-resolution PM₂.₅ in Melbourne Metropolitan Area', type: 'Dataset', description: 'Fine-particle air pollution data for metropolitan Melbourne, catalogued by AURIN.', path: '/dataset', action: 'Dataset details' },
    { title: '3D Urban Mapping for Regenerative Communities', type: 'Interactive map', description: 'Explore the research team’s 3D viewer and its heat and air-pollution layers.', path: '/map', action: 'Open map page' },
  ],
} as const;
