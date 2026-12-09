import {assessPlanSequence,dayLabel} from './orchestration.mjs';
export function ownerCareOutlooks(plans,actions,asOf){
 const byId=new Map(actions.map(a=>[a.id,a]));
 return plans.filter(p=>p.status==='active').map(plan=>{
  const steps=(plan.steps||plan.playbook_steps||[]).map(s=>({...s,action:byId.get(s.action_id)}));
  return {plan_id:plan.id,plan_name:plan.name,asset_id:plan.asset_id,...assessPlanSequence(steps,asOf,plan)};
 });
}
export function careForRow(row,plans,asOf){
 const plan=plans.find(p=>(p.actionIds||[]).includes(row.id));if(!plan?.steps)return row;
 const care=assessPlanSequence(plan.steps,asOf,plan),step=plan.steps.find(s=>s.action_id===row.id);
 return {...row,care,careHistorical:care.historicalIds.includes(step?.id),nextInPlan:step?.id===care.next?.id};
}
export function careAttention(row,asOf,tab){
 if(!row.care)return null;
 if(row.careHistorical)return false;
 if(tab==='attention'&&row.care.bucket==='upcoming'&&!row.planMove?.owner_input_requested)return false;
 if(tab==='attention'&&row.care.bucket==='planning')return row.nextInPlan;
 return null;
}
