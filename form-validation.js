(function(root){
 const meaningful=value=>Array.from(value.normalize('NFKC').replace(/[\s\p{P}\p{S}]/gu,''));
 function basic(value){const chars=meaningful(value);if(chars.length<5||Array.from(value).length>100)return '请填写5–100字，空格与标点不计入最低字数。';if((value.match(/\p{Script=Han}/gu)||[]).length<2||new Set(chars).size<3||/(.{1,8})\1{3,}/u.test(value))return '请用中文填写实际情况，避免重复文字或无意义填充。';return '';}
 // Screen only length, language and obvious repetition; no vocabulary-based grading.
 function issue(value){return basic(value);}
 function industry(value){return basic(value);}
 function contact(type,value){const v=value.trim(),digits=v.replace(/[\s()-]/g,'');if(/^(.)\1+$/.test(digits))return false;const mobile=/^1[3-9]\d{9}$/;const international=/^\+[1-9]\d{7,14}$/;return type==='微信'?/^[a-zA-Z][a-zA-Z0-9_-]{5,19}$/.test(v)||/^[1-9]\d{4,11}$/.test(v):type==='Telegram'?/^@?[a-zA-Z][a-zA-Z0-9_]{4,31}$/.test(v):type==='WhatsApp'?international.test(digits):type==='手机'?mobile.test(digits)||international.test(digits):false;}
 const beijingDate=(now=new Date())=>new Date(now.getTime()+28800000).toISOString().slice(0,10);
 const lastDate=(now=new Date())=>beijingDate(new Date(now.getTime()+30*86400000));
 function time(date,slot,now=new Date()){if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||!/^((1\d|20):(00|30))$/.test(slot))return '请选择演示日期和10:00–20:30之间的时段。';const selected=new Date(date+'T'+slot+':00+08:00');if(!Number.isFinite(selected.getTime())||beijingDate(selected)!==date)return '请选择有效的演示日期。';if(date<beijingDate(now)||date>lastDate(now))return '请选择未来30天内的演示日期。';if(new Date(date+'T00:00:00Z').getUTCDay()===0)return '周日暂不安排演示，请选择周一至周六。';if(selected<=now)return '该时段已过，请选择之后的时段。';return '';}
 const checks={meaningful,issue,industry,contact,time,beijingDate,lastDate};if(typeof module!=='undefined')module.exports=checks;else root.FormChecks=checks;
})(typeof window!=='undefined'?window:globalThis);
