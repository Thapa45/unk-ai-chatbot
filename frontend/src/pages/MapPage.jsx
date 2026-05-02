import CampusMap from '../components/Map/CampusMap';

const MapPage = () => {
  return (
    <div className="py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-unk-blue mb-4">Campus Map</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore our beautiful campus. Click on any building marker to learn more about facilities and services.
          </p>
        </div>
        
        <CampusMap />
        
        <div className="mt-8 bg-white p-6 rounded-2xl shadow-lg">
          <h2 className="text-2xl font-bold text-unk-blue mb-4">Campus Information</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Parking</h3>
              <p className="text-gray-600">Visitor parking is available in lots V1-V3 near the Student Union. Daily permits cost $5 and can be purchased at the Public Safety office.</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Accessibility</h3>
              <p className="text-gray-600">All buildings are ADA accessible. Accessible parking spaces are available throughout campus. Contact Disability Services for assistance.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapPage;