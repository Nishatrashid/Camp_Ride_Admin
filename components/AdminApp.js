"use client";

import { useEffect, useMemo, useState } from "react";
import {
  LayoutDashboard, Users, UserRound, CarFront, CircleDollarSign,
  MessageSquareWarning, BarChart3, Settings, Menu, Bell, Search,
  MapPin, Plus, RefreshCw, Check, X, LogOut
} from "lucide-react";
import StatusBadge from "./StatusBadge";
import {
  demoDrivers, demoPassengers, demoRides, demoPayments, demoComplaints
} from "@/lib/demoData";
import { CampRideFacade } from "@/lib/patterns/facade/CampRideFacade";
import { DriverService } from "@/services/DriverService";
import { ComplaintService } from "@/services/ComplaintService";
import { ReportFactory } from "@/lib/patterns/report/ReportFactory";

const nav = [
  ["Dashboard", LayoutDashboard],
  ["Passengers", Users],
  ["Drivers", UserRound],
  ["Rides", CarFront],
  ["Payments", CircleDollarSign],
  ["Complaints", MessageSquareWarning],
  ["Reports & Analytics", BarChart3],
  ["System Settings", Settings]
];

export default function AdminApp() {
  const [authenticated, setAuthenticated] = useState(false);
  const [page, setPage] = useState("Dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [drivers, setDrivers] = useState(demoDrivers);
  const [passengers, setPassengers] = useState(demoPassengers);
  const [rides, setRides] = useState(demoRides);
  const [payments, setPayments] = useState(demoPayments);
  const [complaints, setComplaints] = useState(demoComplaints);
  const [source, setSource] = useState("Demo Data");

  useEffect(() => {
    const facade = new CampRideFacade();
    facade.getDashboardData().then(data => {
      const hasReal = Object.values(data).some(arr => arr.length > 0);
      if (!hasReal) return;
      if (data.drivers.length) setDrivers(data.drivers);
      if (data.passengers.length) setPassengers(data.passengers);
      if (data.rides.length) setRides(data.rides);
      if (data.payments.length) setPayments(data.payments);
      if (data.complaints.length) setComplaints(data.complaints);
      setSource("Supabase");
    }).catch(() => {});
  }, []);

  if (!authenticated) {
    return <Login onLogin={() => setAuthenticated(true)} />;
  }

  const revenue = payments
    .filter(p => ["Completed","Paid"].includes(p.status))
    .reduce((s,p) => s + Number(p.amount || 0), 0);

  const content = {
    "Dashboard": <Dashboard drivers={drivers} rides={rides} payments={payments} complaints={complaints} revenue={revenue} source={source} />,
    "Passengers": <Passengers data={passengers} />,
    "Drivers": <Drivers data={drivers} setData={setDrivers} source={source} />,
    "Rides": <Rides data={rides} />,
    "Payments": <Payments data={payments} />,
    "Complaints": <Complaints data={complaints} setData={setComplaints} source={source} />,
    "Reports & Analytics": <Reports rides={rides} payments={payments} drivers={drivers} />,
    "System Settings": <SettingsPanel />
  }[page];

  return (
    <div className="min-h-screen">
      {mobileOpen && <div className="fixed inset-0 z-40 bg-black/30 lg:hidden" onClick={() => setMobileOpen(false)} />}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 border-r border-line bg-white transition-transform ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}>
        <div className="flex h-20 items-center gap-3 px-5">
          <div className="grid h-10 w-10 place-items-center rounded-2xl bg-brand font-black text-white">C</div>
          <div>
            <div className="text-lg font-black">CampRide</div>
            <div className="text-[10px] font-bold uppercase tracking-[.2em] text-slate-400">Admin Portal</div>
          </div>
        </div>
        <div className="px-5 pt-3 text-[10px] font-bold uppercase tracking-[.18em] text-slate-400">Metropolitan University</div>
        <nav className="space-y-1 p-3">
          {nav.map(([name, Icon]) => (
            <button key={name} onClick={() => { setPage(name); setMobileOpen(false); }}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold ${page === name ? "bg-[#F0EEFF] text-brand" : "text-slate-600 hover:bg-cloud"}`}>
              <Icon size={18} /> {name}
            </button>
          ))}
        </nav>
        <div className="absolute bottom-0 w-full border-t border-line p-3">
          <button onClick={() => setAuthenticated(false)} className="btn-light w-full"><LogOut size={16}/> Sign out</button>
        </div>
      </aside>

      <main className="lg:pl-64">
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-line bg-white/95 px-4 backdrop-blur md:px-7">
          <div className="flex items-center gap-3">
            <button className="btn-light p-2.5 lg:hidden" onClick={() => setMobileOpen(true)}><Menu size={18}/></button>
            <div>
              <h1 className="text-xl font-black md:text-2xl">{page}</h1>
              <p className="hidden text-xs text-muted sm:block">Sylhet ride-sharing operations · Metropolitan University</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className={`hidden rounded-full px-3 py-1 text-xs font-bold sm:inline ${source === "Supabase" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>{source}</span>
            <button className="btn-light hidden md:flex"><Search size={16}/> Search</button>
            <button className="btn-light p-2.5"><Bell size={18}/></button>
            <div className="grid h-9 w-9 place-items-center rounded-full bg-[#EAE7FF] text-sm font-black text-brand">AD</div>
          </div>
        </header>
        <section className="p-4 md:p-7">{content}</section>
      </main>
    </div>
  );
}

function Login({ onLogin }) {
  const [email, setEmail] = useState("admin@campride.com");
  const [password, setPassword] = useState("admin123");
  return (
    <div className="grid min-h-screen place-items-center bg-cloud p-4">
      <div className="card w-full max-w-md p-7">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-brand text-xl font-black text-white">C</div>
        <h1 className="mt-5 text-center text-2xl font-black">CampRide Admin</h1>
        <p className="mt-1 text-center text-sm text-muted">Metropolitan University · Sylhet</p>
        <div className="mt-7">
          <label className="label">Email</label>
          <input className="input" value={email} onChange={e => setEmail(e.target.value)} />
        </div>
        <div className="mt-4">
          <label className="label">Password</label>
          <input className="input" type="password" value={password} onChange={e => setPassword(e.target.value)} />
        </div>
        <button onClick={onLogin} className="btn-primary mt-6 w-full">Sign in</button>
        <p className="mt-4 text-center text-xs text-slate-400">Demo login accepts any email/password.</p>
      </div>
    </div>
  );
}

function Dashboard({ drivers, rides, complaints, revenue, source }) {
  const activeDrivers = drivers.filter(d => d.status === "Approved").length;
  const activeRides = rides.filter(r => ["Ongoing","Searching"].includes(r.status)).length;
  const openComplaints = complaints.filter(c => c.status === "Open").length;
  return (
    <div className="space-y-6">
      <div className="card bg-gradient-to-r from-[#665CF6] to-[#8E87FF] p-6 text-white">
        <div className="flex flex-col justify-between gap-4 md:flex-row">
          <div>
            <p className="text-sm opacity-80">Welcome back, Admin</p>
            <h2 className="mt-1 text-3xl font-black">CampRide Operations</h2>
            <p className="mt-2 text-sm opacity-85">Manage student rides across Sylhet and Metropolitan University.</p>
          </div>
          <div className="flex items-center gap-2 text-sm"><MapPin size={17}/> Sylhet, Bangladesh</div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[["Today's Revenue",`৳${revenue.toLocaleString()}`],["Total Rides",rides.length],["Active Drivers",activeDrivers],["Open Complaints",openComplaints]].map(([label,value]) => (
          <div className="card p-5" key={label}><p className="text-sm font-semibold text-muted">{label}</p><div className="mt-2 text-2xl font-black">{value}</div><p className="mt-2 text-xs text-emerald-600">Live portal metric</p></div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <div className="card p-5">
          <h3 className="font-black">Ride Activity</h3><p className="text-xs text-muted">Demo weekly activity chart</p>
          <div className="mt-8 flex h-48 items-end gap-3">
            {[42,58,46,73,64,89,78].map((v,i) => <div className="flex h-full flex-1 flex-col justify-end" key={i}><div className="rounded-t-lg bg-brand" style={{height:`${v}%`}}/><small className="mt-2 text-center text-slate-400">{["Mon","Tue","Wed","Thu","Fri","Sat","Sun"][i]}</small></div>)}
          </div>
        </div>
        <div className="card p-5">
          <h3 className="font-black">Operational Status</h3><p className="text-xs text-muted">Current dashboard summary</p>
          <div className="mt-6 space-y-5">
            {[["Approved drivers",activeDrivers],["Active rides",activeRides],["Open complaints",openComplaints],["Data source",source]].map(([a,b]) => <div key={a} className="flex items-center justify-between border-b border-line pb-4 text-sm"><span className="font-semibold text-slate-600">{a}</span><b>{b}</b></div>)}
          </div>
        </div>
      </div>
      <RidesTable data={rides.slice(0,5)} title="Recent Rides" />
    </div>
  );
}

function SearchBox({ q, setQ, placeholder }) {
  return <div className="relative max-w-xl"><Search className="absolute left-3 top-3 text-slate-400" size={17}/><input className="input pl-10" value={q} onChange={e => setQ(e.target.value)} placeholder={placeholder}/></div>;
}

function Passengers({ data }) {
  const [q,setQ] = useState("");
  const list = data.filter(p => `${p.name} ${p.email || ""} ${p.student_id || ""}`.toLowerCase().includes(q.toLowerCase()));
  return <div className="space-y-5"><div className="card p-4"><SearchBox q={q} setQ={setQ} placeholder="Search passenger..."/></div><div className="card overflow-x-auto"><table className="w-full min-w-[850px] text-sm"><thead className="bg-cloud text-left text-xs uppercase text-muted"><tr><th className="px-5 py-3">Student</th><th>Department</th><th>Pickup</th><th>Phone</th><th>Rides</th><th>Status</th></tr></thead><tbody>{list.map(p => <tr className="border-t border-line" key={p.id}><td className="px-5 py-4"><b>{p.name}</b><div className="text-xs text-muted">{p.student_id}</div></td><td>{p.department || "-"}</td><td>{p.pickup_location || "-"}</td><td>{p.phone || "-"}</td><td>{p.total_rides || 0}</td><td><StatusBadge status={p.status}/></td></tr>)}</tbody></table></div></div>;
}

function Drivers({ data, setData, source }) {
  const [q,setQ] = useState("");
  const service = new DriverService();
  const list = data.filter(d => `${d.name} ${d.phone || ""} ${d.vehicle_number || ""}`.toLowerCase().includes(q.toLowerCase()));
  async function change(id,status) {
    if (source === "Supabase") {
      try { await service.updateStatus(id,status); } catch {}
    }
    setData(prev => prev.map(d => d.id === id ? {...d,status} : d));
  }
  return <div className="space-y-5"><div className="card p-4"><SearchBox q={q} setQ={setQ} placeholder="Search driver..."/></div><div className="card overflow-x-auto"><table className="w-full min-w-[920px] text-sm"><thead className="bg-cloud text-left text-xs uppercase text-muted"><tr><th className="px-5 py-3">Driver</th><th>Vehicle</th><th>Rating</th><th>Rides</th><th>Status</th><th>Actions</th></tr></thead><tbody>{list.map(d => <tr className="border-t border-line" key={d.id}><td className="px-5 py-4"><b>{d.name}</b><div className="text-xs text-muted">{d.phone}</div></td><td><b>{d.vehicle_model || d.vehicle_type || "-"}</b><div className="text-xs text-muted">{d.vehicle_number || "-"}</div></td><td>⭐ {d.rating || 0}</td><td>{d.total_rides || 0}</td><td><StatusBadge status={d.status}/></td><td>{d.status === "Pending" && <div className="flex gap-2"><button onClick={()=>change(d.id,"Approved")} className="rounded-lg p-2 text-emerald-600 hover:bg-emerald-50"><Check size={17}/></button><button onClick={()=>change(d.id,"Blocked")} className="rounded-lg p-2 text-red-600 hover:bg-red-50"><X size={17}/></button></div>}</td></tr>)}</tbody></table></div></div>;
}

function Rides({ data }) { return <RidesTable data={data} title="Ride Management" />; }

function RidesTable({ data, title }) {
  return <div className="card overflow-x-auto"><div className="border-b border-line p-5"><h3 className="font-black">{title}</h3><p className="text-xs text-muted">Pickup and destination activity</p></div><table className="w-full min-w-[900px] text-sm"><thead className="bg-cloud text-left text-xs uppercase text-muted"><tr><th className="px-5 py-3">Ride</th><th>Passenger</th><th>Driver</th><th>Route</th><th>Fare</th><th>Payment</th><th>Status</th></tr></thead><tbody>{data.map(r => <tr className="border-t border-line" key={r.id}><td className="px-5 py-4 font-bold">{r.id}</td><td>{r.passenger_name}</td><td>{r.driver_name}</td><td>{r.pickup_location} → {r.destination}</td><td className="font-bold">৳{Number(r.fare || 0).toLocaleString()}</td><td><StatusBadge status={r.payment_status}/></td><td><StatusBadge status={r.status}/></td></tr>)}</tbody></table></div>;
}

function Payments({ data }) {
  const total = data.filter(p => ["Completed","Paid"].includes(p.status)).reduce((s,p)=>s+Number(p.amount||0),0);
  return <div className="space-y-5"><div className="grid gap-4 md:grid-cols-3"><Metric label="Collected" value={`৳${total.toLocaleString()}`}/><Metric label="Transactions" value={data.length}/><Metric label="Methods" value="bKash · Nagad · Cash"/></div><div className="card overflow-x-auto"><table className="w-full min-w-[850px] text-sm"><thead className="bg-cloud text-left text-xs uppercase text-muted"><tr><th className="px-5 py-3">Payment</th><th>Ride</th><th>Passenger</th><th>Amount</th><th>Method</th><th>Transaction</th><th>Status</th></tr></thead><tbody>{data.map(p => <tr className="border-t border-line" key={p.id}><td className="px-5 py-4 font-bold">{p.id}</td><td>{p.ride_id}</td><td>{p.passenger_name}</td><td className="font-bold">৳{p.amount}</td><td>{p.payment_method}</td><td className="text-xs text-muted">{p.transaction_id}</td><td><StatusBadge status={p.status}/></td></tr>)}</tbody></table></div></div>;
}

function Complaints({ data, setData, source }) {
  const service = new ComplaintService();
  async function resolve(id) {
    if (source === "Supabase") {
      try { await service.resolve(id); } catch {}
    }
    setData(prev => prev.map(c => c.id === id ? {...c,status:"Resolved"} : c));
  }
  return <div className="grid gap-4 lg:grid-cols-2">{data.map(c => <div className="card p-5" key={c.id}><div className="flex justify-between gap-4"><div><div className="text-xs font-bold text-muted">{c.id}</div><h3 className="mt-2 font-black">{c.subject}</h3><p className="mt-1 text-sm text-muted">{c.passenger_name}</p></div><StatusBadge status={c.status}/></div><p className="mt-4 text-sm text-slate-600">{c.description}</p><div className="mt-5 flex items-center justify-between border-t border-line pt-4"><span className="text-xs font-bold">{c.priority} priority</span>{c.status !== "Resolved" && <button className="btn-soft" onClick={()=>resolve(c.id)}>Resolve</button>}</div></div>)}</div>;
}

function Reports({ rides, payments, drivers }) {
  const cards = [
    ["daily-rides","Daily Ride Report",rides],
    ["revenue","Revenue Report",payments],
    ["driver-performance","Driver Performance",drivers]
  ];
  return <div className="grid gap-5 md:grid-cols-3">{cards.map(([type,title,rows]) => {
    const report = ReportFactory.create(type,rows).generate();
    return <div className="card p-6" key={type}><BarChart3 className="text-brand"/><h3 className="mt-5 font-black">{title}</h3><p className="mt-2 text-sm text-muted">{type==="revenue" ? `Revenue: ৳${report.total.toLocaleString()}` : `Rows: ${report.count}`}</p><button className="btn-light mt-5 w-full">Generate Report</button></div>
  })}</div>;
}

function SettingsPanel() {
  return <div className="grid gap-5 lg:grid-cols-2"><div className="card p-6"><h3 className="font-black">University Settings</h3><label className="label mt-5">University</label><input className="input" value="Metropolitan University" readOnly/><label className="label mt-4">Operating Area</label><input className="input" value="Sylhet Metropolitan Area" readOnly/></div><div className="card p-6"><h3 className="font-black">Fare Configuration</h3><label className="label mt-5">Base Fare</label><input className="input" value="৳50" readOnly/><label className="label mt-4">Per KM</label><input className="input" value="৳20" readOnly/><label className="label mt-4">Waiting / Minute</label><input className="input" value="৳2" readOnly/></div></div>;
}

function Metric({label,value}) {
  return <div className="card p-5"><div className="text-xs font-bold uppercase text-muted">{label}</div><div className="mt-2 text-2xl font-black">{value}</div></div>;
}
