import React from "react";
import { Navbar } from "@/components/Navbar";
import { NotFoundStage } from "@/components/NotFoundStage";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-[#150D18]">
      <Navbar />
      <NotFoundStage />
    </div>
  );
}
