"use client";

import { useParams } from "next/navigation";
import friends from "../../../../public/data.json";
import FriendDetails from "@/components/friendsDetails/FriendDetails";

const FriendsDetails = () => {
  const { id } = useParams();

  const friend = friends.find(
    (item) => item.id === Number(id)
  );

  if (!friend) {
    return <h1>Friend not found!</h1>;
  }

  return <FriendDetails friend={friend} />;
};

export default FriendsDetails;