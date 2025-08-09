import React from "react";
import { MapPin, Users, DollarSign, Bookmark } from "lucide-react";

interface JobCardProps {
  company: string;
  title: string;
  type: string;
  experience: string;
  mode: string;
  salary: string;
  location: string;
  applicants: number;
  posted: string;
  logo: string;
}

const JobCard: React.FC<JobCardProps> = ({
  company,
  title,
  type,
  experience,
  mode,
  salary,
  location,
  applicants,
  posted,
  logo,
}) => {
  return (
    <div className="border border-purple-400 rounded-xl p-4 w-full max-w-md shadow-sm hover:shadow-md transition relative bg-white">
      {/* Bookmark Icon */}
      <button className="absolute top-3 right-3 text-gray-400 hover:text-purple-500">
        <Bookmark size={18} />
      </button>

      {/* Company & Job */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 flex items-center justify-center bg-purple-100 rounded-full">
          <img src={logo} alt={company} className="w-6 h-6 object-contain" />
        </div>
        <div>
          <p className="text-sm text-gray-500">{company}</p>
          <h2 className="text-lg font-semibold">{title}</h2>
        </div>
      </div>

      {/* Tags */}
      <div className="flex gap-2 mt-3">
        <span className="text-purple-500 text-sm bg-purple-50 px-3 py-1 rounded-full">
          {type}
        </span>
        <span className="text-purple-500 text-sm bg-purple-50 px-3 py-1 rounded-full">
          {experience}
        </span>
        <span className="text-purple-500 text-sm bg-purple-50 px-3 py-1 rounded-full">
          {mode}
        </span>
      </div>

      {/* Body */}
      <div className="mt-4 space-y-2 text-sm text-gray-600">
        <div className="flex items-center gap-2">
          <DollarSign size={16} className="text-purple-500" />
          <span>{salary}</span>
        </div>
        <div className="flex items-center gap-2">
          <MapPin size={16} className="text-red-500" />
          <span>{location}</span>
        </div>
        <div className="flex items-center gap-2">
          <Users size={16} className="text-green-500" />
          <span>{applicants} Applicants</span>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-4 flex justify-between items-center">
        <button className="text-purple-600 font-medium hover:underline">
          Apply Now
        </button>
        <span className="text-xs text-gray-400">{posted}</span>
      </div>
    </div>
  );
};

export default JobCard;
