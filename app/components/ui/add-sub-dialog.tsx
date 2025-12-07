'use client'

import { useState } from "react";
// 👇 CHANGED: All these are now "./" because they are in the same folder
import { Button } from "./button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./dialog";
import { Input } from "./input";
import { Label } from "./label";

// 👇 CHANGED: We go up two levels to find actions.ts inside 'app'
import { addSubscription } from "../../actions"; 
import { Plus } from "lucide-react";

export function AddSubDialog() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2 bg-indigo-600 hover:bg-indigo-700 text-white">
          <Plus size={16} /> Add Subscription
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add New Subscription</DialogTitle>
        </DialogHeader>
        <form 
          action={async (formData) => {
            await addSubscription(formData);
            setOpen(false);
          }} 
          className="grid gap-4 py-4"
        >
          <div className="grid gap-2">
            <Label htmlFor="name">Service Name</Label>
            <Input id="name" name="name" placeholder="Netflix, Spotify..." required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="price">Monthly Cost ($)</Label>
            <Input id="price" name="price" type="number" step="0.01" placeholder="14.99" required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="category">Category</Label>
            <Input id="category" name="category" placeholder="Entertainment" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="date">Renewal Date</Label>
            <Input id="date" name="date" type="date" required />
          </div>
          <Button type="submit" className="w-full">Save Subscription</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}