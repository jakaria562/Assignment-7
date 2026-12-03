
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import call from "../../assets/call.png";
import text from "../../assets/text.png";
import video from "../../assets/video.png";

const TimelineClient = () => {

  
  const [entries, setEntries] = useState([]);

 
  const [filter, setFilter] = useState("All");



  const loadTimeline = () => {

    const savedEntries = JSON.parse(
      localStorage.getItem("timelineEntries") || "[]"
    );

    setEntries(savedEntries);
  };


  
  useEffect(() => {

    
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadTimeline();

    
    window.addEventListener(
      "timelineUpdated",
      loadTimeline
    );

 
    return () => {
      window.removeEventListener(
        "timelineUpdated",
        loadTimeline
      );
    };

  }, []);



  const filteredEntries =
    filter === "All"
      ? entries
      : entries.filter(
          (entry) => entry.type === filter
        );



  const getIcon = (type) => {

    if (type === "Call") {
      return call;
    }

    if (type === "Text") {
      return text;
    }

    if (type === "Video") {
      return video;
    }

    return call;
  };


  
  const formatDate = (date) => {

    return new Date(date).toLocaleDateString(
      "en-US",
      {
        month: "long",
        day: "numeric",
        year: "numeric",
      }
    );

  };


  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10">

      <div className="max-w-3xl mx-auto">

      
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          Timeline
        </h1>


       
        <div className="mb-5">

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="w-full max-w-xs bg-white border border-gray-200 rounded-md px-3 py-2 text-sm text-gray-600 outline-none focus:border-emerald-600"
          >

            <option value="All">
              Filter timeline
            </option>

            <option value="Call">
              Call
            </option>

            <option value="Text">
              Text
            </option>

            <option value="Video">
              Video
            </option>

          </select>

        </div>


     
        <div className="space-y-3">

          {filteredEntries.length > 0 ? (

            filteredEntries.map((entry) => (

              <div
                key={entry.id}
                className="bg-white rounded-lg shadow-sm border border-gray-100 px-4 py-4 flex items-center gap-3 hover:shadow-md transition"
              >

              
                <div className="w-8 h-8 flex items-center justify-center shrink-0">

                  <Image
                    src={getIcon(entry.type)}
                    alt={entry.type}
                    width={28}
                    height={28}
                    className="object-contain"
                  />

                </div>


               
                <div>

                  <h3 className="text-sm font-semibold text-gray-800">
                    {entry.title}
                  </h3>

                  <p className="text-xs text-gray-400 mt-1">
                    {formatDate(entry.date)}
                  </p>

                </div>

              </div>

            ))

          ) : (

            <div className="bg-white rounded-lg border border-gray-100 p-10 text-center">

              <p className="text-gray-400 text-sm">
                No timeline entries found.
              </p>

            </div>

          )}

        </div>

      </div>

    </main>
  );
};

export default TimelineClient;
