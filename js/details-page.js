import { DEVICES } from './data.js';
import { requireElement } from './dom.js';
import { renderDeviceDetails, renderNotFound } from './details.js';

const detailsContainer = requireElement('#details-container');
const detailsTemplate = requireElement('#device-details-template');
const breadcrumbCurrent = requireElement('#breadcrumb-current');

const deviceId = new URLSearchParams(window.location.search).get('id');
const foundDevice = deviceId ? DEVICES.find((item) => item.id === deviceId) : undefined;

if (foundDevice) {
  renderDeviceDetails(foundDevice, detailsContainer, detailsTemplate, breadcrumbCurrent);
} else {
  renderNotFound(detailsContainer, breadcrumbCurrent);
}