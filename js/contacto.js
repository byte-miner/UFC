document.addEventListener('DOMContentLoaded', () => {
  // UFC headquarters coordinates
  const ufcLocation = [36.0544, -115.1751];
  
  // Initialize map
  const map = L.map('map').setView(ufcLocation, 13);
  
  // Add OpenStreetMap tiles
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors'
  }).addTo(map);
  
  // Add marker for UFC headquarters
  const marker = L.marker(ufcLocation).addTo(map);
  marker.bindPopup('<b>UFC Headquarters</b><br>Las Vegas, Nevada').openPopup();
  
  // Get directions functionality
  const directionsBtn = document.getElementById('getDirections');
  const locationInput = document.getElementById('userLocation');
  
  directionsBtn.addEventListener('click', async () => {
    const userLocation = locationInput.value;
    if (!userLocation) {
      alert('Please enter your location');
      return;
    }
    
    try {
      // Use OpenStreetMap Nominatim API to geocode the user's location
      const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(userLocation)}`);
      const data = await response.json();
      
      if (data.length > 0) {
        const userCoords = [parseFloat(data[0].lat), parseFloat(data[0].lon)];
        
        // Clear existing route if any
        map.eachLayer((layer) => {
          if (layer instanceof L.Polyline) {
            map.removeLayer(layer);
          }
        });
        
        // Add marker for user location
        L.marker(userCoords).addTo(map)
          .bindPopup('Your Location')
          .openPopup();
        
        // Fit map to show both markers
        const bounds = L.latLngBounds([userCoords, ufcLocation]);
        map.fitBounds(bounds, { padding: [50, 50] });
        
        // Draw a simple line between points (in a real app, you'd use a routing service)
        const routeLine = L.polyline([userCoords, ufcLocation], {
          color: 'blue',
          weight: 3,
          opacity: 0.7
        }).addTo(map);
        
      } else {
        alert('Location not found. Please try a different address.');
      }
    } catch (error) {
      console.error('Error getting directions:', error);
      alert('Error getting directions. Please try again.');
    }
  });
  
});