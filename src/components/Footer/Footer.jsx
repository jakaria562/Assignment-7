import Image from 'next/image';
import React from 'react';

import facebook from "../../assets/facebook.png";
import instagram from "../../assets/instagram.png";
import twitter from "../../assets/twitter.png";

const Footer = () => {
    return (
        <div>
              <footer className="bg-[#204F40] text-white px-5 pt-10 pb-5">

      <div className="max-w-6xl mx-auto text-center">
  <h1 className="text-3xl font-bold tracking-wide">
          KeenKeeper
        </h1>

        
        <p className="text-[11px] text-gray-300 mt-2 max-w-md mx-auto">
          Your personal shelf of meaningful connections.
          Browse, tend, and nurture the relationships that matter most.
        </p>

       
        <div className="mt-5">
          <p className="text-xl mb-3">Social Links</p>

          <div className="flex justify-center items-center gap-3">
  <Image
      src={facebook}
      alt="Facebook"
      width={28}
      height={28}
      className="object-contain"
    />

    <Image
      src={instagram}
      alt="Instagram"
      width={28}
      height={28}
      className="object-contain"
    />

    <Image
      src={twitter}
      alt="Twitter"
      width={28}
      height={28}
      className="object-contain"
    />

          </div>
        </div>

       
        <div className="border-t border-white/10 mt-8 pt-4 flex flex-col md:flex-row justify-between items-center gap-3 text-[10px] text-gray-300">

          <p>
            © 2026 KeenKeeper. All rights reserved.
          </p>

          <div className="flex gap-5">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white">Credits</a>
          </div>

        </div>

      </div>
    </footer>
        </div>
    );
};

export default Footer;