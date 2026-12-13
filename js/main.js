import { DEVICES } from './data.js';
import { requireElement } from './dom.js';
import { renderCatalog } from './catalog.js';
import { handleCatalogClick, updateFavoritesCounter } from './actions.js';
import './checks.js';

const catalogList = requireElement('#catalog-list');
const cardTemplate = requireElement('#device-card-template');
const favoritesCounter = requireElement('#favorites-counter');

renderCatalog(DEVICES, catalogList, cardTemplate);
updateFavoritesCounter(favoritesCounter, 0);

catalogList.addEventListener('click', (event) => {
  handleCatalogClick(event, favoritesCounter);
});