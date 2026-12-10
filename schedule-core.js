/* Shared, dependency-free schedule model. Also embedded in the offline HTML. */
globalThis.CaseSchedule = (() => {
  const norm = v => String(v || '').normalize('NFKC').replace(/\s/g, '').replace(/[【\[]/g, '(').replace(/[】\]]/g, ')');
  const validDate = v => /^\d{4}-\d{2}-\d{2}$/.test(v) && Number.isFinite(Date.parse(v + 'T00:00:00Z')) && new Date(v + 'T00:00:00Z').toISOString().slice(0, 10) === v;
  function nodes(workspace, type) {
    const result = [];
    for (const c of workspace.cases) {
      const events = workspace.events.filter(e => e.caseId === c.id && e.type === type);
      const rows = events.map(e => ({...e, notes:e.notes || e.location || '', label: e.title || (type === 'hearing' ? '开庭' : '查封期限')}));
      const fields = type === 'hearing' ? [{date:c.hearingDate, time:c.hearingTime || '', notes:[c.hearingLocation,c.hearingCourtroom].filter(Boolean).join(' · ')}] :
        (Array.isArray(c.sealAssets) ? c.sealAssets : c.sealDate ? [{id:'legacy',date:c.sealDate,note:''}] : []).map(a => ({date:a.date,notes:a.note || '',sealAssetId:a.id}));
      for (const f of fields) {
        if (!f.date || rows.some(e => e.date === f.date && (type === 'hearing' ? (!f.time || e.time === f.time) : (e.sealAssetId === f.sealAssetId || (e.notes || '') === f.notes)))) continue;
        rows.push({...f, id:'field_' + c.id + '_' + (f.sealAssetId || type), type,caseId:c.id,done:false,fieldOnly:true,label:type === 'hearing' ? '开庭' : '查封期限'});
      }
      result.push(...rows.filter(e => e.date).map(e => ({...e,caseName:c.name,caseNo:c.caseNo,status:c.status})));
    }
    for(const e of workspace.events.filter(e=>e.type===type && e.date && !workspace.cases.some(c=>c.id===e.caseId)))result.push({...e,notes:e.notes||e.location||'',caseName:'未关联案件（待核对）',caseNo:'',status:'',unlinked:true});
    return result.sort((a,b) => (a.date + (a.time || '')).localeCompare(b.date + (b.time || '')));
  }
  function preview(workspace, input) {
    const p = {};
    for (const key of ['caseNo','caseId','date','time','location','courtroom','sourceName','sourceHash','sourcePage','sourceQuote','replaceEventId']) p[key] = String(input?.[key] || '').trim();
    p.remindBefore = Number(input?.remindBefore ?? 1440);
    const errors = [], warnings = [];
    if (!p.caseNo) errors.push('缺少传票案号');
    if (!validDate(p.date)) errors.push('开庭日期须为有效的 YYYY-MM-DD');
    if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(p.time)) errors.push('必须核对开庭时间（HH:mm），不能默认填 09:00');
    if (!p.location) errors.push('必须核对开庭地点');
    if (!p.sourceName || !p.sourceQuote || !p.sourcePage || !/^[a-f\d]{64}$/i.test(p.sourceHash)) errors.push('缺少来源文件名、SHA-256、页码或原文摘录');
    if (![-1,0,30,60,1440,4320,10080].includes(p.remindBefore)) errors.push('提醒提前量不受支持');
    const candidates = workspace.cases.filter(c => norm(c.caseNo) === norm(p.caseNo));
    const c = p.caseId ? candidates.find(c => c.id === p.caseId) : candidates.length === 1 ? candidates[0] : null;
    if (!c) errors.push(candidates.length > 1 ? '同案号对应多个案件，请明确选择案件' : '案号未匹配，请核对案件案号，不按名称猜测关联');
    if (c?.status === 'archived') errors.push('案件已归档，请先确认是否需要恢复案件');
    p.caseId = c?.id || p.caseId;
    const existing = c ? workspace.events.filter(e => e.caseId === c.id && e.type === 'hearing') : [];
    const duplicate = existing.find(e => e.summons?.sourceHash === p.sourceHash && e.date === p.date && e.time === p.time && e.summons?.location === p.location && e.summons?.courtroom === p.courtroom && Number(e.remindBefore) === p.remindBefore);
    const conflicts = existing.filter(e => !e.done && !e.cancelled && (e.date !== p.date || e.time !== p.time));
    if (c?.hearingDate && (c.hearingDate !== p.date || (c.hearingTime && c.hearingTime !== p.time))) warnings.push('案件原开庭字段与本次传票不同；确认后更新字段，原摘要保留为历史记录');
    if (conflicts.length) warnings.push('存在其他开庭日程：追加会保留；如属改期，请明确选择被替代的日程');
    if (p.replaceEventId && !existing.some(e => e.id === p.replaceEventId && !e.done && !e.cancelled)) errors.push('被替代的开庭日程不存在或已完成');
    if (!p.courtroom) warnings.push('庭室未提供，摘要中标为“待核对”，不自动猜测');
    if (p.date && Date.parse(p.date + 'T' + p.time + ':00+08:00') < Date.now()) warnings.push('这是历史开庭时间，云端不会补发过期提醒');
    const summary = `【传票记载】开庭时间：${p.date} ${p.time}（北京时间）；地点：${p.location}；庭室：${p.courtroom || '待核对'}。来源：${p.sourceName}，第 ${p.sourcePage} 页。`;
    return {ok:errors.length === 0,errors,warnings,input:p,caseName:c?.name || '',candidates:candidates.map(c=>({id:c.id,name:c.name})),existing:existing.map(e=>({id:e.id,date:e.date,time:e.time,done:e.done,cancelled:e.cancelled})),duplicateId:duplicate?.id || '',summary};
  }
  function apply(workspace, input, options = {}) {
    const plan = preview(workspace,input);
    if (!plan.ok) throw new Error(plan.errors.join('；'));
    if (options.confirmed !== true) throw new Error('必须核对预览并明确确认后写入');
    if (plan.duplicateId) return {workspace,plan,eventId:plan.duplicateId,duplicate:true};
    const next = JSON.parse(JSON.stringify(workspace)), p = plan.input;
    const c = next.cases.find(c=>c.id === p.caseId), stamp = new Date().toISOString();
    const notes = [p.location,p.courtroom].filter(Boolean).join(' · ');
    if (p.replaceEventId) {
      const old = next.events.find(e=>e.id === p.replaceEventId);
      old.done = true; old.cancelled = true; old.remindBefore = -1; old.source = 'summons-history';
      old.cancelledAt = stamp; old.cancelReason = '经确认，后续传票替代原排期';
    }
    // Preserve other hearing dates, and reuse a same-slot event to prevent two reminders.
    let event = next.events.find(e=>e.caseId === c.id && e.type === 'hearing' && !e.done && !e.cancelled && e.date === p.date && e.time === p.time);
    for (const e of next.events) if (e.caseId === c.id && e.type === 'hearing' && e.source === 'case' && e !== event) e.source = 'summons-history';
    if (!event) { event = {id:'summons_' + globalThis.crypto.randomUUID(),caseId:c.id,type:'hearing',done:false}; next.events.push(event); }
    const changed=event.date!==p.date || event.time!==p.time || event.notes!==notes || Number(event.remindBefore)!==p.remindBefore;
    Object.assign(event,{source:'case',date:p.date,time:p.time,title:'开庭',location:p.location,notes,remindBefore:p.remindBefore,notifiedAt:changed?'':(event.notifiedAt||''),confirmedByUser:true,confirmedAt:stamp,sourceDocument:{name:p.sourceName,page:p.sourcePage,excerpt:p.sourceQuote,sha256:p.sourceHash},summons:{...p,importedAt:stamp}});
    Object.assign(c,{hearingDate:p.date,hearingTime:p.time,hearingLocation:p.location,hearingCourtroom:p.courtroom,updatedAt:stamp});
    c.summary = [c.summary,plan.summary].filter(Boolean).join('\n\n');
    c.logs = c.logs || []; c.logs.push({id:'log_' + globalThis.crypto.randomUUID(),date:stamp.slice(0,10),type:'传票导入',content:plan.summary + (p.replaceEventId ? '\n已取消原排期提醒。' : ''),source:{name:p.sourceName,sha256:p.sourceHash,page:p.sourcePage,quote:p.sourceQuote}});
    next.updatedAt = stamp;
    return {workspace:next,plan,eventId:event.id,duplicate:false};
  }
  return {norm,nodes,preview,apply};
})();
