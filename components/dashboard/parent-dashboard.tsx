"use client";

import { motion } from "motion/react";
import { BookOpen, Clock, Star, TrendingUp, Users, Download } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import type { DashboardStats } from "@/types";

const weeklyData = [
  { day: "Mon", minutes: 25 },
  { day: "Tue", minutes: 40 },
  { day: "Wed", minutes: 30 },
  { day: "Thu", minutes: 55 },
  { day: "Fri", minutes: 45 },
  { day: "Sat", minutes: 60 },
  { day: "Sun", minutes: 35 },
];

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  color: string;
  delay?: number;
}

function StatCard({ title, value, icon, color, delay = 0 }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="rounded-3xl bg-white p-6 shadow-kid dark:bg-card"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-kid-text/60">{title}</p>
          <p className="mt-1 font-heading text-3xl font-bold text-kid-text">{value}</p>
        </div>
        <div className={`flex size-12 items-center justify-center rounded-2xl ${color}`}>
          {icon}
        </div>
      </div>
    </motion.div>
  );
}

export function ParentDashboard({ stats }: { stats: DashboardStats }) {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-3xl font-bold text-kid-text">Dashboard</h1>
        <p className="mt-1 text-kid-text/70">Overview of your family&apos;s reading activity</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5">
        <StatCard title="Total Children" value={stats.totalChildren} icon={<Users className="size-6 text-kid-primary" />} color="bg-kid-primary/10" delay={0} />
        <StatCard title="Books Read" value={stats.booksRead} icon={<BookOpen className="size-6 text-kid-accent" />} color="bg-kid-accent/10" delay={0.05} />
        <StatCard title="Reading Time" value={`${stats.readingTimeMinutes}m`} icon={<Clock className="size-6 text-kid-secondary" />} color="bg-kid-secondary/10" delay={0.1} />
        <StatCard title="Achievements" value={stats.achievements} icon={<Star className="size-6 text-kid-pink" />} color="bg-kid-pink/10" delay={0.15} />
        <StatCard title="Downloaded" value={stats.downloadedBooks} icon={<Download className="size-6 text-violet-500" />} color="bg-violet-100" delay={0.2} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="rounded-3xl bg-white p-6 shadow-kid dark:bg-card"
        >
          <div className="mb-4 flex items-center gap-2">
            <TrendingUp className="size-5 text-kid-primary" />
            <h2 className="font-heading text-lg font-bold">Weekly Progress</h2>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e8e0d4" />
              <XAxis dataKey="day" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="minutes" fill="#7C3AED" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="rounded-3xl bg-white p-6 shadow-kid dark:bg-card"
        >
          <h2 className="font-heading text-lg font-bold">Recent Reading</h2>
          <div className="mt-4 space-y-3">
            {["The Magic Tree House", "Cosmic Puppy Adventures", "Dragon's First Flight"].map((title, i) => (
              <div key={title} className="flex items-center gap-3 rounded-2xl bg-kid-bg p-3">
                <span className="text-2xl">{["🌳", "🐶", "🐉"][i]}</span>
                <div className="flex-1">
                  <p className="font-semibold text-kid-text">{title}</p>
                  <p className="text-xs text-kid-text/60">Read today</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
