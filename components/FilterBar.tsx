"use client";

import { useState } from "react";
import { ChevronDown, Grid3X3, List, X } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Button } from "./ui/button";

const filterOptions = {
  metal: ["Gold", "Silver", "Platinum", "Rose Gold", "White Gold"],
  color: ["Yellow", "White", "Rose", "Multi"],
  collection: ["Classic", "Modern", "Vintage", "Bridal", "Everyday"],
  theme: ["Nature", "Geometric", "Celestial", "Abstract", "Romantic"],
  size: ["XS", "S", "M", "L", "XL"],
  price: ["Under ₹10,000", "₹10,000 - ₹25,000", "₹25,000 - ₹50,000", "Above ₹50,000"],
};

interface FilterBarProps {
  onFilterChange?: (filters: Record<string, string>) => void;
}

export default function FilterBar({ onFilterChange }: FilterBarProps) {
  const [activeFilters, setActiveFilters] = useState<Record<string, string>>({});
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const handleFilterChange = (key: string, value: string) => {
    const newFilters = { ...activeFilters, [key]: value };
    setActiveFilters(newFilters);
    onFilterChange?.(newFilters);
  };

  const removeFilter = (key: string) => {
    const newFilters = { ...activeFilters };
    delete newFilters[key];
    setActiveFilters(newFilters);
    onFilterChange?.(newFilters);
  };

  const clearAllFilters = () => {
    setActiveFilters({});
    onFilterChange?.({});
  };

  return (
    <div className="bg-cream border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        {/* Filters Row */}
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <Select onValueChange={(value) => handleFilterChange("metal", value)}>
            <SelectTrigger className="w-[130px] bg-white rounded-lg">
              <SelectValue placeholder="Metal" />
            </SelectTrigger>
            <SelectContent>
              {filterOptions.metal.map((option) => (
                <SelectItem key={option} value={option.toLowerCase()}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select onValueChange={(value) => handleFilterChange("color", value)}>
            <SelectTrigger className="w-[130px] bg-white rounded-lg">
              <SelectValue placeholder="Color" />
            </SelectTrigger>
            <SelectContent>
              {filterOptions.color.map((option) => (
                <SelectItem key={option} value={option.toLowerCase()}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select onValueChange={(value) => handleFilterChange("collection", value)}>
            <SelectTrigger className="w-[140px] bg-white rounded-lg">
              <SelectValue placeholder="Collection" />
            </SelectTrigger>
            <SelectContent>
              {filterOptions.collection.map((option) => (
                <SelectItem key={option} value={option.toLowerCase()}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select onValueChange={(value) => handleFilterChange("theme", value)}>
            <SelectTrigger className="w-[130px] bg-white rounded-lg">
              <SelectValue placeholder="Theme" />
            </SelectTrigger>
            <SelectContent>
              {filterOptions.theme.map((option) => (
                <SelectItem key={option} value={option.toLowerCase()}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select onValueChange={(value) => handleFilterChange("size", value)}>
            <SelectTrigger className="w-[100px] bg-white rounded-lg">
              <SelectValue placeholder="Size" />
            </SelectTrigger>
            <SelectContent>
              {filterOptions.size.map((option) => (
                <SelectItem key={option} value={option.toLowerCase()}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select onValueChange={(value) => handleFilterChange("price", value)}>
            <SelectTrigger className="w-[160px] bg-white rounded-lg">
              <SelectValue placeholder="Price" />
            </SelectTrigger>
            <SelectContent>
              {filterOptions.price.map((option) => (
                <SelectItem key={option} value={option.toLowerCase()}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select onValueChange={(value) => handleFilterChange("sort", value)}>
            <SelectTrigger className="w-[140px] bg-white rounded-lg">
              <SelectValue placeholder="New arrivals" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="new">New arrivals</SelectItem>
              <SelectItem value="price-low">Price: Low to High</SelectItem>
              <SelectItem value="price-high">Price: High to Low</SelectItem>
              <SelectItem value="popular">Most Popular</SelectItem>
            </SelectContent>
          </Select>

          {/* View Toggle */}
          <div className="ml-auto flex items-center space-x-2">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2 rounded-lg ${viewMode === "grid" ? "bg-gold text-white" : "bg-white text-charcoal"}`}
            >
              <Grid3X3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-2 rounded-lg ${viewMode === "list" ? "bg-gold text-white" : "bg-white text-charcoal"}`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Active Filters */}
        {Object.keys(activeFilters).length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            {Object.entries(activeFilters).map(([key, value]) => (
              <span
                key={key}
                className="inline-flex items-center px-3 py-1 rounded-full bg-gold text-white text-sm"
              >
                {value}
                <button
                  onClick={() => removeFilter(key)}
                  className="ml-2 hover:bg-white/20 rounded-full p-0.5"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
            <button
              onClick={clearAllFilters}
              className="text-sm text-muted-foreground hover:text-gold transition-colors"
            >
              Clear all
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
