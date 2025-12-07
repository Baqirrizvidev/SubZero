import { db } from "../db"; // Database is still back at root, so keep double dot
import { subscriptions } from "../db/schema";
// 👇 NOTICE THE CHANGE: Added "/ui" to the path
import { AddSubDialog } from "./components/ui/add-sub-dialog";
import { SubscriptionCard } from "./components/ui/sub-card";
import { desc } from "drizzle-orm";

export const dynamic = 'force-dynamic'; 

export default async function Home() {
  const subs = await db.select().from(subscriptions).orderBy(desc(subscriptions.createdAt));

  const totalMonthly = subs.reduce((acc, sub) => acc + sub.price, 0) / 100;

  return (
    <main className="min-h-screen bg-slate-50 p-8 font-sans">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">SubZero</h1>
            <p className="text-slate-500">Manage your recurring expenses.</p>
          </div>
          <AddSubDialog />
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="text-sm font-medium text-slate-500">Total Monthly Cost</h3>
            <div className="text-3xl font-bold text-slate-900 mt-2">${totalMonthly.toFixed(2)}</div>
          </div>
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
             <h3 className="text-sm font-medium text-slate-500">Active Subscriptions</h3>
             <div className="text-3xl font-bold text-slate-900 mt-2">{subs.length}</div>
          </div>
        </div>

        {/* Subscriptions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {subs.map((sub) => (
            <SubscriptionCard key={sub.id} sub={sub} />
          ))}
          
          {subs.length === 0 && (
            <div className="col-span-full text-center py-20 text-slate-400 border-2 border-dashed border-slate-200 rounded-xl">
              No subscriptions found. Click "Add Subscription" to start.
            </div>
          )}
        </div>

      </div>
    </main>
  );
}