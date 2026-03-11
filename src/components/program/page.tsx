"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Users, Calendar, Users2, MoreVertical } from "lucide-react";
import { Button } from "@/components/ui/button";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function ProgramPage() {
  const [programs, setPrograms] = useState<any[]>([]);

  useEffect(() => {
    const fetchPrograms = async () => {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts");
        const data = await res.json();

        
        const formattedPrograms = data.slice(0, 9).map((post: any) => ({
          
          id: post.id,
          title: post.title,
          description: post.body,
          trainees: Math.floor(Math.random() * 50) + 10,
          duration: `${Math.floor(Math.random() * 6) + 1} months`,
          cohorts: Math.floor(Math.random() * 5) + 1,
        }));

        setPrograms(formattedPrograms);
      } catch (error) {
        console.error("Error fetching programs:", error);
      }
    };

    fetchPrograms();
  }, []);

  return (
    <div className="flex  justify-center h-[calc(100vh-120px)]">
      <div className="bg-white  rounded-[6px] shadow-md w-full max-w-6xl p-6 flex flex-col">
        
        
        <div className="flex items-center justify-between mb-7 flex-wrap gap-4">
          <input
            type="text"
            placeholder="Search"
            className="w-full sm:w-80 h-11 px-3 rounded-[6px] border border-[#D0D5DD] bg-white text-[#101828] placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-[#D0D5DD]"
          />

          <button className="bg-[#142854] text-white text-sm px-5 h-11 rounded-md hover:bg-blue-800 transition">
            Create program
          </button>
        </div>

        
        <div
          style={{ msOverflowStyle: "none" }}
          className="flex-1 overflow-y-auto program-scroll pr-2"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {programs.map((program) => (
              <div
                key={program.id}
                className="w-full min-h-56 rounded-[6px] px-5 py-6 bg-white border border-gray-200 flex flex-col gap-4 relative"
              >

                
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute top-4 right-4 h-6 w-6 p-0"
                    >
                      <MoreVertical className="h-4 w-4 text-[#98A2B3]" />
                    </Button>
                  </DropdownMenuTrigger>

                  <DropdownMenuContent
                    align="end"
                    className="w-40 rounded p-1 flex flex-col gap-1"
                  >
                    <DropdownMenuItem className="text-sm cursor-pointer">
                      <Link href={`/program/${program.id}`}>View Program</Link>
                    </DropdownMenuItem>

                    <DropdownMenuItem className="text-sm cursor-pointer">
                      Edit Program
                    </DropdownMenuItem>

                    <DropdownMenuItem className="text-sm text-red-600 cursor-pointer">
                      Delete Program
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                
                <h3 className="text-[16px] font-semibold text-gray-800">
                  {program.title}
                </h3>

                
                <p className="text-[13px] text-gray-500 line-clamp-3">
                  {program.description}
                </p>

               
                <div className="flex flex-wrap gap-2 mt-2">

                  <div className="flex items-center gap-2 text-black bg-[#F0F2F4] px-3 py-1 rounded-full text-[12px]">
                    <Users className="w-3 h-3" />
                    {program.trainees} trainees
                  </div>

                  <div className="flex items-center gap-2 text-black bg-[#F0F2F4] px-3 py-1 rounded-full text-[12px]">
                    <Calendar className="w-3 h-3" />
                    {program.duration}
                  </div>

                  <div className="flex items-center gap-2 text-black bg-[#F0F2F4] px-3 py-1 rounded-full text-[12px]">
                    <Users2 className="w-3 h-3" />
                    {program.cohorts} cohorts
                  </div>

                </div>
              </div>
            ))}

          </div>
        </div>

      </div>
    </div>
  );
}