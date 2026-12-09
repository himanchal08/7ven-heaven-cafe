import React from "react";
import { Navbar } from "@/components/Navbar";
import { NotFoundStage } from "@/components/NotFoundStage";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-night">
      <Navbar />
      <NotFoundStage />
    </div>
  );
}
