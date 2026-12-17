/* Adapter: AgentOrbit shared demo ledger → original TriBody renderer. */
window.AgentOrbitModels={
 'A-fork':{name:'A-fork · 监督中枢',color:'#ee9a20',accent:'#ffbd58',radius:.60,at:[0,0,0]},
 'A':{name:'A · 用户入口',color:'#67cfff',accent:'#a5e9ff',radius:.27,at:[-2.25,1.32,-.6]},
 'F':{name:'F · 工作台',color:'#13b7c7',accent:'#41e0e7',radius:.31,at:[-1.15,0,-2.18]},
 'E':{name:'E · 验收',color:'#20bc75',accent:'#54e4a0',radius:.31,at:[1.15,0,-2.18]},
 'D':{name:'D · 派单调度',color:'#ef8128',accent:'#ffb765',radius:.35,at:[2.52,0,-.42]},
 'C':{name:'C · 实验设计',color:'#a66ad6',accent:'#d9a7ff',radius:.31,at:[2.03,0,1.54]},
 'B':{name:'B · 数据处理',color:'#3187d0',accent:'#78baff',radius:.31,at:[.78,0,2.45]},
 'H':{name:'H · 咨询策略',color:'#aeb7c3',accent:'#e3e9ef',radius:.31,at:[-.78,0,2.45]},
 'G':{name:'G · 汇报',color:'#d8a824',accent:'#ffda6a',radius:.31,at:[-2.03,0,1.54]},
 'F2':{name:'F2 · 工作台',color:'#f04b80',accent:'#ff98b6',radius:.31,at:[-2.52,0,-.42]}
};
Object.entries(window.AgentOrbitModels).forEach(([id,m])=>{m.id=id;m.provider='';m.role_zh=m.name;m.role_en=m.name;});
window.TriBodyI18n={t:k=>({orbitTitle:'3D 协同星盘',orbitHint:'拖拽旋转 · 滚轮缩放 · 双击复位',orbitReset:'复位',orbitPause:'暂停',orbitResume:'继续',orbitActiveLog:'通信事件',orbitActiveNote:'演示记录',statusDemo:'演示',statusLive:'实时',statusConnecting:'初始化',statusOffline:'离线',orbitWaiting:'点击席位查看详情',orbitLost:'未连接',dispatchesEmpty:'无匹配事件',routeDispatch:'',routeReceipt:'',routeConsult:''})[k]||k,getLang:()=> 'zh',activityLabel:n=>n?.activity||''};
window.agentOrbitState=(db,mode)=>{
 const parent=id=>/^D[1-4]$/.test(id)?'D':id;
 const open=t=>!['verified','done','cancelled'].includes(t.status);
 const recent=db.messages.filter(m=>{const age=Date.parse(db.updated_at)-Date.parse(m.ts);return age>=0&&age<=45*60000});
 const events=recent.filter(m=>['send','monitor','report'].includes(m.flow)&&(mode==='all'||m.flow===mode)&&parent(m.sender)!==parent(m.receiver)&&window.AgentOrbitModels[parent(m.sender)]&&window.AgentOrbitModels[parent(m.receiver)]).map(m=>({source:parent(m.sender),target:parent(m.receiver),summary:m.content,kind:m.flow,status:'演示',at:m.ts,color:({send:'#62ceff',monitor:'#f4b454',report:'#59e4ab'})[m.flow],active:true}));
 const links=[...new Map(events.map(e=>[e.source+'|'+e.target+'|'+e.kind,e])).values()];
 return {is_demo:true,server_time:db.updated_at,events,links,nodes:Object.entries(window.AgentOrbitModels).map(([id,m])=>{const s=db.seats.find(s=>s.seat_id===id),tasks=db.tasks.filter(t=>parent(t.owner)===id&&open(t));return {...m,active:s?.status==='active',activity:(s?.status==='active'?'活跃':'空闲'),note:s?.now_text,provider:s?.harness||'',concurrent:tasks.length,satellites:id==='D'?db.seats.filter(s=>/^D[1-4]$/.test(s.seat_id)).map(s=>({id:s.seat_id,label:s.name})):[]}})};
};
