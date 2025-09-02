/** Minimal local storage helpers to simulate BE */
const K = "creator.polls.v1";

export function listPolls(){
  const raw = localStorage.getItem(K);
  return raw ? JSON.parse(raw) : [];
}
export function savePoll(poll){
  const list = listPolls();
  const i = list.findIndex(p=>p.id===poll.id);
  if(i>=0) list[i]=poll; else list.unshift(poll);
  localStorage.setItem(K, JSON.stringify(list));
}
export function setStatus(pollId, status){
  const list = listPolls().map(p=>p.id===pollId? {...p, status}: p);
  localStorage.setItem(K, JSON.stringify(list));
}
