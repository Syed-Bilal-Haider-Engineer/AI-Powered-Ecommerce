'use client';

import { Package, ShoppingCart, Users } from 'lucide-react';

import StatCard from '@/src/shared/ui/StateCard';

// This is mock data for demonstration purposes. In a real application, you would fetch this data from your backend API.
export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-amber-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Header */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 p-8 mb-8 shadow-xl">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent_30%)]" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-slate-200 backdrop-blur">
                Admin Panel
              </span>

              <h1 className="mt-4 text-4xl font-bold tracking-tight text-white">
                Dashboard
              </h1>

              <p className="mt-2 text-slate-300">
                Welcome back, Admin. Here's what's happening today.
              </p>
            </div>
          </div>
        </div>

// this is mock demo, we will replace it with real data from backend in the next steps
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          <div className="transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
            <StatCard
              label="Total Orders"
              value={10}
              sub="All time orders"
              icon={ShoppingCart}
              trend={12}
              color="#C8A96E"
            />
          </div>

          <div className="transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
            <StatCard
              label="Total Users"
              value={10}
              sub="Registered accounts"
              icon={Users}
              trend={8}
              color="#60A5FA"
            />
          </div>

          <div className="transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
            <StatCard
              label="Total Products"
              value={10}
              icon={Package}
              trend={-2}
              color="#A78BFA"
            />
          </div>
        </div>
      </div>
    </div>
  );
}