import {BrowserRouter,Routes,Route} from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Dashboard from "../pages/Dashboard";
import Upload from "../pages/Upload";
import Companies from "../pages/Companies";
import Reviews from "../pages/Reviews";
import AuditLogs from "../pages/AuditLogs";
export default function AppRoutes(){return <BrowserRouter><Routes><Route path="/" element={<MainLayout/>}><Route index element={<Dashboard/>}/><Route path="upload" element={<Upload/>}/><Route path="companies" element={<Companies/>}/><Route path="reviews" element={<Reviews/>}/><Route path="audits" element={<AuditLogs/>}/></Route></Routes></BrowserRouter>}