'use client'

// 👇 CHANGED: Using "./" imports
import { Card, CardContent, CardHeader, CardTitle } from "./card";
import { Button } from "./button";
import { Badge } from "./badge"; // Make sure you have badge.tsx in the folder!

// 👇 CHANGED: Up two levels to 'app/actions.ts'
import { deleteSubscription } from "../../actions";
import { Trash2 } from "lucide-react";

export function SubscriptionCard({ sub }: { sub: any }) {
  const price = (sub.price / 100).toFixed(2);
  const date = new Date(sub.renewalDate).toLocaleDateString();

  return (
    <Card className="hover:shadow-lg transition-shadow border-slate-200">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-lg font-bold text-slate-800">{sub.name}</CardTitle>
        <Badge variant="secondary" className="bg-slate-100 text-slate-600">{sub.category}</Badge>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-indigo-600">${price}<span className="text-sm text-slate-400 font-normal">/mo</span></div>
        <p className="text-xs text-slate-500 mt-1">Renews on {date}</p>
        
        <div className="mt-4 flex justify-end">
          <Button 
            variant="ghost" 
            size="icon" 
            className="text-red-400 hover:text-red-600 hover:bg-red-50"
            onClick={() => deleteSubscription(sub.id)}
          >
            <Trash2 size={16} />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}