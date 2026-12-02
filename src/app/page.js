import FriendsCard from "@/components/Banner/FriendsCard";
import FriendsSections from "@/components/Banner/FriendsSections";
import { Suspense } from "react";
import FriendsPage from "./friends/page";



export default function Home() {
  return (
   <div>
     <FriendsSections/>
     
      <main className="max-w-6xl mx-auto sm:px-8 lg:px-10 pt-3 pb-5">

      <h2 className= " text-xl font-bold mb-5">
      Your Friends
      </h2>

     <Suspense fallback={<h1> <div className="flex justify-center items-center py-10">
      <div className="w-10 h-10 border-4 border-gray-300 border-t-emerald-800 rounded-full animate-spin"></div>
    </div></h1>}>
     <FriendsPage/>
     </Suspense>

    </main>
   </div>
  );
}
