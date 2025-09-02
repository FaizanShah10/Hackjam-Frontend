export const getToken = () => localStorage.getItem("auth_token");
export const getRole  = () => localStorage.getItem("auth_role");
export const isAuthed = () => Boolean(getToken());