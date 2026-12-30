import { Edit } from "lucide-react";
import Image from "next/image";

export default function EmployerProfile() {
  return (
    <div className="text-white">
      <div className="flex flex-col md:flex-row items-center md:items-start gap-6 bg-white/10 rounded-xl p-6 border border-white/15">
        <div className="w-32 h-32 md:w-36 md:h-36 rounded-full overflow-hidden bg-gradient-to-b from-gray-300 to-gray-400 flex-shrink-0 border-2 border-white/40">
          <Image
            src="/placeholder-user.jpg"
            alt="Robert Jane profile avatar"
            width={144}
            height={144}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex-1 text-center md:text-left">
          <div className="flex justify-center md:justify-between items-center gap-3">
            <h1 className="text-3xl font-bold mb-1">Robert Jane</h1>
            <button
              type="button"
              aria-label="Edit profile"
              className="text-white/80 hover:text-white transition-colors"
            >
              <Edit className="w-5 h-5" />
            </button>
          </div>

          <h2 className="text-xl text-blue-100 mb-3">Amazon</h2>

          <div className="space-y-1.5 text-sm sm:text-base">
            <p>
              <span className="font-semibold text-blue-100">Department: </span>
              Human Resources
            </p>
            <p>
              <span className="font-semibold text-blue-100">Contact No: </span>
              6380101407
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
