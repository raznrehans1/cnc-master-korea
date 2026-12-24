// Pure calculations. Inputs are user-supplied, not recommended operating settings.
export function positive(value, name) {
  const n = typeof value === 'number' ? value : Number(value);
  if (value === '' || value === null || !Number.isFinite(n) || n <= 0) throw new Error(name);
  return n;
}
function finite(value) { if (!Number.isFinite(value) || value <= 0) throw new Error('range'); return value; }
export function spindle(vc, diameter) { return finite(1000 * positive(vc,'vc') / (Math.PI * positive(diameter,'diameter'))); }
export function millingFeed(rpm, fz, teeth) {
  const z=positive(teeth,'teeth'); if(!Number.isInteger(z)) throw new Error('teeth');
  return finite(positive(rpm,'rpm') * positive(fz,'fz') * z);
}
export function revFeed(rpm, feed) { return finite(positive(rpm,'rpm') * positive(feed,'fpr')); }
export function cutTime(length, feed, quantity=1) {
  const q=positive(quantity,'quantity'); if(!Number.isInteger(q)) throw new Error('quantity');
  return finite(positive(length,'length') * q * 60 / positive(feed,'feed'));
}
export function convert(value, direction) {
  const n=positive(value,'value');
  if(direction!=='in-mm'&&direction!=='mm-in')throw new Error('direction');
  return finite(direction==='in-mm'?n*25.4:n/25.4);
}
export function compute(type, v) {
  if(type==='convert') return [{key:'converted',value:convert(v.value,v.direction),unit:v.direction==='in-mm'?'mm':'in'}];
  if(type==='time') return [{key:'timeResult',value:cutTime(v.length,v.feed,v.quantity),unit:'s'}];
  if(type==='tapping')return [{key:'feedResult',value:revFeed(v.rpm,v.pitch),unit:'mm/min'}];
  if(!['milling','turning','drilling'].includes(type))throw new Error('tool');
  const rpm=spindle(v.vc,v.diameter), feed=type==='milling'?millingFeed(rpm,v.fz,v.teeth):revFeed(rpm,v.fpr);
  const results=[{key:'rpmResult',value:rpm,unit:'RPM'},{key:'feedResult',value:feed,unit:'mm/min'}];
  if(type==='drilling'&&v.length!==''&&v.length!=null)results.push({key:'timeResult',value:cutTime(v.length,feed,v.quantity),unit:'s'});
  return results;
}
