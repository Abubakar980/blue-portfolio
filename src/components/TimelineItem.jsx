import { Briefcase, GraduationCap } from "lucide-react";

const TimelineItem = ({ title, company, year, desc, side, type }) => {
  const icon =
    type === "edu" ? <GraduationCap className="w-5 h-5 inline mr-1" /> : <Briefcase className="w-5 h-5 inline mr-1" />;

  return (
    <div className="relative w-full flex items-center my-8">
      {side === "left" && (
        <div className="w-1/2 pr-8 text-right">
          <div className="inline-block bg-blue-500 text-white px-4 py-2 rounded-lg shadow-lg">
            <h3 className="font-bold">{icon} {title}</h3>
            <span className="text-gray-300 text-sm">{company}</span>
            <p className="text-gray-200 text-sm mt-1">{desc}</p>
            <span className="text-blue-200 text-xs">{year}</span>
          </div>
        </div>
      )}

      {/* Center dot */}
      <div className="w-8 flex justify-center relative z-10">
        <div className="absolute left-1/2 -translate-x-1/2 w-2 h-2 bg-blue-500 rounded-full"></div>
      </div>

      {side === "right" && (
        <div className="w-1/2 pl-8 text-left">
          <div className="inline-block bg-blue-500 text-white px-4 py-2 rounded-lg shadow-lg">
            <h3 className="font-bold">{icon} {title}</h3>
            <span className="text-gray-300 text-sm">{company}</span>
            <p className="text-gray-200 text-sm mt-1">{desc}</p>
            <span className="text-blue-200 text-xs">{year}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default TimelineItem;
