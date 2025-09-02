import React from "react";
import { FiShield, FiUsers, FiBarChart2, FiSettings } from "react-icons/fi";

export default function Enterprise() {
  return (
    <section className="max-w-7xl mb-10 mx-auto bg-[#BFD6F1] py-20 px-8 text-center md:text-left flex flex-col md:flex-row items-center gap-12 rounded-[28px]">
      <div className="max-w-lg">
        <h2 className="text-4xl font-regular text-[#2F5E93]">
          PollFusion: Where Participation Meets Innovation
        </h2>
        <p className="mt-4 text-slate-700">
          PollFusion brings people together through real-time interaction. 
  Run live polls, collect instant feedback, and visualize insights 
  with powerful dashboards — making every session engaging, 
  collaborative, and data-driven.
        </p>
        <ul className="mt-6 space-y-3 text-slate-700">
          <li className="flex items-center gap-3">
            <FiShield className="text-[#2F5E93] text-xl" />
            Secure & reliable voting system
          </li>
          <li className="flex items-center gap-3">
            <FiUsers className="text-[#2F5E93] text-xl" />
            Centralized team & participant management
          </li>
          <li className="flex items-center gap-3">
            <FiBarChart2 className="text-[#2F5E93] text-xl" />
            Real-time results & performance analytics
          </li>
          <li className="flex items-center gap-3">
            <FiSettings className="text-[#2F5E93] text-xl" />
            Customizable dashboard for admins & creators
          </li>
        </ul>
        <button className="mt-8 bg-[#2F5E93] text-white px-6 py-3 rounded-lg shadow hover:bg-[#225187] transition">
          Learn more about our Hackathon Platform
        </button>
      </div>
    </section>
  );
}
