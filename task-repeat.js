/* Shared with the Worker and embedded in the portable workbench. Dates are Beijing calendar dates. */
globalThis.TaskRepeat = (() => {
  const validDate = s => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && Number.isFinite(Date.parse(s+'T00:00:00Z')) && new Date(s+'T00:00:00Z').toISOString().slice(0,10) === s;
  const done = t => t.done === true || t.status === 'completed';
  const addDays = (s,n) => new Date(Date.parse(s+'T00:00:00Z')+n*86400000).toISOString().slice(0,10);
  function validate(r) {
    if (!r || !['daily','weekly','monthly','yearly'].includes(r.frequency) || !Number.isInteger(r.interval) || r.interval<1 || r.interval>365 || !validDate(r.startDate) || (r.until && (!validDate(r.until)||r.until<r.startDate))) throw new Error('请填写有效的重复周期、开始日期和结束日期。');
  }
  function dateAt(r,n) {
    const [y,m,d]=r.startDate.split('-').map(Number);
    if(r.frequency==='daily'||r.frequency==='weekly')return addDays(r.startDate,n*r.interval*(r.frequency==='weekly'?7:1));
    const index=y*12+m-1+n*r.interval*(r.frequency==='yearly'?12:1),year=Math.floor(index/12),month=index%12;
    if(year>9999)return '';
    const day=Math.min(d,new Date(Date.UTC(year,month+1,0)).getUTCDate());
    return `${String(year).padStart(4,'0')}-${String(month+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`;
  }
  function nextAfter(r,after) {
    validate(r);
    if(!after||after<r.startDate)return r.startDate;
    const [ay,am]=after.split('-').map(Number),[sy,sm]=r.startDate.split('-').map(Number);
    let n=r.frequency==='daily'||r.frequency==='weekly'?Math.floor((Date.parse(after+'T00:00:00Z')-Date.parse(r.startDate+'T00:00:00Z'))/(86400000*r.interval*(r.frequency==='weekly'?7:1))):Math.floor(((ay-sy)*12+am-sm)/(r.interval*(r.frequency==='yearly'?12:1)));
    n=Math.max(0,n);let date=dateAt(r,n);if(date&&date<=after)date=dateAt(r,n+1);
    return date && (!r.until||date<=r.until)?date:'';
  }
  const ruleFor = (w,t) => (w.taskRepeats||[]).find(r=>r.id===t.repeatId);
  function description(r) {
    if(!r)return '';
    const [y,m,d]=r.startDate.split('-').map(Number),unit={daily:'天',weekly:'周',monthly:'月',yearly:'年'}[r.frequency];
    const prefix=r.interval===1?'每':'每 '+r.interval+' ';
    let text=prefix+unit+(r.frequency==='weekly'?' '+['周日','周一','周二','周三','周四','周五','周六'][new Date(r.startDate+'T00:00:00Z').getUTCDay()]:r.frequency==='monthly'?' '+d+' 日':r.frequency==='yearly'?' '+m+' 月 '+d+' 日':'');
    if(!r.active)text+=' · 已停止';else if(r.nextDate==='')text+=' · 已到结束日期';
    return text;
  }
  function configure(w,t,input,now=Date.now()) {
    let r=ruleFor(w,t);
    if(!input||input.frequency==='none'){if(r)r.active=false;return r;}
    const interval=Number(input.interval||1),unchanged=r&&r.frequency===input.frequency&&r.interval===interval&&t.dueDate===t.repeatDate,previousNext=r?.nextDate;
    const candidate={frequency:input.frequency,interval,startDate:unchanged?r.startDate:t.dueDate,until:input.until||''};validate(candidate);
    if(t.isContainer||t.parentId)throw new Error('请在独立待办上设置重复，不对父子任务自动循环。');
    const stamp=new Date(now).toISOString();
    if(!r){r={id:crypto.randomUUID(),createdAt:stamp};(w.taskRepeats||= []).push(r);t.repeatId=r.id;t.repeatDate=t.dueDate;}
    // Existing occurrences retain their dates and completion state. Only this task and future generations change.
    Object.assign(r,candidate,{active:true,title:t.title,caseId:t.caseId||'',priority:t.priority||'normal',durationMinutes:t.durationMinutes||30,updatedAt:stamp});
    const last=w.tasks.filter(x=>x.repeatId===r.id).map(x=>x.repeatDate||x.dueDate).filter(validDate).sort().at(-1)||t.dueDate;
    const today=new Date(now+8*3600000).toISOString().slice(0,10);
    r.nextDate=nextAfter(r,last>addDays(today,-1)?last:addDays(today,-1));
    // A consumed/deleted occurrence stays consumed when merely editing its title or priority.
    if(unchanged&&previousNext&&r.nextDate&&previousNext>r.nextDate)r.nextDate=!r.until||previousNext<=r.until?previousNext:'';
    return r;
  }
  function materialize(w,today,now=Date.now(),limit=366) {
    if(!validDate(today))throw new Error('生成日期无效');
    const added=[],ids=new Set(w.tasks.map(t=>t.id)),occurrences=new Set(w.tasks.filter(t=>t.repeatId).map(t=>t.repeatId+'|'+t.repeatDate));
    for(const r of w.taskRepeats||[]) {
      validate(r);if(!r.active || (r.caseId&&!w.cases.some(c=>c.id===r.caseId)))continue;
      let future=w.tasks.some(t=>t.repeatId===r.id&&!done(t)&&t.dueDate>=today);
      while(r.nextDate&&(!r.until||r.nextDate<=r.until)&&(r.nextDate<=today||!future)&&added.length<limit) {
        const date=r.nextDate,key=r.id+'|'+date,id='repeat_'+r.id+'_'+date;
        if(!validDate(date))throw new Error('重复待办的下一期日期无效');
        if(!occurrences.has(key)&&!ids.has(id)) {
          const task={id,title:r.title,dueDate:date,caseId:r.caseId||'',priority:r.priority||'normal',durationMinutes:r.durationMinutes||30,durationIsEstimate:true,repeatId:r.id,repeatDate:date,done:false,status:'open',inToday:false,source:'recurring',createdAt:new Date(now).toISOString()};
          w.tasks.push(task);added.push(id);ids.add(id);occurrences.add(key);if(date>=today)future=true;
        }
        r.nextDate=nextAfter(r,date);
      }
    }
    return added;
  }
  function validateWorkspace(w) {
    if(w.taskRepeats===undefined)return;
    if(!Array.isArray(w.taskRepeats)||w.taskRepeats.length>1000)throw new Error('重复规则格式错误或超过上限');
    const ids=new Set();for(const r of w.taskRepeats){validate(r);if(typeof r.id!=='string'||!r.id||r.id.length>60||ids.has(r.id)||typeof r.title!=='string'||!r.title.trim()||r.title.length>300||typeof r.active!=='boolean'||(r.nextDate&&!validDate(r.nextDate)))throw new Error('重复规则内容不完整或编号重复');ids.add(r.id);}
  }
  return {validDate,validate,nextAfter,ruleFor,description,configure,materialize,validateWorkspace};
})();
