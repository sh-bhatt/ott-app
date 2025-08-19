// @ts-nocheck
'use client'

import Header from "./components/header";
import Sidebar from "./components/sidebar";

export default function HomeLayout({ children }) {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex flex-col flex-1 overflow-y-auto">
        <Header />
        <main className="p-4 flex-1">{children}</main>
      </div>
    </div>
  );
}
