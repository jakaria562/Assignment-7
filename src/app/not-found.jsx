
import Link from "next/link";
import { FaUsers } from "react-icons/fa";

const NotFound = () => {
  return (
    <section className="min-h-[70vh] flex items-center justify-center bg-[#F8FAF9] px-5">
      <div className="text-center max-w-md">

        <div className="w-20 h-20 mx-auto rounded-full bg-[#E5F0EB] flex items-center justify-center mb-6">
  <FaUsers className="text-4xl text-[#204F40]" />
</div>

        <h1 className="text-7xl font-bold text-[#204F40]">
          404
        </h1>

        <h2 className="text-2xl font-bold text-gray-800 mt-4">
          Page Not Found
        </h2>

        <p className="text-gray-500 text-sm leading-6 mt-3">
           The page you are looking for is unavailable.
            It may have been moved or no longer exists.
        </p>

        <Link
          href="/"
          className="inline-block mt-7 bg-[#204F40] text-white px-7 py-3 rounded-lg text-sm font-medium hover:bg-[#163B30] transition"
        >
          Back to Home
        </Link>

      </div>
    </section>
  );
};

export default NotFound;
