"use client";


import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useState } from "react";
export default function ImageTabs() {
   const[activeTab,setActiveTab]=useState("organize");
  return (
    <section className="border-t py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-6xl">
              <div className="flex gap-2 justify-center mb-8">
                <Button onClick={()=>{setActiveTab("organize")}} className={`rounded-lg px-6 py-3 text-sm font-medium transition-colors ${activeTab==="organize" ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-700"}`}>Organize Application</Button>
                <Button onClick={()=>{setActiveTab("hired")}} className={`rounded-lg px-6 py-3 text-sm font-medium transition-colors ${activeTab==="hired" ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-700"}`}>Get hired</Button>
                <Button onClick={()=>{setActiveTab("boards")}} className={`rounded-lg px-6 py-3 text-sm font-medium transition-colors ${activeTab==="boards" ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-700"}`}>Manage Boards</Button>
              </div>
              <div className="relative mx-auto max-w-5xl overflow-hidden rouded-lg border border-gray-200 shadow-xl">
                {activeTab === "organize" && <Image src="/hero-images/hero1.png" height={1200} width={800} alt="Organize Application"/>}
                {activeTab === "hired" && <Image src="/hero-images/hero2.png" height={1200} width={800} alt="Get hired"/>}
                {activeTab === "boards" && <Image src="/hero-images/hero3.png" height={1200} width={800} alt="Manage Boards"/>}
              </div>
            </div>
          </div>
        </section>
      
  )
}