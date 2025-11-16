import React from 'react';
import { Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-6">
        <div className="border-t border-gray-800 pt-8">
          {/* Desktop Layout */}
          <div className="hidden md:flex flex-col md:flex-row justify-between items-center">
            <div className="text-2xl font-bold gradient-text mb-4 md:mb-0">
              JODIMODESIGN
            </div>
            
            <div className="flex items-center space-x-2 text-gray-400">
              <span>Made with</span>
              <Heart size={16} className="text-red-500 fill-current" />
              <span>by JodimoDesign • © 2025 All rights reserved</span>
            </div>
          </div>

          {/* Mobile Layout */}
          <div className="md:hidden text-center space-y-6">
            <div className="text-2xl font-bold gradient-text">
              JODIMODESIGN
            </div>
            
            <div className="flex flex-col items-center space-y-3 text-gray-400">
              <div className="flex items-center space-x-2">
                <span>Made with</span>
                <Heart size={16} className="text-red-500 fill-current" />
                <span>by JodimoDesign</span>
              </div>
              <div className="text-sm">
                © 2025 All rights reserved
              </div>
            </div>
          </div>
          
          <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400">
            <p className="text-sm md:text-base">Crafting digital experiences that inspire and engage</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;