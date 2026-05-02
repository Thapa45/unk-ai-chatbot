import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icon in React-Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// Custom UNK marker icon
const createCustomIcon = () =>
  L.divIcon({
    className: 'custom-marker',
    html: `<div style="
      background-color: #FFB81C;
      width: 32px;
      height: 32px;
      border-radius: 50% 50% 50% 0;
      transform: rotate(-45deg);
      border: 3px solid #003366;
      box-shadow: 0 2px 8px rgba(0,0,0,0.3);
    "></div>`,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
  });

const buildings = [
  {
    id: 1,
    name: 'Bruner Hall of Science',
    coords: [40.7001, -99.0825],
    description: 'Home to Biology, Chemistry, Physics, and Mathematics departments.',
    image: '/images/bruner.jpg',
  },
  {
    id: 2,
    name: 'Student Union',
    coords: [40.6997, -99.0815],
    description: 'The heart of campus life with dining, lounges, and student services.',
  },
  {
    id: 3,
    name: 'Neff Hall',
    coords: [40.6993, -99.0820],
    description: 'Administrative offices and main university services.',
  },
  {
    id: 4,
    name: 'Otto Olsen Library',
    coords: [40.7005, -99.0810],
    description: 'Main library with study spaces, research resources, and technology labs.',
  },
  {
    id: 5,
    name: 'West Center',
    coords: [40.6990, -99.0830],
    description: 'Classrooms, computer labs, and academic support services.',
  },
  {
    id: 6,
    name: 'Health & Sports Center',
    coords: [40.7010, -99.0835],
    description: 'Fitness center, gymnasium, and recreational facilities.',
  },
  {
    id: 7,
    name: 'Copeland Hall',
    coords: [40.6985, -99.0810],
    description: 'College of Business & Technology programs and offices.',
  },
  {
    id: 8,
    name: 'Memorial Stadium',
    coords: [40.7015, -99.0800],
    description: 'Home of the Lopers football team and campus events.',
  },
  {
    id: 9,
    name: 'Armstrong Hall',
    coords: [40.6980, -99.0825],
    description: 'Residence hall with modern amenities and community spaces.',
  },
  {
    id: 10,
    name: 'Casey Commons',
    coords: [40.6995, -99.0805],
    description: 'Dining facility and gathering space for students.',
  },
];

const CampusMap = () => {
  const [selectedBuilding, setSelectedBuilding] = useState(null);

  return (
    <div className="h-[600px] w-full rounded-xl overflow-hidden shadow-lg border-2 border-unk-blue">
      <MapContainer
        center={[40.6994, -99.0817]}
        zoom={16}
        scrollWheelZoom={true}
        className="h-full w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {buildings.map((building) => (
          <Marker
            key={building.id}
            position={building.coords}
            icon={createCustomIcon()}
            eventHandlers={{
              click: () => setSelectedBuilding(building),
            }}
          >
            <Popup>
              <div className="p-2 min-w-[200px]">
                <h3 className="font-bold text-unk-blue text-lg mb-1">{building.name}</h3>
                <p className="text-sm text-gray-600">{building.description}</p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default CampusMap;