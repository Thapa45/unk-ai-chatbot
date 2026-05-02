import { MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-unk-dark text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* University Info */}
          <div>
            <h3 className="text-unk-gold font-bold text-xl mb-4">UNK</h3>
            <p className="text-gray-400 mb-4">
              Where the World Comes to Learn. Affordable education with limitless opportunities.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="/about" className="hover:text-unk-gold transition-colors">About Us</a></li>
              <li><a href="/map" className="hover:text-unk-gold transition-colors">Campus Map</a></li>
              <li><a href="/contact" className="hover:text-unk-gold transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-start space-x-3">
                <MapPin size={20} className="text-unk-gold flex-shrink-0 mt-0.5" />
                <span>2504 9th Ave, Kearney, NE 68849</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={20} className="text-unk-gold flex-shrink-0" />
                <span>308-865-8441</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={20} className="text-unk-gold flex-shrink-0" />
                <span>info@unk.edu</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} University of Nebraska at Kearney. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;