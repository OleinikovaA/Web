import { DEVICES } from './data.js';
import { lookupItem } from './collection.js';
import { requireElement } from './dom.js';
import { renderDeviceDetails, renderNotFound } from './details.js';
const params = new URLSearchParams(window.location.search);
const deviceId = params.get('id');
const detailsContainer = requireElement('#details-root');
const breadcrumbCurrent = requireElement('#breadcrumb-current');
const lookupResult = lookupItem(DEVICES, deviceId);
if (lookupResult.status === 'found') {
    renderDeviceDetails(lookupResult.item, detailsContainer, null, breadcrumbCurrent);
}
else {
    renderNotFound(detailsContainer, breadcrumbCurrent);
}
//# sourceMappingURL=details-page.js.map