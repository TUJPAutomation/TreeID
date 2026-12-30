// Public settings for the tree pages. None of these are secrets.
window.TREE_CONFIG = Object.assign({
  // Apps Script web app URL (Deploy > Manage deployments), ends in /exec
  API_URL: 'https://script.google.com/macros/s/AKfycbzZdA299dxxn9r160qg7V0A3BkpIV20esNbN4shQpqUQGmjm3XMjW0DSpF-W8s72_vDzA/exec',
  // Google OAuth client ID (Google Cloud > Google Auth Platform > Clients)
  CLIENT_ID: '446368725574-om35kgq8n2vopqkdqothjck75t8pkvsh.apps.googleusercontent.com',
  // The address written onto the tags. Must never change once tags are out.
  BASE_URL: 'https://trees.theurbanjungleproject.com',
  PHOTO_MAX_SIDE: 2400,
  PHOTO_QUALITY: 0.85,
  PUBLIC_TEXT: 'Deze boom hoort bij een groenproject van The Urban Jungle Project. We volgen zijn gezondheid, zodat hij oud kan worden in de stad.',
  STORAGE_TEXT: 'Deze boom staat in de opslag van The Urban Jungle Project en wacht op zijn plek in de stad.',
  ENDED_TEXT: 'Deze boom hoort niet meer bij onze projecten.',
  LABELS: { tag_label: 'Tree ID', species: 'Soort', project: 'Project', product_type: 'Geplant in', install_date: 'Geplant op' }
}, window.TREE_CONFIG || {});
