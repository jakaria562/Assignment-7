import { Suspense } from "react";
import FriendsDetails from "./FriendsDetails";

const FriendsDetailsPage = () => {
  return (
    <Suspense
      fallback={
        <div className="flex justify-center items-center py-10">
          <div className="w-10 h-10 border-4 border-gray-300 border-t-emerald-800 rounded-full animate-spin"></div>
        </div>
      }
    >
      <FriendsDetails />
    </Suspense>
  );
};

export default FriendsDetailsPage;