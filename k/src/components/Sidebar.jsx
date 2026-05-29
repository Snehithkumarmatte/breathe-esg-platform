import {Link} from "react-router-dom";
export default function Sidebar(){return <div className="w-64 min-h-screen bg-green-800 text-white p-4">
<h2 className="text-2xl font-bold mb-4">ESG Platform</h2>
<div className="space-y-2 flex flex-col">
<Link to="/">Dashboard</Link>
<Link to="/upload">Upload</Link>
<Link to="/companies">Companies</Link>
<Link to="/reviews">Reviews</Link>
<Link to="/audits">Audit Logs</Link>
</div></div>}