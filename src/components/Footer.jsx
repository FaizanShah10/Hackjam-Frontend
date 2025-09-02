import React from "react";

export default function Footer() {
  return (
    <footer className="bg-[#CFE0F3] py-12 px-8 text-center md:text-left">
      <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto text-[#2F5E93]">
        <div>
          <h3 className="font-bold mb-3">Features</h3>
          <ul className="space-y-2 text-sm">
            <li>Overview</li>
            <li>Live Polling</li>
            <li>Word Cloud</li>
            <li>Quiz & Survey</li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold mb-3">Resources</h3>
          <ul className="space-y-2 text-sm">
            <li>Blog</li>
            <li>Education</li>
            <li>Webinars</li>
            <li>Templates</li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold mb-3">Details</h3>
          <ul className="space-y-2 text-sm">
            <li>Legal</li>
            <li>Policies</li>
            <li>Help Center</li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold mb-3">About Us</h3>
          <ul className="space-y-2 text-sm">
            <li>The Team</li>
            <li>Jobs</li>
            <li>Culture</li>
            <li>Investors</li>
          </ul>
        </div>
      </div>
      <p className="text-center mt-10 text-sm text-slate-600">
        © 2025 Fusion
      </p>
    </footer>
  );
}
