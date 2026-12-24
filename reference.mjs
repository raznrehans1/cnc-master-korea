// Educational summaries only; not a verified FANUC model-specific programming manual.
export const codes = [
 ['G00','all','Rapid positioning — verify clearance and path.'],
 ['G01','all','Linear interpolation at programmed feed.'],
 ['G02','all','Clockwise circular interpolation; plane and format depend on control.'],
 ['G03','all','Counterclockwise circular interpolation; plane and format depend on control.'],
 ['G04','all','Dwell; units and syntax vary.'],
 ['G17','mill','XY plane selection.'],['G18','all','XZ plane selection on many controls.'],['G19','mill','YZ plane selection.'],
 ['G20','all','Inch input when supported.'],['G21','all','Metric input when supported.'],
 ['G28','all','Reference return; format and intermediate path are control-specific.'],
 ['G40','all','Cancel cutter or tool-nose compensation; confirm control behavior.'],
 ['G41','all','Compensation direction; plane and tool orientation matter.'],['G42','all','Opposite compensation direction; confirm exact control.'],
 ['G43','mill','Positive tool length compensation on common mills.'],['G49','mill','Cancel tool length compensation.'],
 ['G54','all','Work coordinate selection 1 (where supported).'],['G55','all','Work coordinate selection 2 (where supported).'],
 ['G56','all','Work coordinate selection 3 (where supported).'],['G57','all','Work coordinate selection 4 (where supported).'],
 ['G58','all','Work coordinate selection 5 (where supported).'],['G59','all','Work coordinate selection 6 (where supported).'],
 ['G80','mill','Canned cycle cancel on common mills.'],['G81','mill','Drilling cycle.'],['G82','mill','Drilling cycle with dwell.'],['G83','mill','Peck drilling cycle.'],['G84','mill','Tapping cycle; confirm spindle synchronization.'],
 ['G90','mill','Absolute positioning on common mills.'],['G90','lathe','May be a turning cycle on a FANUC-style lathe; confirm G-code system.'],
 ['G91','mill','Incremental positioning on common mills.'],['G94','mill','Feed per minute on common mills.'],['G95','mill','Feed per revolution when supported.'],
 ['G94','lathe','May designate a facing cycle on a FANUC-style lathe; confirm G-code system.'],
 ['G96','lathe','Constant surface speed when supported; spindle limits must be verified.'],['G97','lathe','Fixed spindle speed mode when supported.'],
 ['G98','mill','Canned-cycle initial-plane return on common mills.'],['G99','mill','Canned-cycle R-plane return on common mills.'],
 ['G98','lathe','Often feed per minute on lathe G-code system A.'],['G99','lathe','Often feed per revolution on lathe G-code system A.'],
 ['M00','all','Program stop.'],['M01','all','Optional stop when enabled.'],['M03','all','Spindle rotation command; direction/orientation are machine-specific.'],['M04','all','Opposite spindle rotation command; machine-specific.'],
 ['M05','all','Spindle stop command.'],['M06','mill','Tool change request on common mills; confirm builder-specific sequence.'],
 ['M08','all','Coolant command on many machines; builder-specific.'],['M09','all','Coolant off on many machines; builder-specific.'],['M30','all','Program end/reset when supported.'],
 ['T','all','Tool selection/offset designation; syntax depends on machine.'],['S','all','Spindle speed or surface-speed command depending on mode.'],['F','all','Feed command; units depend on active mode.']
];
export function findCodes(query='',scope='all') {const q=query.trim().toLowerCase();return codes.filter(([c,s,d])=>(scope==='all'||s==='all'||s===scope)&&[c,d,s].join(' ').toLowerCase().includes(q));}
