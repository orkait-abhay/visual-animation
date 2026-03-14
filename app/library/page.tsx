'use client'

import { Header } from '@/components/header'
import { AlgorithmCard } from '@/components/algorithm-card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Search, Filter } from 'lucide-react'
import { useState } from 'react'
import { getAllAlgorithms, CATEGORIES, getAlgorithmsByCategory } from '@/lib/algorithms-data'

export default function LibraryPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  
  const allAlgorithms = getAllAlgorithms()
  
  const filteredAlgorithms = allAlgorithms.filter(algo => {
    const matchesCategory = selectedCategory === 'All' || algo.category === selectedCategory
    const matchesSearch = algo.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         algo.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    return matchesCategory && matchesSearch
  })

  return (
    <main className="min-h-screen bg-background">
      <Header />

      {/* Header Section */}
      <section className="border-b border-border/50 py-8 md:py-12 px-4 md:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="mb-2 text-3xl md:text-4xl font-bold tracking-tight">Algorithm Library</h1>
            <p className="text-base md:text-lg text-muted-foreground">
              Explore {allAlgorithms.length}+ algorithms with interactive visualizations
            </p>
          </div>

          <div className="flex flex-col gap-4 md:flex-row md:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search algorithms..."
                className="border-border/50 bg-card pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button variant="outline" className="border-border/50 bg-transparent w-full md:w-auto">
              <Filter className="mr-2 h-4 w-4" />
              Filters
            </Button>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="border-b border-border/50 bg-background/50 py-6 px-4 md:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-2">
            {['All', ...CATEGORIES].map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-3 md:px-4 py-1.5 md:py-2 text-xs md:text-sm font-medium transition-all ${
                  selectedCategory === category
                    ? 'bg-accent text-accent-foreground'
                    : 'border border-border/50 bg-card text-foreground hover:border-accent/50 hover:bg-card'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Algorithms Grid */}
      <section className="py-8 md:py-12 px-4 md:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid gap-4 md:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {filteredAlgorithms.map((algo) => (
              <AlgorithmCard 
                key={algo.id} 
                id={algo.id}
                slug={algo.slug}
                title={algo.title}
                category={algo.category}
                difficulty={algo.difficulty}
                description={algo.shortDescription}
                complexity={algo.complexity}
              />
            ))}
          </div>

          {filteredAlgorithms.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <h3 className="mb-2 text-lg font-semibold">No algorithms found</h3>
              <p className="text-muted-foreground">Try adjusting your search or filters</p>
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
