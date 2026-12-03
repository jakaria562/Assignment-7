
import FriendCard from '@/components/Banner/FriendCard';
import React from 'react';

const FriendsPage =async () => {
    const res = await fetch("http://localhost:3000/data.json",{cache:"no-store"});

  const friends = await res.json();
    return (
        <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

      {friends.map((friend) => (
        <FriendCard
          key={friend.id}
          friend={friend}
        />
      ))}

    </div>
        </div>
    );
};

export default FriendsPage;