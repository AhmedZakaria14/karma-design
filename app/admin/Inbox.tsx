import {useEffect,useState} from "react";
import type {SupabaseClient} from "@supabase/supabase-js";

type RequestRow = {
 ref:string; created_at:string; name:string; phone:string; project_type:string;
 location:string; area:string; budget:string; reference_project:string; details:string; contacted:boolean;
};
const date = new Intl.DateTimeFormat("ar-EG",{dateStyle:"medium",timeStyle:"short",timeZone:"Africa/Cairo"});
const size=12;
export default function Inbox({db}:{db:SupabaseClient}){
 const [rows,setRows]=useState<RequestRow[]>([]);
 const [filter,filterBy]=useState("all");
 const [page,go]=useState(0);
 const [total,count]=useState(0);
 const [version,reload]=useState(0);
 const [loading,load]=useState(true);
 const [saving,save]=useState(false);
 const [error,fail]=useState("");
 useEffect(()=>{
   let active=true;
   load(true);fail("");
   let query=db.from("inquiries").select("*",{count:"exact"});
   if(filter!=="all") query=query.eq("contacted",filter==="done");
   query.order("created_at",{ascending:false}).order("ref").range(page*size,(page+1)*size-1)
   .then(result=>{
      if(!active)return;
      if(result.error) fail("تعذر تحميل الطلبات. حاول التحديث.");
      if(!result.error && page && !result.data.length){go(page-1);return;}
      setRows(result.data??[]);count(result.count??0);load(false);
   });
   return ()=>{active=false};
 },[db,page,version,filter]);
 async function toggle(row:RequestRow){
   save(true);
   const result=await db.from("inquiries").update({contacted:!row.contacted})
     .eq("ref",row.ref).select("ref").single();
   if(result.error)fail("لم يتم تحديث حالة الطلب. حاول مرة أخرى.");
   else reload(v=>v+1);
   save(false);
 }
 return <div className="inbox">
  <h1>طلبات التواصل</h1>
  <div className="requestTools">
   <select aria-label="حالة التواصل" value={filter} disabled={saving} onChange={e=>{filterBy(e.target.value);go(0)}}>
    <option value="all">كل الطلبات</option><option value="new">جديدة</option><option value="done">تم التواصل</option>
   </select>
   <button disabled={saving||loading} onClick={()=>{go(0);reload(v=>v+1)}}>تحديث</button>
  </div>
  {error && <p role="alert">{error}</p>}
  <p role="status">{loading?"جارٍ تحميل الطلبات…":total?"عدد الطلبات · "+total+" — الأحدث أولًا":error?"":"لا توجد طلبات هنا حاليًا."}</p>
  {!loading && rows.map(r=>{
    const phone=r.phone.replace(/[٠-٩]/g,n=>String(n.charCodeAt(0)-1632)).replace(/[^0-9+]/g,"");
    return <details key={r.ref}>
     <summary>
      <bdi>{r.name}</bdi> · <bdi>{r.project_type}</bdi>
      <span className={r.contacted?"answered":"fresh"}>{r.contacted?"تم التواصل":"جديد"}</span>
      <small><bdi dir="ltr">{r.phone}</bdi> · {date.format(new Date(r.created_at))}</small>
     </summary>
     <dl>{[["رقم الطلب",r.ref],["الموقع",r.location],["المساحة",r.area],["الميزانية",r.budget],["المشروع المرجعي",r.reference_project],["التفاصيل",r.details]].map(([label,value])=>value?<div key={label}><dt>{label}</dt><dd dir="auto">{value}</dd></div>:null)}</dl>
     <div className="requestTools">
      {phone && <a href={"tel:"+phone}>اتصال</a>}
      <button disabled={saving} onClick={()=>toggle(r)}>{r.contacted?"إعادة للجديدة":"تم التواصل مع العميل"}</button>
     </div>
    </details>
  })}
  {total>size && <div className="requestTools">
    <button disabled={saving||loading||page===0} onClick={()=>go(page-1)}>السابق</button>
    <span>{page+1} / {Math.ceil(total/size)}</span>
    <button disabled={saving||loading||(page+1)*size>=total} onClick={()=>go(page+1)}>التالي</button>
  </div>}
 </div>
}
