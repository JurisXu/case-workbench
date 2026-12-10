const $ = s => document.querySelector(s);
const text = (tag,value,className) => { const e = document.createElement(tag); e.textContent = value; if(className)e.className=className; return e; };
let revision = 0, tasks = [], nextCursor = null, busy = false;
const stateNames = { open:'待处理',pending_review:'待你检查',completed:'已完成',pending:'等待发送',retry:'等待重试',sent:'已发送',failed:'发送失败',unknown:'结果不明',cancelled:'已取消',approved:'已确认',rejected:'已驳回' };
const actionNames = { summons:'传票入库与开庭提醒', document_event:'登记法院文书日程', create_task:'记录待办',split_task:'拆分待办',schedule_tasks:'自动安排',plan_task:'调整计划',complete_task:'记录完成',mark_draft:'提交初稿',record_case_report:'登记用户报告',delete_task:'删除待办',change_deadline:'修改截止日期',case_tasks:'新增办案任务',case_deadline:'设置案件日期','workspace.save':'保存工作台' };
function message(value,error=false){$('#message').textContent=value;$('#message').className=error?'error':'';}
async function api(path,body){const r=await fetch(path,{method:body?'POST':'GET',headers:body?{'content-type':'application/json','x-workbench-ui':'1'}:{},body:body?JSON.stringify(body):undefined,cache:'no-store'});let data;try{data=await r.json()}catch{throw new Error('连接已失效，请刷新页面并重新登录。')}if(!r.ok){const e=new Error(data.error||'操作未完成');e.status=r.status;throw e}return data;}
async function guard(fn){if(busy)return;busy=true;document.querySelectorAll('button').forEach(b=>b.disabled=true);try{await fn()}catch(e){message(e.message,true)}finally{busy=false;document.querySelectorAll('button').forEach(b=>b.disabled=false)}}
async function operation(op){
  const semantic=JSON.stringify(op), key='jarvis_pending_operation';
  let saved;try{saved=JSON.parse(sessionStorage.getItem(key)||'null')}catch{}
  const body=saved?.semantic===semantic?saved.body:{...op,requestId:crypto.randomUUID(),expectedRevision:revision};
  sessionStorage.setItem(key,JSON.stringify({semantic,body}));
  try{const r=await api('/api/assistant/actions',body);sessionStorage.removeItem(key);return r}catch(e){if(e.status&&e.status<500)sessionStorage.removeItem(key);throw e}
}
function button(label,fn,cls=''){const b=text('button',label,cls);b.type='button';b.addEventListener('click',()=>guard(fn));return b}
async function load(append=false){
  const q=new URLSearchParams({range:$('#range').value,limit:50,cursor:append?nextCursor:0});
  const [t,a,s]=await Promise.all([api('/api/tasks?'+q),api('/api/assistant/approvals'),api('/api/assistant/status')]);
  if(append&&revision!==t.revision){message('加载期间数据已更新，请刷新列表。',true);return}
  revision=t.revision;tasks=append?[...tasks,...t.tasks]:t.tasks;nextCursor=t.nextCursor;
  $('#more').hidden=nextCursor===null;$('#count').textContent=`已显示 ${tasks.length} / ${t.total} 项`;renderTasks();renderApprovals(a.approvals);
  $('#delivery-config').textContent=`定时提醒：${s.remindersEnabled?'已启用':'尚未启用'}；群机器人：${s.webhookConfigured?'已配置':'尚未配置'}。`;
  const list=$('#notifications');list.replaceChildren();
  for(const n of s.notifications.slice(0,15)){const row=text('div','','row');row.append(text('strong',`${({brief:'每日简报',timed:'时刻提醒',late:'新增期限提醒'})[n.kind]||'提醒'} · ${stateNames[n.status]||n.status}`),text('p',new Date(n.created_at).toLocaleString('zh-CN',{timeZone:'Asia/Shanghai'}),'meta'));
    if(['unknown','failed'].includes(n.status)){row.append(text('p',n.status==='unknown'?'请先检查群里是否已收到。确认未收到后才能重发。':'已多次发送失败，请检查机器人配置。'));
      const actions=text('div','','actions');for(const [label,decision] of [['已收到','delivered'],['确认未收到，重发','retry'],['不再发送','dismiss']])actions.append(button(label,async()=>{if(decision==='retry'&&!confirm('已检查企业微信群，确认未收到这条提醒，并允许重新发送？'))return;await api('/api/assistant/notification',{id:n.id,decision});await load();message('提醒处理决定已保存。')}));row.append(actions)}list.append(row)}
  if(!s.notifications.length)list.append(text('p','暂无提醒记录。'));$('#operations').replaceChildren(...s.operations.map(o=>text('p',`${actionNames[o.action]||'保存'} · 版本 ${o.revision} · ${new Date(o.created_at).toLocaleString('zh-CN',{timeZone:'Asia/Shanghai'})}`)));
}
function renderTasks(){const root=$('#tasks');root.replaceChildren();for(const t of tasks){const row=text('article','',`row ${t.status==='completed'?'done':''}`),top=text('div','','row-top'),main=text('div','','row-main');
  main.append(text('h3',t.title),text('div',`${stateNames[t.status]||t.status} · ${t.caseName||'普通待办'}${t.parentId?' · 子任务':''}`,'meta'),text('p',`截止：${t.dueDate||'未设置'} ｜ 计划：${t.plannedAt?t.plannedAt.slice(0,16).replace('T',' ')+'，约 '+t.durationMinutes+' 分钟':'尚未安排'}`));
  if(t.repeatDescription)main.append(text('p','重复：'+t.repeatDescription,'meta'));
  if(t.draftSummary)main.append(text('p',`AI 初稿说明：${t.draftSummary}`,'preview'));
  const actions=text('div','','actions');
  if(t.status!=='completed'){
    actions.append(button('我已完成',async()=>{await operation({type:'complete_task',taskId:t.id,userReport:'用户在工作台点击“我已完成”'});await load();message('完成记录已保存。')}));
    actions.append(button('调整计划',async()=>{const f=$('#plan-form');f.elements.taskId.value=t.id;f.elements.plannedAt.value=t.plannedAt?.slice(0,16)||'';f.elements.durationMinutes.value=t.durationMinutes||30;$('#plan-dialog').showModal()}));
  }top.append(main,actions);row.append(top);root.append(row)}if(!tasks.length)root.append(text('p','这个范围暂无待办。'))}
function renderApprovals(rows){const root=$('#approvals');root.replaceChildren();const focus=new URLSearchParams(location.search).get('approval');const pending=rows.filter(r=>r.status==='pending'||r.approvalId===focus);pending.sort((a,b)=>Number(b.approvalId===focus)-Number(a.approvalId===focus));
  for(const a of pending){const row=text('article','','row'),p=a.preview;row.id='approval-'+a.approvalId;row.append(text('h3',actionNames[p.type]||'重要变更'),text('p',`关联：${p.caseName||p.before?.caseName||'普通待办'} · ${p.reason}`));const box=text('div','','preview');
    if(p.before&&!Array.isArray(p.before))box.append(text('p',`当前：${p.before.title}；日期：${p.before.dueDate||p.before.date||'未设置'}`));
    if(p.type==='delete_task')box.append(text('p','确认后将删除这条待办。'));
    else if(p.type==='summons'){const e=p.after;for(const [label,value] of [['案号',e.caseNo],['开庭时间',`${e.date} ${e.time}（北京时间）`],['地点',e.location],['庭室',e.courtroom||'待核对'],['提醒',e.remindBefore<0?'关闭':`提前 ${e.remindBefore} 分钟`],['文书',e.sourceName],['页码',e.sourcePage],['原文摘录',e.sourceQuote],['写入摘要',e.summary],['原日程',e.replaceEventId?'替代指定原排期并关闭旧提醒':'保留其他开庭日程']])box.append(text('p',`${label}：${value}`));for(const warning of p.warnings||[])box.append(text('p',warning));if(p.duplicateId)box.append(text('p','相同传票排期已经导入，不重复登记。'))}
    else if(p.type==='document_event'){const e=p.after;box.append(text('p',`${e.type==='hearing'?'开庭':'保全到期'}：${e.date}${e.time?' '+e.time:''}`));for(const [label,value] of [['地点',e.location],['保全对象',e.preservationObject],['起始日期',e.startDate],['备注',e.notes],['日期依据',e.dateBasis==='document_explicit'?'文书明示':'用户核定'],['文书',e.sourceDocument?.name],['页码',e.sourceDocument?.page],['原文摘录',e.sourceDocument?.excerpt]])if(value)box.append(text('p',`${label}：${value}`))}
    else if(p.type==='case_tasks'){const ul=document.createElement('ul');for(const t of p.after)ul.append(text('li',`${t.title}；截止 ${t.dueDate||'未设置'}；预计 ${t.durationMinutes} 分钟`));box.append(ul)}
    else box.append(text('p',`变更后：${p.after.title||p.before?.title||''}；日期 ${p.after.dueDate||p.after.date}${p.after.time?' '+p.after.time:''}`));
    row.append(box);const expired=Date.parse(a.expiresAt)<=Date.now(),stale=a.revision!==revision;
    row.append(text('p',a.status!=='pending'?(stateNames[a.status]||a.status):expired?'已过期，请重新生成建议。':stale?'工作台已有变化，请让贾维斯重新提交建议。':'请核对上述变更后决定。','meta'));
    if(a.status==='pending'&&!expired){const actions=text('div','','actions');if(!stale)actions.append(button('确认并执行',async()=>{await api('/api/assistant/decision',{approvalId:a.approvalId,decision:'approve'});await load();message('你确认的变更已经保存。')},'primary'));actions.append(button('驳回',async()=>{await api('/api/assistant/decision',{approvalId:a.approvalId,decision:'reject'});await load();message('已驳回，工作台数据未改变。')}));row.append(actions)}root.append(row)}
  if(!pending.length)root.append(text('p','暂无待确认的变更。'));
}
$('#new-task select[name=frequency]').addEventListener('change',e=>{$('#new-task input[name=dueDate]').required=e.target.value!=='none'});
$('#new-task').addEventListener('submit',e=>{e.preventDefault();guard(async()=>{const f=e.target,fd=new FormData(f);const r=await operation({type:'create_task',task:{title:fd.get('title'),...(fd.get('dueDate')?{dueDate:fd.get('dueDate')}:{}),priority:fd.get('priority'),...(fd.get('frequency')!=='none'?{repeat:{frequency:fd.get('frequency'),interval:1}}:{})}});f.reset();await load();message(r.recurring?'重复待办已记录，后续按固定日期自动生成。':r.scheduled?.length?'待办已记录，并安排了处理时间。':'待办已记录；截止日前没有可用时段，请调整计划。')})});
$('#schedule').addEventListener('click',()=>guard(async()=>{const ids=tasks.filter(t=>t.status!=='completed').map(t=>t.id);if(!ids.length)return;const r=await operation({type:'schedule_tasks',taskIds:ids.slice(0,100)});await load();message(`已安排 ${r.scheduled.length} 项；${r.unscheduled.length} 项需要处理。${ids.length>100?' 本次仅处理前 100 项。':''}`+(r.unscheduled.length?'\n'+r.unscheduled.map(x=>x.reason).join('；'):''))}));
$('#plan-form').addEventListener('submit',e=>{e.preventDefault();guard(async()=>{const f=e.target;await operation({type:'plan_task',taskId:f.elements.taskId.value,plannedAt:f.elements.plannedAt.value+':00+08:00',durationMinutes:Number(f.elements.durationMinutes.value)});$('#plan-dialog').close();await load();message('处理计划已更新，截止日期未改变。')})});
$('#cancel-plan').addEventListener('click',()=>$('#plan-dialog').close());
$('#refresh').addEventListener('click',()=>guard(async()=>{await load();message('已更新。')}));$('#range').addEventListener('change',()=>guard(()=>load()));$('#more').addEventListener('click',()=>guard(()=>load(true)));guard(()=>load());
