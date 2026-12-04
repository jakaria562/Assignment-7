import FriendCard from "@/components/Banner/FriendCard";
import React, { Suspense } from "react";

const FriendsPage = async () => {
  const res = await fetch(
    "https://assignment-7-wheat-xi.vercel.app/data.json"
  );

  const friends = await res.json();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {friends.map((friend) => (
        <FriendCard key={friend.id} friend={friend} />
      ))}
    </div>
  );
};

const Page = () => {
  return (
    <Suspense
      fallback={
        <div className="flex justify-center py-10">
          <span className="loading loading-spinner loading-lg"></span>
        </div>
      }
    >
      <FriendsPage />
    </Suspense>
  );
};

export default Page;