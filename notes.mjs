// Preserve the key and t/b/d fields used by CNC-Master.html.
export const STORAGE_KEY='cncmaster-notes';
export function readNotes(storage) {
  const raw=storage.getItem(STORAGE_KEY);if(raw==null)return [];
  const data=JSON.parse(raw);
  if(!Array.isArray(data)||data.some(n=>!n||typeof n!=='object'||typeof n.t!=='string'||typeof n.b!=='string'))throw new Error('Invalid saved notes');
  return data;
}
export function writeNotes(storage,notes){storage.setItem(STORAGE_KEY,JSON.stringify(notes))}
export function makeNote(title,body,type,machine,now=new Date()){
  const t=title.trim(),b=body.trim();if(!t||!b||t.length>120||b.length>6000)throw new Error('Invalid note');
  return {t,b,d:now.toISOString(),type,machine};
}
