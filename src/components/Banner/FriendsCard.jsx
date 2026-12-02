
import FriendCard from "./FriendCard";

const FriendsCard = async () => {

  const res = await fetch("http://localhost:3000/data.json");

  const friends = await res.json();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

      {friends.map((friend) => (
        <FriendCard
          key={friend.id}
          friend={friend}
        />
      ))}

    </div>
  );
};

export default FriendsCard;
