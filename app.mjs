import {compute} from './math.mjs';
import {findCodes} from './reference.mjs';
import {readNotes,writeNotes,makeNote} from './notes.mjs';

const $=id=>document.getElementById(id);
const dict={
en:{tagline:'Workshop toolkit',workshop:'YOUR WORKSHOP',hero:'Precision starts here.',intro:'Calculate, reference and record your machining work in one place.',start:'Open calculators →',local:'Notes stay on this device',tools:'Workshop tools',milling:'Milling / VMC',millingSub:'Spindle speed and table feed',turning:'Lathe / Turning',turningSub:'RPM and feed per revolution',drilling:'Drilling',drillingSub:'Speed, feed and cutting time',tapping:'Tapping',tappingSub:'Pitch and feed calculation',ref:'Code reference',refSub:'Search common CNC codes',notes:'Workshop notes',notesSub:'Jobs, alarms and observations',machine:'Machine / control',selectMachine:'My control',machineHelp:'Used to label notes only. Always check your exact machine manual.',calculator:'CALCULATORS',calcTitle:'Machining calculations',calculate:'Calculate',resultEmpty:'Enter your own tool and machine values to calculate.',safe:'Calculations are mathematical estimates, not recommended machine settings. Verify tool, workholding and machine limits with your approved procedure before operating.',sources:'Formula reference',refTitle:'Programming reference',context:'Machine context',all:'General overview',search:'Search code or description',refWarning:'Codes vary by control, G-code system and machine builder. This is an educational reference, not an executable program or an exact FANUC manual. Never infer a lathe command from a milling entry.',manuals:'Manuals and technical support',export:'Export JSON',newNote:'New job or alarm record',type:'Record type',job:'Job',alarm:'Alarm',maintenance:'Maintenance',title:'Title / alarm number',details:'Observations / notes',saveNote:'Save on this device',saved:'Saved records',backup:'Notes are stored in your browser; export a backup before clearing browser data.',legacy:'Open legacy workshop version ↗',home:'Home',calc:'Calculate',refShort:'Codes',notesShort:'Notes',time:'Cutting time',convert:'Unit converter',vc:'Cutting speed (m/min)',diameter:'Effective cutting diameter (mm)',fz:'Feed per tooth (mm/tooth)',teeth:'Effective teeth',fpr:'Feed per revolution (mm/rev)',length:'Cutting travel per pass (mm)',quantity:'Passes / holes',rpm:'Spindle speed (RPM)',pitch:'Thread pitch (mm/rev)',feed:'Feed rate (mm/min)',value:'Length',direction:'Convert direction',rpmResult:'Theoretical spindle speed',feedResult:'Theoretical feed rate',timeResult:'Cutting-only time',converted:'Converted length',invalid:'Enter finite positive values. Teeth and quantity must be whole numbers.',result:'CALCULATED VALUES',online:'Online',offline:'Offline',empty:'No matching records.',savedOk:'Saved on this device.',saveFail:'Storage is unavailable. Your changes were not saved.',edit:'Edit',cancel:'Cancel edit',delete:'Delete',deleteConfirm:'Delete this record?',editNote:'Editing record',records:'records',entries:'codes',maxRpm:'Machine RPM limit (optional)',limitWarning:'Calculated speed exceeds the supplied machine limit. Do not use this result as an operating setting.',cutOnly:'Cutting time excludes approach, retract, acceleration, tool changes and downtime.',threadNote:'For single-start thread pitch. Confirm actual thread lead and tapping synchronization with the exact machine manual.',optional:'optional',scopeAll:'General',scopeMill:'Milling',scopeLathe:'Lathe'},
ko:{tagline:'현장 작업 도구',workshop:'내 작업장',hero:'정밀 가공의 시작',intro:'가공 계산, 코드 검색, 작업 기록을 한 곳에서.',start:'계산기 열기 →',local:'기록은 이 기기에 저장됩니다',tools:'작업 도구',milling:'밀링 / VMC',millingSub:'회전수 및 테이블 이송',turning:'선반 / 터닝',turningSub:'회전수 및 회전당 이송',drilling:'드릴링',drillingSub:'회전수, 이송, 절삭 시간',tapping:'탭 가공',tappingSub:'피치 및 이송 계산',ref:'코드 참고',refSub:'CNC 코드 검색',notes:'작업 기록',notesSub:'작업, 알람 및 관찰 내용',machine:'기계 / 제어기',selectMachine:'내 제어기',machineHelp:'기록 분류용입니다. 실제 기계 매뉴얼을 확인하세요.',calculator:'계산기',calcTitle:'가공 계산',calculate:'계산',resultEmpty:'공구와 기계 값을 입력하세요.',safe:'계산은 수학적 추정치이며 운전 권장값이 아닙니다. 승인된 절차에 따라 공구, 고정 상태 및 기계 한계를 확인하세요.',sources:'공식 참고 자료',refTitle:'프로그래밍 참고',context:'기계 종류',all:'전체',search:'코드 또는 설명 검색',refWarning:'제어기 및 기계 제작사에 따라 코드가 다릅니다. 교육용 참고이며 실제 프로그램이나 FANUC 매뉴얼이 아닙니다.',manuals:'매뉴얼 및 기술 지원',export:'JSON 내보내기',newNote:'새 작업 또는 알람 기록',type:'기록 종류',job:'작업',alarm:'알람',maintenance:'정비',title:'제목 / 알람 번호',details:'관찰 / 메모',saveNote:'기기에 저장',saved:'저장된 기록',backup:'브라우저 데이터 삭제 전에 기록을 내보내세요.',legacy:'이전 버전 열기 ↗',home:'홈',calc:'계산',refShort:'코드',notesShort:'기록',time:'절삭 시간',convert:'단위 변환',vc:'절삭 속도 (m/min)',diameter:'유효 절삭 직경 (mm)',fz:'날당 이송 (mm/tooth)',teeth:'유효 날 수',fpr:'회전당 이송 (mm/rev)',length:'패스당 절삭 거리 (mm)',quantity:'패스 / 홀 수',rpm:'회전수 (RPM)',pitch:'나사 피치 (mm/rev)',feed:'이송 속도 (mm/min)',value:'길이',direction:'변환 방향',rpmResult:'이론 회전수',feedResult:'이론 이송 속도',timeResult:'순수 절삭 시간',converted:'변환된 길이',invalid:'유효한 양수를 입력하세요. 날 수와 수량은 정수여야 합니다.',result:'계산 결과',online:'온라인',offline:'오프라인',empty:'기록이 없습니다.',savedOk:'기기에 저장됨.',saveFail:'저장할 수 없습니다.',edit:'수정',cancel:'수정 취소',delete:'삭제',deleteConfirm:'이 기록을 삭제할까요?',editNote:'기록 수정',records:'기록',entries:'코드',maxRpm:'기계 최대 회전수 (선택)',limitWarning:'계산된 회전수가 입력한 한계를 초과합니다. 운전값으로 사용하지 마세요.',cutOnly:'접근, 복귀, 가속, 공구 교환 및 정지 시간 제외.',threadNote:'한 줄 나사 기준입니다. 실제 리드와 동기화를 매뉴얼에서 확인하세요.',optional:'선택',scopeAll:'일반',scopeMill:'밀링',scopeLathe:'선반'},
ne:{tagline:'वर्कशप उपकरण',workshop:'मेरो वर्कशप',hero:'सटीक कामको सुरुवात',intro:'मेसिनिङ गणना, कोड र कामका नोट एकै ठाउँमा।',start:'क्याल्कुलेटर खोल्नुहोस् →',local:'नोट यही उपकरणमा सुरक्षित हुन्छन्',tools:'वर्कशप उपकरणहरू',milling:'मिलिङ / VMC',millingSub:'स्पिन्डल गति र फिड',turning:'लेथ / टर्निङ',turningSub:'RPM र प्रति फन्को फिड',drilling:'ड्रिलिङ',drillingSub:'गति, फिड र काट्ने समय',tapping:'ट्यापिङ',tappingSub:'पिच र फिड गणना',ref:'कोड सन्दर्भ',refSub:'CNC कोड खोज्नुहोस्',notes:'वर्कशप नोट',notesSub:'काम, अलार्म र अवलोकन',machine:'मेसिन / कन्ट्रोल',selectMachine:'मेरो कन्ट्रोल',machineHelp:'नोट वर्गीकरणका लागि मात्र। आफ्नो मेसिनको म्यानुअल हेर्नुहोस्।',calculator:'क्याल्कुलेटर',calcTitle:'मेसिनिङ गणना',calculate:'गणना गर्नुहोस्',resultEmpty:'आफ्नो टुल र मेसिनका मान प्रविष्ट गर्नुहोस्।',safe:'गणना अनुमान मात्र हो, चलाउने सेटिङ सिफारिस होइन। सञ्चालनअघि स्वीकृत प्रक्रियाअनुसार टुल, क्ल्याम्पिङ र मेसिनको सीमा जाँच गर्नुहोस्।',sources:'सूत्र सन्दर्भ',refTitle:'प्रोग्रामिङ सन्दर्भ',context:'मेसिनको प्रकार',all:'सामान्य',search:'कोड वा विवरण खोज्नुहोस्',refWarning:'कोड कन्ट्रोल र मेसिनअनुसार फरक हुन्छ। यो शिक्षाका लागि हो, चलाउन मिल्ने प्रोग्राम वा वास्तविक FANUC म्यानुअल होइन।',manuals:'म्यानुअल र प्राविधिक सहयोग',export:'JSON निर्यात',newNote:'नयाँ काम वा अलार्म रेकर्ड',type:'रेकर्डको प्रकार',job:'काम',alarm:'अलार्म',maintenance:'मर्मत',title:'शीर्षक / अलार्म नम्बर',details:'अवलोकन / नोट',saveNote:'यही उपकरणमा सुरक्षित गर्नुहोस्',saved:'सुरक्षित रेकर्ड',backup:'ब्राउजर डाटा मेटाउनुअघि नोटको ब्याकअप निर्यात गर्नुहोस्।',legacy:'पुरानो संस्करण खोल्नुहोस् ↗',home:'गृह',calc:'गणना',refShort:'कोड',notesShort:'नोट',time:'काट्ने समय',convert:'एकाइ रूपान्तरण',vc:'काट्ने गति (m/min)',diameter:'प्रभावकारी व्यास (mm)',fz:'प्रति दाँत फिड (mm/tooth)',teeth:'प्रभावकारी दाँत संख्या',fpr:'प्रति फन्को फिड (mm/rev)',length:'प्रति पास काट्ने दूरी (mm)',quantity:'पास / प्वाल संख्या',rpm:'स्पिन्डल गति (RPM)',pitch:'थ्रेड पिच (mm/rev)',feed:'फिड दर (mm/min)',value:'लम्बाइ',direction:'रूपान्तरण दिशा',rpmResult:'सैद्धान्तिक स्पिन्डल गति',feedResult:'सैद्धान्तिक फिड दर',timeResult:'काट्ने समय मात्र',converted:'रूपान्तरित लम्बाइ',invalid:'सही धनात्मक मान दिनुहोस्। दाँत र संख्या पूर्णाङ्क हुनुपर्छ।',result:'गणना परिणाम',online:'अनलाइन',offline:'अफलाइन',empty:'रेकर्ड भेटिएन।',savedOk:'यही उपकरणमा सुरक्षित भयो।',saveFail:'डाटा सुरक्षित गर्न सकिएन।',edit:'सम्पादन',cancel:'सम्पादन रद्द',delete:'मेटाउनुहोस्',deleteConfirm:'यो रेकर्ड मेटाउने?',editNote:'रेकर्ड सम्पादन',records:'रेकर्ड',entries:'कोड',maxRpm:'मेसिनको अधिकतम RPM (वैकल्पिक)',limitWarning:'गणना गरिएको गति सीमाभन्दा माथि छ। सञ्चालन सेटिङको रूपमा प्रयोग नगर्नुहोस्।',cutOnly:'टुल प्रवेश, फिर्ता, एक्सेलेरेसन, टुल परिवर्तन र रोकिएको समय समावेश छैन।',threadNote:'एकल स्टार्ट थ्रेडका लागि। वास्तविक लिड र सिङ्क्रोनाइजेसन मेसिन म्यानुअलमा जाँच गर्नुहोस्।',optional:'वैकल्पिक',scopeAll:'सामान्य',scopeMill:'मिलिङ',scopeLathe:'लेथ'}
};
function pref(key,fallback){try{return localStorage.getItem(key)||fallback}catch{return fallback}}
function setPref(key,value){try{localStorage.setItem(key,value)}catch{}}
let lang=pref('cncmaster-language','en');if(!dict[lang])lang='en';
let tool='milling',active='home',editing=null;
const t=key=>dict[lang][key]||dict.en[key]||key;
const el=(tag,cls,text)=>{let n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n};
const forms={milling:['vc','diameter','fz','teeth','maxRpm'],turning:['vc','diameter','fpr','maxRpm'],drilling:['vc','diameter','fpr','length','quantity','maxRpm'],tapping:['rpm','pitch'],time:['length','feed','quantity'],convert:['value','direction']};
const tools=Object.keys(forms);
function labels(){
  document.documentElement.lang=lang;
  document.querySelectorAll('[data-i]').forEach(n=>n.textContent=t(n.dataset.i));
  $('language').value=lang;setPref('cncmaster-language',lang);
  updateStatus();renderTool(true);renderCodes();renderNotes();
}
function updateStatus(){$('connection').textContent=t(navigator.onLine?'online':'offline')}
function go(page,choice){if(!['home','calc','reference','notes'].includes(page))return;active=page;document.querySelectorAll('.page').forEach(n=>n.classList.toggle('active',n.id===page));document.querySelectorAll('.bottom-nav button').forEach(n=>{let yes=n.dataset.go===page;n.classList.toggle('active',yes);n.setAttribute('aria-current',yes?'page':'false')});if(choice&&forms[choice]){tool=choice;renderTool()}if(page==='reference')renderCodes();if(page==='notes')renderNotes();window.scrollTo(0,0)}
function renderTool(keep=false){
  const old=keep?Object.fromEntries(new FormData($('calc-form'))):{};
  $('tool-tabs').replaceChildren(...tools.map(k=>{let b=el('button',k===tool?'active':'',t(k));b.type='button';b.setAttribute('aria-pressed',String(k===tool));b.onclick=()=>{tool=k;renderTool()};return b}));
  $('calc-name').textContent=t(tool);
  $('calc-fields').replaceChildren(...forms[tool].map(k=>{
    const label=el('label',''),span=el('span','',t(k));label.append(span);
    let input;if(k==='direction'){input=el('select');for(const [value,title] of [['mm-in','mm → in'],['in-mm','in → mm']]){const o=el('option','',title);o.value=value;input.append(o)}}else{input=el('input');input.type='number';input.inputMode='decimal';input.step=['teeth','quantity'].includes(k)?'1':'any';input.min=['teeth','quantity'].includes(k)?'1':'0';input.required=!(k==='maxRpm'||(tool==='drilling'&&k==='length'));if(k==='quantity')input.value='1';if(!input.required)input.placeholder=t('optional')}
    input.name=k;if(old[k]!=null)input.value=old[k];label.append(input);return label;
  }));
  $('result').replaceChildren(el('p','',t('resultEmpty')));
}
$('calc-form').addEventListener('submit',e=>{
  e.preventDefault();let v=Object.fromEntries(new FormData(e.currentTarget)),result=$('result');
  try{
    const values=compute(tool,v);
    result.replaceChildren(el('p','result-heading',t('result')));
    for(const x of values){let row=el('div','metric'),name=el('small','',t(x.key)),right=el('div','');const fmt=new Intl.NumberFormat(lang,{maximumSignificantDigits:6});right.append(el('strong','',fmt.format(x.value)),el('span','unit',' '+x.unit));row.append(name,right);result.append(row)}
    if(v.maxRpm!==undefined&&v.maxRpm!==''){
      const cap=Number(v.maxRpm);if(!Number.isFinite(cap)||cap<=0)throw Error('cap');
      if(values[0].value>cap)result.append(el('p','notice error',t('limitWarning')));
    }
    if(tool==='time'||(tool==='drilling'&&v.length))result.append(el('p','muted',t('cutOnly')));
    if(tool==='tapping')result.append(el('p','muted',t('threadNote')));
  }catch{result.replaceChildren(el('p','notice error',t('invalid')))}
});
function renderCodes(){const list=findCodes($('search').value,$('scope').value);$('code-count').textContent=list.length+' '+t('entries');$('code-list').replaceChildren(...list.map(([code,scope,desc])=>{let card=el('article','code-card'),tag=el('span','scope',t('scope'+scope[0].toUpperCase()+scope.slice(1)));card.append(el('code','',code),tag,el('p','',desc));return card}));if(!list.length)$('code-list').append(el('p','muted',t('empty')))}
function renderNotes(){
  let notes;try{notes=readNotes(localStorage)}catch{$('note-list').replaceChildren(el('p','notice error',t('saveFail')));return}
  $('note-count').textContent=notes.length+' '+t('records');
  const q=$('note-search').value.trim().toLowerCase(), list=$('note-list');list.replaceChildren();
  notes.forEach((n,index)=>{
    if(![n.t,n.b,n.type,n.machine].join(' ').toLowerCase().includes(q))return;
    let c=el('article','note-card'),actions=el('div','note-actions'),edit=el('button','secondary',t('edit')),del=el('button','secondary danger',t('delete'));
    edit.onclick=()=>{editing={index,snapshot:JSON.stringify(n)};$('note-title').value=n.t;$('note-body').value=n.b;$('note-type').value=n.type||'Job';$('note-status').textContent=t('editNote');$('cancel-edit').hidden=false;$('note-form').querySelector('button[type=submit]').textContent=t('saveNote');$('note-title').focus()};
    del.onclick=()=>{if(!confirm(t('deleteConfirm')))return;try{let fresh=readNotes(localStorage);if(JSON.stringify(fresh[index])!==JSON.stringify(n))throw Error('changed');fresh.splice(index,1);writeNotes(localStorage,fresh);editing=null;$('cancel-edit').hidden=true;$('note-form').reset();renderNotes()}catch{$('note-status').textContent=t('saveFail')}};
    actions.append(edit,del);c.append(el('div','note-meta',[n.type,n.machine,n.d].filter(Boolean).join(' · ')),el('h3','',n.t),el('p','',n.b),actions);list.append(c);
  });if(!list.children.length)list.append(el('p','muted',t('empty')));
}
$('cancel-edit').onclick=()=>{editing=null;$('cancel-edit').hidden=true;$('note-form').reset();$('note-status').textContent=''};
$('note-form').addEventListener('submit',e=>{
  e.preventDefault();let status=$('note-status');try{
    const record=makeNote($('note-title').value,$('note-body').value,$('note-type').value,$('machine').value);
    const notes=readNotes(localStorage);if(editing){if(JSON.stringify(notes[editing.index])!==editing.snapshot)throw Error('changed');notes[editing.index]={...notes[editing.index],...record}}else notes.unshift(record);
    writeNotes(localStorage,notes);editing=null;$('cancel-edit').hidden=true;e.currentTarget.reset();status.textContent=t('savedOk');renderNotes();
  }catch{status.textContent=t('saveFail')}
});
$('export').onclick=()=>{try{const blob=new Blob([JSON.stringify(readNotes(localStorage),null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=el('a');a.href=url;a.download='cnc-master-notes.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),3000)}catch{$('note-status').textContent=t('saveFail')}};
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>go(b.dataset.go,b.dataset.tool)));
$('language').addEventListener('change',e=>{lang=e.target.value;labels()});
$('machine').value=pref('cncmaster-machine',$('machine').options[0].value);if(!$('machine').value)$('machine').selectedIndex=0;
$('machine').onchange=e=>setPref('cncmaster-machine',e.target.value);
$('search').addEventListener('input',renderCodes);$('scope').addEventListener('change',renderCodes);$('note-search').addEventListener('input',renderNotes);
window.addEventListener('online',updateStatus);window.addEventListener('offline',updateStatus);window.addEventListener('storage',e=>{if(e.key==='cncmaster-notes')renderNotes()});
labels();go('home');
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});
