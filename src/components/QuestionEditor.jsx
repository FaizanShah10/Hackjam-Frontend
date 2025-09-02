import React, { useState } from "react";

export default function QuestionEditor({ onAdd }){
  const [type, setType] = useState("multiple_choice");
  const [prompt, setPrompt] = useState("");
  const [options, setOptions] = useState(["Option A","Option B"]);

  const addOption = ()=> setOptions([...options, `Option ${String.fromCharCode(65+options.length)}`]);
  const updateOption = (i, v)=> setOptions(options.map((o,idx)=>idx===i?v:o));

  const addQuestion = ()=>{
    if(!prompt.trim()) return;
    onAdd?.({ id:crypto.randomUUID(), type, prompt, options: type==="multiple_choice"? options.filter(Boolean):[], required:true });
    setPrompt(""); setOptions(["Option A","Option B"]);
  };

  return (
    <div className="card p-4 space-y-3">
      <div className="flex flex-col md:flex-row gap-3">
        <input className="input" placeholder="Question prompt…" value={prompt} onChange={e=>setPrompt(e.target.value)} />
        <select className="input md:w-56" value={type} onChange={e=>setType(e.target.value)}>
          <option value="multiple_choice">Multiple choice</option>
          <option value="open_text">Open text</option>
          <option value="rating">Rating (1–5)</option>
        </select>
      </div>

      {type==="multiple_choice" && (
        <div className="space-y-2">
          {options.map((opt,i)=>(
            <input key={i} className="input" value={opt} onChange={e=>updateOption(i,e.target.value)} />
          ))}
          <button className="btn-primary" onClick={addOption}>Add option</button>
        </div>
      )}

      <div className="flex justify-end">
        <button className="btn-primary" onClick={addQuestion}>Add question</button>
      </div>
    </div>
  );
}
