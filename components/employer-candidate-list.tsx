"use client";

import { useState } from "react";
import { Search, MapPin, Download } from "lucide-react";
import { useAppModals } from "@/components/app-modals-provider";

const CANDIDATES = [
  {
    id: 1,
    name: "K. Pradeep Kishor",
    initial: "P",
    company: "SkillKwiz",
    skills: ["C#", "Java", "SQL"],
    percentile: 85,
    location: "Bangalore",
    color: "bg-green-600",
  },
  {
    id: 2,
    name: "Manoj",
    initial: "M",
    company: "SkillKwiz",
    skills: ["C#", "Java", "SQL"],
    percentile: 88,
    location: "Bangalore",
    color: "bg-yellow-600",
  },
  {
    id: 3,
    name: "Kasiro",
    initial: "K",
    company: "SkillKwiz",
    skills: ["C#", "Java", "SQL"],
    percentile: 82,
    location: "Bangalore",
    color: "bg-teal-600",
  },
  {
    id: 4,
    name: "Ravi",
    initial: "R",
    company: "SkillKwiz",
    skills: ["C#", "Java", "SQL"],
    percentile: 90,
    location: "Bangalore",
    color: "bg-blue-800",
  },
];

export default function EmployerCandidateList() {
  const [selectedGender, setSelectedGender] = useState<
    "male" | "female" | "both"
  >("both");
  const [selectedSkills, setSelectedSkills] = useState<string[]>(["C#"]);
  const [searchQuery, setSearchQuery] = useState("");
  const [locationQuery, setLocationQuery] = useState("");
  const { triggerDownload } = useAppModals();

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const clearFilters = () => {
    setSearchQuery("");
    setLocationQuery("");
    setSelectedSkills([]);
    setSelectedGender("both");
  };

  const filteredCandidates = CANDIDATES.filter((c) => {
    const q = searchQuery.trim().toLowerCase();
    const loc = locationQuery.trim().toLowerCase();
    const matchQuery =
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.skills.some((s) => s.toLowerCase().includes(q));
    const matchLoc = !loc || c.location.toLowerCase().includes(loc);
    const matchSkill =
      selectedSkills.length === 0 ||
      c.skills.some((s) => selectedSkills.includes(s));
    return matchQuery && matchLoc && matchSkill;
  });

  return (
    <div className="text-white">
      {/* Responsive Search Bar */}
      <div className="bg-[#1a2b4a] rounded-2xl overflow-hidden mb-6 p-2">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
          <div className="flex items-center px-3 py-2 border-b md:border-b-0 md:border-r border-white/15">
            <Search className="w-4 h-4 mr-2 text-blue-200 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Name or Skill"
              className="bg-transparent w-full text-sm focus:outline-none text-white placeholder-blue-200/70"
            />
          </div>
          <div className="flex items-center px-3 py-2 border-b md:border-b-0 md:border-r border-white/15">
            <MapPin className="w-4 h-4 mr-2 text-blue-200 shrink-0" />
            <input
              type="text"
              value={locationQuery}
              onChange={(e) => setLocationQuery(e.target.value)}
              placeholder="Location"
              className="bg-transparent w-full text-sm focus:outline-none text-white placeholder-blue-200/70"
            />
          </div>
          <div className="flex items-center px-3 py-2 border-b md:border-b-0 md:border-r border-white/15">
            <select
              aria-label="Job Family"
              className="w-full bg-transparent text-sm focus:outline-none text-white"
            >
              <option value="" className="text-slate-900">
                Job Family
              </option>
              <option value="software" className="text-slate-900">
                Software Development
              </option>
              <option value="data" className="text-slate-900">
                Data Science
              </option>
              <option value="design" className="text-slate-900">
                Design
              </option>
            </select>
          </div>
          <div className="flex items-center justify-end gap-3 px-3 py-1.5">
            <button
              type="button"
              onClick={clearFilters}
              className="min-h-[44px] px-2 text-sm text-blue-200 hover:text-white"
            >
              Clear
            </button>
            <button
              type="button"
              className="min-h-[44px] bg-[#00bcd4] text-[#051b38] font-semibold text-sm px-5 py-2 rounded-full hover:bg-[#48caed] transition-colors"
            >
              Search
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Filter Section */}
        <div className="md:col-span-1">
          <div className="bg-[#1a2b4a]/80 rounded-xl overflow-hidden border border-white/10">
            <div className="bg-[#00418d] px-4 py-3 text-base font-semibold">
              Filter
            </div>

            <div className="p-4 border-b border-white/10">
              <h3 className="text-sm font-semibold mb-2.5 text-blue-100">
                Gender
              </h3>
              <div className="space-y-2 text-sm">
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={
                      selectedGender === "male" || selectedGender === "both"
                    }
                    onChange={() =>
                      setSelectedGender((prev) =>
                        prev === "female" ? "both" : prev === "both" ? "female" : "male"
                      )
                    }
                    className="w-4 h-4 mr-2"
                  />
                  Male
                </label>
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={
                      selectedGender === "female" || selectedGender === "both"
                    }
                    onChange={() =>
                      setSelectedGender((prev) =>
                        prev === "male" ? "both" : prev === "both" ? "male" : "female"
                      )
                    }
                    className="w-4 h-4 mr-2"
                  />
                  Female
                </label>
              </div>
            </div>

            <div className="p-4">
              <h3 className="text-sm font-semibold mb-2.5 text-blue-100">
                Skills
              </h3>
              <div className="space-y-2 text-sm">
                {["C#", "Java", "SQL", "Python"].map((skill) => (
                  <label key={skill} className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedSkills.includes(skill)}
                      onChange={() => toggleSkill(skill)}
                      className="w-4 h-4 mr-2"
                    />
                    {skill}
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Candidate List */}
        <div className="md:col-span-3 space-y-4">
          {filteredCandidates.map((candidate) => (
            <div
              key={candidate.id}
              className="bg-[#1a2b4a]/75 border border-white/10 rounded-xl p-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center min-w-0">
                  <div
                    className={`w-12 h-12 rounded-full ${candidate.color} flex items-center justify-center text-white text-xl font-bold mr-3 sm:mr-4 shrink-0`}
                  >
                    {candidate.initial}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-lg font-semibold break-words">{candidate.name}</h3>
                    <p className="text-xs text-blue-200">{candidate.company}</p>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-xs sm:text-sm text-blue-50">
                      <span>Skills: {candidate.skills.join(", ")}</span>
                      <span className="hidden sm:inline text-white/30">|</span>
                      <span>Percentile: {candidate.percentile}</span>
                      <span className="hidden sm:inline text-white/30">|</span>
                      <span className="inline-flex items-center">
                        <MapPin className="w-3.5 h-3.5 mr-1" />
                        {candidate.location}
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    triggerDownload("report", `${candidate.name} Skill Report`)
                  }
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] w-full sm:w-auto bg-[#00bcd4] hover:bg-[#48caed] text-[#051b38] font-semibold text-sm px-4 py-2.5 rounded-lg transition-colors shrink-0"
                >
                  <Download className="w-4 h-4" />
                  View Report
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
