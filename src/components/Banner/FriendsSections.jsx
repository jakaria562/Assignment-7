
import React from 'react';

const FriendsSections = () => {
    return (
        <div>
              <section className="bg-slate-50 px-5 sm:px-8 lg:px-10 pt-4 pb-15">

      <div className="max-w-5xl mx-auto text-center">

        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
          Friends to keep close in your life
        </h1>
        <p className="max-w-lg mx-auto mt-3 text-sm text-gray-500 leading-relaxed">
          Your personal shelf of meaningful connections. Browse, tend,
          and nurture the relationships that matter most.
        </p>
        <div className="mt-6">
          <div
          
            className="inline-flex items-center gap-2 bg-emerald-800
            hover:bg-emerald-900 text-white text-sm font-medium
            px-5 py-3 rounded-md transition duration-300"
          >
            <span className="text-lg">+</span>
            Add a Friend
          </div>
        </div>
        <div className="w-7 h-0.5 bg-pink-400 mx-auto mt-7">
        </div> 
        {/* Card section */}
         <div className="grid pt-10 grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5 ">

   
      <div className="bg-white border border-gray-100 rounded-lg shadow-sm p-8 text-center">
        <h2 className="text-2xl font-bold text-emerald-900">10</h2>
        <p className="text-sm text-gray-500 mt-1">Total Friends</p>
      </div>
      <div className="bg-white border border-gray-100 rounded-lg shadow-sm p-8 text-center">
        <h2 className="text-2xl font-bold text-emerald-900">3</h2>
        <p className="text-sm text-gray-500 mt-1">On Track</p>
      </div>
      <div className="bg-white border border-gray-100 rounded-lg shadow-sm p-8 text-center">
        <h2 className="text-2xl font-bold text-emerald-900">6</h2>
        <p className="text-sm text-gray-500 mt-1">Need Attention</p>
      </div>

      <div className="bg-white border border-gray-100 rounded-lg shadow-sm p-8 text-center">
        <h2 className="text-2xl font-bold text-emerald-900">12</h2>
        <p className="text-sm text-gray-500 mt-1">Interactions This Month</p>
      </div>

    </div> 
      </div>
      
    </section>
        </div>
    );
};

export default FriendsSections;