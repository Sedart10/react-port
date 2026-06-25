"use client";
import { Welcome } from "@/components/home/Welcome";
import {Status} from "@/components/home/Status";  

export default function Home() {
  return (
    <main className="bg-gradient-to-b from-black via-gray-900 to-black">
      <Welcome />
      <Status />
    </main>
  );  
}