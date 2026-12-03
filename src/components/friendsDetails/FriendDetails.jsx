
"use client";

import Image from "next/image";
import { toast, ToastContainer } from "react-toastify";

import call from "../../assets/call.png";
import text from "../../assets/text.png";
import video from "../../assets/video.png";

const FriendDetails = ({ friend }) => {

  if (!friend) {
    return (
      <p className="text-center py-10">
        Friend not found!
      </p>
    );
  }

  const statusColor =
    friend.status === "overdue"
      ? "bg-red-500"
      : friend.status === "almost-due"
      ? "bg-amber-400"
      : "bg-emerald-700";

  const formattedDate = new Date(
    friend.next_due_date + "T00:00:00"
  ).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });


  const handleCheckIn = (type) => {

    const newEntry = {
      id: `${Date.now()}-${Math.random()}`,
      friendId: friend.id,
      type: type,
      title: `${type} with ${friend.name}`,
      date: new Date().toISOString(),
    };

    const oldEntries = JSON.parse(
      localStorage.getItem("timelineEntries") || "[]"
    );

    const updatedEntries = [
      newEntry,
      ...oldEntries,
    ];

    localStorage.setItem(
      "timelineEntries",
      JSON.stringify(updatedEntries)
    );

    window.dispatchEvent(
      new Event("timelineUpdated")
    );

    toast.success(
      `${type} with ${friend.name} added successfully!`
    );

  };


  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8">

      <ToastContainer
        position="top-center"
        autoClose={2500}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme="colored"
      />

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-[180px_1fr] gap-3">

        <div className="space-y-2">

          <div className="bg-white border border-gray-100 rounded-lg shadow-sm p-4 text-center">

            <Image
              src={friend.picture}
              alt={friend.name}
              width={64}
              height={64}
              unoptimized
              className="w-16 h-16 rounded-full object-cover mx-auto"
            />

            <h2 className="text-sm font-semibold text-gray-800 mt-2">
              {friend.name}
            </h2>

            <span
              className={`inline-block mt-2 text-[10px] text-white px-3 py-1 rounded-full ${statusColor}`}
            >
              {friend.status === "almost-due"
                ? "Almost Due"
                : friend.status === "on-track"
                ? "On Track"
                : "Overdue"}
            </span>

            <div className="flex justify-center gap-1 mt-2">

              {friend.tags.map((tag, index) => (
                <span
                  key={index}
                  className="text-[10px] px-2 py-1 rounded-full bg-emerald-100 text-emerald-800"
                >
                  {tag.toUpperCase()}
                </span>
              ))}

            </div>

            <p className="text-[10px] text-gray-400 mt-2">
              {friend.email}
            </p>

          </div>


          <button className="w-full bg-white border border-gray-100 shadow-sm rounded-md py-2 text-xs hover:bg-gray-100">
            ◷ &nbsp; Snooze 2 Weeks
          </button>

          <button className="w-full bg-white border border-gray-100 shadow-sm rounded-md py-2 text-xs hover:bg-gray-100">
            ▣ &nbsp; Archive
          </button>

          <button className="w-full bg-white border border-gray-100 shadow-sm rounded-md py-2 text-xs text-red-500 hover:bg-red-50">
            ♜ &nbsp; Delete
          </button>

        </div>


        <div className="space-y-3">

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">

            <div className="bg-white border border-gray-100 rounded-lg shadow-sm p-4 text-center">

              <h2 className="text-2xl font-bold text-emerald-900">
                {friend.days_since_contact}
              </h2>

              <p className="text-xs text-gray-500 mt-1">
                Days Since Contact
              </p>

            </div>


            <div className="bg-white border border-gray-100 rounded-lg shadow-sm p-4 text-center">

              <h2 className="text-2xl font-bold text-emerald-900">
                {friend.goal}
              </h2>

              <p className="text-xs text-gray-500 mt-1">
                Goal (Days)
              </p>

            </div>


            <div className="bg-white border border-gray-100 rounded-lg shadow-sm p-4 text-center">

              <h2 className="text-lg font-bold text-gray-700">
                {formattedDate}
              </h2>

              <p className="text-xs text-gray-500 mt-1">
                Next Due
              </p>

            </div>

          </div>


          <div className="bg-white border border-gray-100 rounded-lg shadow-sm p-4">

            <div className="flex justify-between items-center">

              <h3 className="text-sm font-semibold text-gray-800">
                Relationship Goal
              </h3>

              <button className="text-xs text-gray-500 hover:text-emerald-800">
                Edit
              </button>

            </div>

            <p className="text-xs text-gray-600 mt-3">
              Connect every{" "}

              <span className="font-bold text-gray-800">
                {friend.goal} days
              </span>
            </p>

          </div>


          <div className="bg-white border border-gray-100 rounded-lg shadow-sm p-4">

            <h3 className="text-sm font-semibold text-gray-800 mb-3">
              Quick Check-In
            </h3>

            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => handleCheckIn("Call")}
                className="bg-slate-50 border border-gray-200 rounded-md py-4 hover:bg-emerald-50 transition"
              >

                <Image
                  src={call}
                  alt="Call"
                  width={28}
                  height={28}
                  className="object-contain mx-auto"
                />

                <p className="text-xs mt-1">
                  Call
                </p>

              </button>


              <button
                onClick={() => handleCheckIn("Text")}
                className="bg-slate-50 border border-gray-200 rounded-md py-4 hover:bg-emerald-50 transition"
              >

                <Image
                  src={text}
                  alt="Text"
                  width={28}
                  height={28}
                  className="object-contain mx-auto"
                />

                <p className="text-xs mt-1">
                  Text
                </p>

              </button>


              <button
                onClick={() => handleCheckIn("Video")}
                className="bg-slate-50 border border-gray-200 rounded-md py-4 hover:bg-emerald-50 transition"
              >

                <Image
                  src={video}
                  alt="Video"
                  width={28}
                  height={28}
                  className="object-contain mx-auto"
                />

                <p className="text-xs mt-1">
                  Video
                </p>

              </button>

            </div>

          </div>

        </div>

      </div>

    </main>
  );
};

export default FriendDetails;
