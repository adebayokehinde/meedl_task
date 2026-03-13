"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { CiSearch } from "react-icons/ci";
import { Users, Calendar, Users2, MoreVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Link from "next/link";
import { useGetProgramsQuery } from "../../store/programsApi";

export default function ProgramPage() {
  const [search, setSearch] = useState("");
  const { data: programs = [], isLoading, isError } = useGetProgramsQuery();

  const [visibleCount, setVisibleCount] = useState(9);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  const filteredPrograms = programs.filter((program) =>
    program.title.toLowerCase().includes(search.toLowerCase())
  );

  const visiblePrograms = filteredPrograms.slice(0, visibleCount);

  
  const lastProgramRef = useCallback(
    (node: HTMLDivElement) => {
      if (isLoading) return;
      if (observerRef.current) observerRef.current.disconnect();

      observerRef.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && visibleCount < filteredPrograms.length) {
          setIsLoadingMore(true);
          setTimeout(() => {
            setVisibleCount((prev) => Math.min(prev + 9, filteredPrograms.length));
            setIsLoadingMore(false);
          }, 500); 
        }
      });

      if (node) observerRef.current.observe(node);
    },
    [isLoading, visibleCount, filteredPrograms.length]
  );

  if (isLoading) return <p id="loading-text" data-testid="loading-text">Loading programs...</p>;
  if (isError) return <p id="error-text" data-testid="error-text" className="text-red-500">Failed to load programs</p>;

  return (
      <div className="flex  justify-center h-[calc(100vh-120px)]">
        <div className="bg-white rounded-[6px] shadow-md w-full max-w-6xl p-6 flex flex-col ">
        
        <div className="flex items-center justify-between mb-7 flex-wrap gap-4">
          <div className="relative w-full sm:w-80">
            <CiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
            <input
              id="program-search-input"
              data-testid="program-search-input"
              type="text"
              placeholder="Search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full h-11 pl-10 pr-3 rounded-[6px] border border-[#D0D5DD] bg-white text-[#101828] placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-[#D0D5DD]"
            />
          </div>
          <button 
           id="create-program-button"
            data-testid="create-program-button"
           className="bg-[#142854] text-white text-sm px-5 h-11 rounded-md hover:bg-blue-800 transition">
            Create program
          </button>
        </div>
        <div className="flex-1 overflow-y-auto program-scroll pr-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 min-h-[400px]">
            {visiblePrograms.length > 0 ? (
              visiblePrograms.map((program, index) => {
                const isLast = index === visiblePrograms.length - 1;
                return (
                  <div
                    id={`program-${program.myId}`}
                    data-testid={`program-card-${program.myId}`}
                    key={program.myId}
                    ref={isLast ? lastProgramRef : null}
                    className="
                      w-full 
                      
                      min-h-[13.8rem] 
                      rounded-lg 
                      p-6 
                      bg-white 
                      border 
                      border-gray-200 
                      flex 
                      flex-col 
                      gap-4 
                      relative
                      
                      transition-all
                    "
                  >
                    
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          id={`program-menu-button-${program.myId}`}
                          data-testid={`program-menu-button-${program.myId}`}
                          variant="ghost"
                          size="icon"
                          className="absolute top-6 right-4 h-6 w-6 p-0"
                        >
                          <MoreVertical className="h-4 w-4 text-[#98A2B3]" />
                        </Button>
                      </DropdownMenuTrigger>

                      <DropdownMenuContent
                        id={`program-dropdown-${program.myId}`}
                        data-testid={`program-dropdown-${program.myId}`}
                        align="end"
                        className="w-40 rounded p-1 flex flex-col gap-1"
                      >
                        <DropdownMenuItem 
                        id={`view-program-${program.myId}`} 
                        data-testid={`view-program-${program.myId}`}
                        className="text-sm cursor-pointer">
                          <Link href={`/program/${program.id}`}>View Program</Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                         id={`edit-program-${program.myId}`} 
                         data-testid={`edit-program-${program.myId}`}
                         className="text-sm cursor-pointer">
                          Edit Program
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                         id={`delete-program-${program.myId}`} 
                         data-testid={`delete-program-${program.myId}`}
                         className="text-sm text-red-600 cursor-pointer">
                          Delete Program
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>

                    <h3 data-testid={`program-title-${program.myId}`}>{program.title}</h3>
                      
                    <p id={`program-description-${program.myId}`}
                     data-testid={`program-description-${program.myId}`}
                     className="text-[13px] text-gray-500 line-clamp-3">
                      {program.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mt-2">
                      <div id={`trainees-badge-${program.myId}`}
                       data-testid={`trainees-badge-${program.myId}`}
                       className="flex items-center gap-2 text-black bg-[#F0F2F4] px-3 py-1 rounded-full text-[12px]">
                        <Users className="w-3 h-3" />
                        {program.trainees} trainees
                      </div>
                      <div id={`duration-badge-${program.myId}`} 
                       data-testid={`duration-badge-${program.myId}`}
                       className="flex items-center gap-2 text-black bg-[#F0F2F4] px-3 py-1 rounded-full text-[12px]">
                        <Calendar className="w-3 h-3" />
                        {program.duration}
                      </div>
                      <div id={`cohorts-badge-${program.myId}`} 
                       data-testid={`cohorts-badge-${program.myId}`}
                       className="flex items-center gap-2 text-black bg-[#F0F2F4] px-3 py-1 rounded-full text-[12px]">
                        <Users2 className="w-3 h-3" />
                        {program.cohorts} cohorts
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <p
              id="no-programs-text" data-testid="no-programs-text" 
              className="col-span-full text-center text-red-500 mt-10">
                No programs found
              </p>
            )}
          </div>

          
          {isLoadingMore && (
            <p
            id="loading-more-text" data-testid="loading-more-text"
            className="text-center text-gray-500 mt-4">Loading more...</p>
          )}
        </div>
      </div>
    </div>
  );
}