const DEMO={
 teams:[
  {number:"7046U",name:"Orbital 7046U",city:"Collierville",region:"Tennessee"},
  {number:"123A",name:"Example A",city:"Memphis",region:"Tennessee"},
  {number:"456B",name:"Example B",city:"Nashville",region:"Tennessee"},
  {number:"789C",name:"Example C",city:"Knoxville",region:"Tennessee"}
 ],
 events:[
  {name:"Override Kickoff",region:"Tennessee",season:"2026-2027"},
  {name:"Regional Championship",region:"Tennessee",season:"2026-2027"},
  {name:"State Championship",region:"Tennessee",season:"2026-2027"}
 ]
};
const out=(status,body)=>({statusCode:status,headers:{"content-type":"application/json","cache-control":"no-store"},body:JSON.stringify(body)});
exports.handler=async(event)=>{
 const base=process.env.VEX_API_BASE_URL,token=process.env.VEX_API_TOKEN;
 if(!base||!token)return out(200,{mode:"demo",...DEMO});
 try{
  const h={accept:"application/json",authorization:`Bearer ${token}`};
  const get=async(path)=>{const r=await fetch(base.replace(/\/$/,"")+path,{headers:h});if(!r.ok)throw new Error(`VEX source returned ${r.status}`);return r.json()};
  const [teams,events]=await Promise.all([get("/teams"),get("/events")]);
  return out(200,{mode:"vex",teams,events});
 }catch(e){return out(200,{mode:"demo",error:"VEX source unavailable; showing demo data.",...DEMO})}
};
