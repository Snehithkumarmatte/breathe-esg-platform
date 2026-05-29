import {useEffect,useState} from "react";
import api from "../api/client";
import KPICard from "../components/KPICard";
export default function Dashboard(){
 const [kpis,setKpis]=useState(null);
 useEffect(()=>{api.get("emissions/kpis/").then(r=>setKpis(r.data)).catch(console.error)},[]);
 if(!kpis) return <div>Loading...</div>;
 return <div><h1 className="text-4xl font-bold mb-6">ESG Dashboard</h1>
 <div className="grid grid-cols-3 gap-4">
 <KPICard title="Total Emissions" value={kpis.total_emissions_kg_co2e}/>
 <KPICard title="Emission Records" value={kpis.total_emission_records}/>
 <KPICard title="Highest Category" value={kpis.highest_emitting_category}/>
 </div></div>
}