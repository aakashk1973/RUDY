export const portal = {
  name: 'RUDY Urban Portal',
  tagline: 'Explore. Visualise. Interact with Urban Environments.',
};

export const sources = {
  rudy: 'https://sites.google.com/view/rudy-aurin/home',
  project: 'https://sites.google.com/view/rudy-aurin/activities/ai-driven-semantic-3d-mapping-for-urban-digital-twins',
  transport: 'https://sites.google.com/view/rudy-aurin/activities/transport-emissions-pathway-simulator',
  energy: 'https://sites.google.com/view/rudy-aurin/activities/energy-resilient-building-digital-twin-platform',
  aurin: 'https://aurin.org.au/',
  dataset: 'https://data.aurin.org.au/dataset/high_resolution_pm25_in_melbourne_metropolitan_area',
  carbon: 'https://data.aurin.org.au/dataset/sa1_carbon_output_2023',
  guestAccount: 'https://aurin.org.au/adpverification/',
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
    { title: 'High-resolution PM₂.₅ in Melbourne Metropolitan Area', type: 'Dataset', description: 'Fine-particle air pollution data for metropolitan Melbourne, catalogued by AURIN.', path: '/dataset', href: '', action: 'View dataset' },
    { title: '3D Urban Mapping for Regenerative Communities', type: 'Interactive map', description: 'A prototype digital twin showing heat and air pollution with 3D buildings and sports facilities.', path: '/map', href: '', action: 'Open map' },
    { title: 'Fine-Scale and Population-Weighted PM₂.₅ Modeling in Melbourne', type: 'Publication', description: 'Gao, Ma, Sun, Cai and colleagues, ISPRS International Journal of Geo-Information, 2026.', path: '', href: 'https://doi.org/10.3390/ijgi15030134', action: 'Read the paper' },
    { title: 'Australian nationwide assessment of social vulnerability in two decades through its linkage to the built environment', type: 'Publication', description: 'Wang, Liu, Cai, Huang and Sun, Habitat International, 2025.', path: '', href: 'https://doi.org/10.1016/j.habitatint.2025.103495', action: 'Read the paper' },
    { title: 'Comparing Weighting Techniques for a Composite Spatial Indicator of Urban Heat Vulnerability', type: 'Publication', description: 'Turner, Sun and Duckham. Accepted for the 33rd International Conference on Geoinformatics, 2026.', path: '', href: 'https://geoinformatics2026.github.io/paper-p1953/', action: 'Read the paper' },
    { title: 'Assessing Urban Flood Resilience: A Comprehensive Framework with Evidence from Melbourne', type: 'Publication', description: 'Lama and Sun. Accepted by Urban Informatics; awaiting publication.', path: '', href: '', action: 'Awaiting publication' },
    { title: 'Limitations of Current Methodological Approaches in Composite Spatial Indices of Heat Vulnerability', type: 'Publication', description: 'Turner, Sun and Duckham. Journal article in progress.', path: '', href: '', action: 'In progress' },
    { title: 'Urban greenery exerts divergent effects on compound heat and air pollution extremes', type: 'Publication', description: 'Cai, Sun and Duckham. Journal article in progress.', path: '', href: '', action: 'In progress' },
  ],
} as const;

export const projects = [
  {
    id: 'semantic-3d-mapping',
    title: pilotProject.title,
    lead: pilotProject.lead,
    summary: pilotProject.summary,
    status: 'available',
    path: '/project',
    source: sources.project,
  },
  {
    id: 'transport-emissions-pathway-simulator',
    title: 'Transport Emissions Pathway Simulator',
    lead: 'Dr Afshin Jafari',
    summary: 'A reusable, modular modelling infrastructure for sustainable and active transport in Greater Melbourne, extending the AToM and FASTrack tools.',
    status: 'coming-soon',
    path: '/projects/transport-emissions-pathway-simulator',
    source: sources.transport,
  },
  {
    id: 'energy-resilient-building-digital-twin',
    title: 'Energy-Resilient Building Digital Twin Platform',
    lead: 'Associate Professor Ruwini Edirisinghe',
    summary: 'A climate-adaptive digital twin for building design and retrofit under urban heat-island conditions.',
    status: 'coming-soon',
    path: '/projects/energy-resilient-building-digital-twin',
    source: sources.energy,
  },
] as const;

export const homeDatasets = [
  { title: pilotProject.outputs[0].title, description: pilotProject.outputs[0].description, lead: pilotProject.lead, path: pilotProject.outputs[0].path, action: pilotProject.outputs[0].action },
  { title: pilotProject.outputs[1].title, description: pilotProject.outputs[1].description, lead: pilotProject.lead, path: pilotProject.outputs[1].path, action: pilotProject.outputs[1].action },
  {
    title: 'High-resolution Urban Vegetation Net Primary Productivity Model (NPP) for Greater Melbourne (SA1) 2023',
    description: 'Modelled vegetation productivity for Greater Melbourne in 2023, aggregated to SA1. Download stays on AURIN and needs an institutional or guest sign-in.',
    lead: 'Associate Professor Ruwini Edirisinghe',
    path: '/dataset/sa1-carbon-output-2023',
    action: 'View carbon dataset',
  },
] as const;

export const carbonDataset = {
  title: 'High-resolution Urban Vegetation Net Primary Productivity Model (NPP) for Greater Melbourne (SA1) 2023',
  summary: 'Modelled estimates of vegetation net primary productivity for Greater Melbourne in 2023, aggregated to Statistical Area Level 1 (SA1). Each area includes the SA1 code, area, total predicted carbon and a mean carbon value, with the SA1 boundary.',
  lead: 'Associate Professor Ruwini Edirisinghe',
  organisation: 'RMIT Urban Dynamics (RUDY)',
  coverage: 'Greater Melbourne, Victoria',
  year: '2023',
  formats: 'CSV, GML, GeoJSON, KML',
  licence: 'Creative Commons Attribution 4.0 International (CC BY 4.0)',
  attribution: 'RMIT Urban Dynamics (RUDY), (2026): High-resolution Urban Vegetation Net Primary Productivity Model (NPP) for Greater Melbourne (SA1) 2023; accessed from AURIN on [date of access].',
};
