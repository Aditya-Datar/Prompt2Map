document.addEventListener('DOMContentLoaded', function() {

  // Initialize Leaflet map
  // Centered on USC (Doheny Library)
  const map = L.map('map').setView([34.0207993, -118.2843287], 16);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(map);

  // --- NEW: Define a custom red icon ---
  // We use a high-quality red marker icon and the standard shadow
  const redIcon = new L.Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
    iconSize: [25, 41],    // size of the icon
    iconAnchor: [12, 41],   // point of the icon which will correspond to marker's location
    popupAnchor: [1, -34],  // point from which the popup should open relative to the iconAnchor
    shadowSize: [41, 41]  // size of the shadow
  });
  // --- End of new code ---

  // Keep track of the current marker
  let currentMarker = null;

  // Get references to the new HTML elements
  const latInput = document.getElementById('lat');
  const lonInput = document.getElementById('lon');
  const plotButton = document.getElementById('plotButton');

  // Attach the plot function to the button's click event
  plotButton.addEventListener('click', function() {
    // Read values from the two input fields
    const latitude = parseFloat(latInput.value);
    const longitude = parseFloat(lonInput.value);

    // Check if the values are valid numbers
    if (!isNaN(latitude) && !isNaN(longitude)) {
      
      // If a marker already exists, remove it
      if (currentMarker) {
        map.removeLayer(currentMarker);
      }

      // Add a new marker to the map
      // --- MODIFIED: Added {icon: redIcon} to use the new red pin ---
      currentMarker = L.marker([latitude, longitude], {icon: redIcon})
        .addTo(map)
        .bindPopup(`Lat: ${latitude}, Lon: ${longitude}`)
        .openPopup();
      
      // Pan the map to the new marker
      map.setView([latitude, longitude], 17); // Zoom in close

    } else {
      // Use a simple alert for invalid input
      alert('Please enter valid latitude and longitude!');
    }
  });

  // Add an initial marker for context (Doheny Library)
  // We can fill the inputs first, then click the button
  latInput.value = '34.0207993';
  lonInput.value = '-118.2843287';
  plotButton.click();

});