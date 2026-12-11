__d(function(g,r,i,a,module,exports,d){
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.careAttention = careAttention;
exports.careForRow = careForRow;
exports.ownerCareOutlooks = ownerCareOutlooks;
var _orchestration = r(d[0]);
function ownerCareOutlooks(plans, actions, asOf) {
  const byId = new Map(actions.map(a => [a.id, a]));
  return plans.filter(p => p.status === 'active').map(plan => {
    const steps = (plan.steps || plan.playbook_steps || []).map(s => ({
      ...s,
      action: byId.get(s.action_id)
    }));
    return {
      plan_id: plan.id,
      plan_name: plan.name,
      asset_id: plan.asset_id,
      ...(0, _orchestration.assessPlanSequence)(steps, asOf, plan)
    };
  });
}
function careForRow(row, plans, asOf) {
  const plan = plans.find(p => (p.actionIds || []).includes(row.id));
  if (!plan?.steps) return row;
  const care = (0, _orchestration.assessPlanSequence)(plan.steps, asOf, plan),
    step = plan.steps.find(s => s.action_id === row.id);
  return {
    ...row,
    care,
    careHistorical: care.historicalIds.includes(step?.id),
    nextInPlan: step?.id === care.next?.id
  };
}
function careAttention(row, asOf, tab) {
  if (!row.care) return null;
  if (row.careHistorical) return false;
  if (tab === 'attention' && row.care.bucket === 'upcoming' && !row.planMove?.owner_input_requested) return false;
  if (tab === 'attention' && row.care.bucket === 'planning') return row.nextInPlan;
  return null;
}
},7805,[7800]);
