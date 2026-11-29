/* ===================================================================
   Harsh Saxena Portfolio - Interactive Google Maps Integration
   Render live Google Map tiles with interactive pins, popups & directions
   =================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initGoogleMaps();
});

function initGoogleMaps() {
  if (typeof L === 'undefined') {
    console.warn('Leaflet library not loaded.');
    return;
  }

  // Google Maps Tile Layer URL with Subdomains
  const googleTileUrl = 'https://mt{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}';
  const googleTileOptions = {
    subdomains: ['0', '1', '2', '3'],
    maxZoom: 20,
    attribution: '&copy; <a href="https://maps.google.com" target="_blank" rel="noopener">Google Maps</a>'
  };

  // 1. Permanent Address: Brentwood, California, USA
  // Coords: 37.9381906, -121.7419653
  const brentwoodEls = ['map-brentwood', 'home-map-brentwood'];
  brentwoodEls.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      const map = L.map(id, {
        scrollWheelZoom: false
      }).setView([37.9381906, -121.7419653], 15);

      L.tileLayer(googleTileUrl, googleTileOptions).addTo(map);

      const marker = L.marker([37.9381906, -121.7419653]).addTo(map);
      marker.bindPopup(`
        <div style="font-family: inherit; font-size: 13px; color: #0f172a; padding: 4px; min-width: 200px;">
          <h4 style="margin: 0 0 4px 0; font-weight: 700; color: #0284c7; font-size: 14px;">
            <i class="fas fa-home"></i> Permanent Address (USA)
          </h4>
          <p style="margin: 0 0 6px 0; font-size: 12px; line-height: 1.4; color: #475569;">
            477 Montecito Drive, Brentwood, California 94513, USA
          </p>
          <a href="https://www.google.com/maps/search/?api=1&query=477+Montecito+Drive,+Brentwood,+California+94513" target="_blank" rel="noopener" style="display: inline-block; font-size: 12px; font-weight: 600; color: #0284c7; text-decoration: underline;">
            View in Google Maps &rarr;
          </a>
        </div>
      `).openPopup();
    }
  });

  // 2. Current Address: Paras Tierea, Sector 137, Noida, UP, India
  // Coords: 28.5074927, 77.4132241
  const noidaEls = ['map-noida', 'home-map-noida'];
  noidaEls.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      const map = L.map(id, {
        scrollWheelZoom: false
      }).setView([28.5074927, 77.4132241], 15);

      L.tileLayer(googleTileUrl, googleTileOptions).addTo(map);

      const marker = L.marker([28.5074927, 77.4132241]).addTo(map);
      marker.bindPopup(`
        <div style="font-family: inherit; font-size: 13px; color: #0f172a; padding: 4px; min-width: 200px;">
          <h4 style="margin: 0 0 4px 0; font-weight: 700; color: #d97706; font-size: 14px;">
            <i class="fas fa-building"></i> Current Address (India)
          </h4>
          <p style="margin: 0 0 6px 0; font-size: 12px; line-height: 1.4; color: #475569;">
            Paras Tierea, Tower#12 Flat#301, Sector 137, Noida, Uttar Pradesh 201305, India
          </p>
          <a href="https://www.google.com/maps/search/?api=1&query=Paras+Tierea,+Sector+137,+Noida,+Uttar+Pradesh+201305" target="_blank" rel="noopener" style="display: inline-block; font-size: 12px; font-weight: 600; color: #d97706; text-decoration: underline;">
            View in Google Maps &rarr;
          </a>
        </div>
      `).openPopup();
    }
  });
}
