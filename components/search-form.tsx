"use client";

import * as React from "react";
import { Search } from "lucide-react";

import { Label } from "@/components/ui/label";
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarInput,
} from "@/components/ui/sidebar";
import { useQueryState } from "nuqs";

export function SearchForm({ ...props }: React.ComponentProps<"form">) {
  const [search, setSearch] = useQueryState("search", { defaultValue: "" });
  const [inputValue, setInputValue] = React.useState(search);

  // Keep local input in sync if the query param changes elsewhere
  React.useEffect(() => {
    setInputValue(search);
  }, [search]);

  // Debounce updating the query param to avoid updating on every keystroke
  React.useEffect(() => {
    const handler = setTimeout(() => {
      if (inputValue !== search) {
        setSearch(inputValue);
      }
    }, 1000);
    return () => clearTimeout(handler);
  }, [inputValue, search, setSearch]);
  return (
    <form {...props}>
      <SidebarGroup className="py-0">
        <SidebarGroupContent className="relative">
          <Label htmlFor="search" className="sr-only">
            Search
          </Label>
          <SidebarInput
            id="search"
            placeholder="Search the notes..."
            className="pl-8"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <Search className="pointer-events-none absolute top-1/2 left-2 size-4 -translate-y-1/2 opacity-50 select-none" />
        </SidebarGroupContent>
      </SidebarGroup>
    </form>
  );
}
