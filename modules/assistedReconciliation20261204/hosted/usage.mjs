// Counts Gmail API read attempts, not quota units or billing. No message data.
export const DAILY_READ_LIMIT=1000, RUN_READ_LIMIT=100;
export function usageView(saved,now=Date.now()){
 const day=new Date(now).toISOString().slice(0,10);
 return {day,readAttempts:saved?.day===day?saved.readAttempts||0:0,dailyReadLimit:DAILY_READ_LIMIT,checkMinutes:15,relationshipLimit:3};
}
export function readBudget(saved,now=Date.now()){
 saved.usage=usageView(saved.usage,now);let run=0;
 return ()=>{if(saved.usage.readAttempts>=DAILY_READ_LIMIT)throw Error('daily_read_limit');if(run>=RUN_READ_LIMIT)throw Error('check_read_limit');run++;saved.usage.readAttempts++;};
}
