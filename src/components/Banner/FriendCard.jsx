import Image from "next/image";
import Link from "next/link";

const FriendCard = ({ friend }) => {
  const {id}=friend;
  return (
     <Link href={`/friends/${id}`}>
    <div className="bg-white border border-gray-100 rounded-lg shadow-sm p-3 text-center">

      <Image
      width={500}
      height={500}
        src={friend.picture}
        alt={friend.name}
        className="w-16 h-16 rounded-full object-cover mx-auto"
      />

      <h2 className="text-sm font-semibold mt-2 text-gray-800">
        {friend.name}
      </h2>

      <p className="text-xs text-gray-500 mt-1">
        {friend.days_since_contact}d ago
      </p>

      <div className="flex justify-center gap-1 mt-2 flex-wrap">
        {friend.tags.map((tag, index) => (
          <span
            key={index}
            className="bg-green-100 text-green-800 text-[10px] px-2 py-1 rounded-full"
          >
            {tag.toUpperCase()}
          </span>
        ))}
      </div>

      <div className="mt-2">
        <span
          className={`text-[10px] text-white px-2 py-1 rounded-full ${
            friend.status === "overdue"
              ? "bg-red-500"
              : friend.status === "almost-due"
              ? "bg-amber-400"
              : "bg-emerald-800"
          }`}
        >
          {friend.status === "almost-due"
            ? "Almost Due"
            : friend.status === "on-track"
            ? "On-Track"
            : "Overdue"}
        </span>
      </div>

    </div>
     </Link>
  );
};

export default FriendCard;
