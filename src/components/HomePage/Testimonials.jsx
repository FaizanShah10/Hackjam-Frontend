import React from "react";

const testimonials = [
  {
    quote:
      '“I now use Mentimeter each month at my team meetings to take a pulse check, it’s easy to setup, fun to use, and very informative!”',
    author: "Carl Powell, Head of Delivery, Sky",
  },
  {
    quote:
      '“It’s very helpful to make classes interactive and motivating!”',
    author:
      "Sandra Elizabeth Cobián Pozos, Teacher, Universidad de Guadalajara",
  },
  {
    quote:
      '“Mentimeter helps to facilitate student-centered learning and create a fascinating environment for active learning.”',
    author: "Bamidele Victor Ayodele, Lecturer, Universiti Teknologi PETRONAS",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 px-8 bg-[#EEF3FA]">
      <h2 className="text-3xl font-bold text-center text-[#2F5E93] mb-12">
        What our users say
      </h2>
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {testimonials.map((t, i) => (
          <div key={i} className="bg-white shadow p-6 rounded-xl">
            <p className="text-slate-700 italic"> {t.quote} </p>
            <p className="mt-4 text-sm font-semibold text-[#2F5E93]">
              {t.author}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
