"use client"

import { useEffect, useMemo, useState, type KeyboardEvent } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { useRouter } from "next/navigation"
import { Bell, Search, Settings } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { navigationItems, type NavigationItem } from "@/lib/navigation"

export function Header() {
  const router = useRouter()
  const [query, setQuery] = useState("")
  const [isInputFocused, setIsInputFocused] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)

  const normalizedQuery = query.trim().toLowerCase()

  const filteredNavigation = useMemo(() => {
    if (!normalizedQuery) {
      return navigationItems.slice(0, 5)
    }

    return navigationItems.filter((item) => {
      const haystack = [
        item.name,
        item.href,
        item.description ?? "",
        ...(item.keywords ?? []),
      ]
        .join(" ")
        .toLowerCase()
      return haystack.includes(normalizedQuery)
    })
  }, [normalizedQuery])

  const hasQuery = normalizedQuery.length > 0
  const showDropdown = isInputFocused
  const hasResults = filteredNavigation.length > 0

  useEffect(() => {
    setActiveIndex(0)
  }, [normalizedQuery, hasResults])

  function handleSelect(item: NavigationItem) {
    router.push(item.href)
    setQuery("")
    setIsInputFocused(false)

    if (typeof document !== "undefined" && document.activeElement instanceof HTMLElement) {
      document.activeElement.blur()
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (!showDropdown) return

    if (event.key === "ArrowDown") {
      event.preventDefault()
      if (!hasResults) return
      setActiveIndex((prev) => (prev + 1) % filteredNavigation.length)
    } else if (event.key === "ArrowUp") {
      event.preventDefault()
      if (!hasResults) return
      setActiveIndex((prev) => (prev - 1 + filteredNavigation.length) % filteredNavigation.length)
    } else if (event.key === "Enter") {
      if (!hasResults) return
      event.preventDefault()
      handleSelect(filteredNavigation[activeIndex])
    } else if (event.key === "Escape") {
      event.currentTarget.blur()
      setQuery("")
      setIsInputFocused(false)
    }
  }

  return (
    <motion.header
      initial={{ y: -64 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-forest-200 bg-white/80 backdrop-blur-lg px-6"
    >
      <div className="flex flex-1 items-center gap-4">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-forest-400" />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onFocus={() => setIsInputFocused(true)}
            onBlur={() => setIsInputFocused(false)}
            onKeyDown={handleKeyDown}
            placeholder="Buscar métricas, informes..."
            className="pl-10 border-forest-200 focus-visible:ring-forest-500"
            aria-label="Buscar en la aplicación"
          />

          <AnimatePresence>
            {showDropdown && (
              <motion.div
                key="search-results"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.15 }}
                className="absolute left-0 right-0 top-full z-50 mt-2 rounded-xl border border-forest-200 bg-white shadow-lg"
              >
                {hasResults ? (
                  <ul className="max-h-64 overflow-y-auto py-2">
                    {filteredNavigation.map((item, index) => (
                      <li key={item.href}>
                        <button
                          type="button"
                          className={cn(
                            "flex w-full items-start gap-3 px-3 py-2 text-left text-sm text-forest-700 transition-colors",
                            index === activeIndex
                              ? "bg-forest-50 text-forest-900"
                              : "hover:bg-forest-50 hover:text-forest-900",
                          )}
                          onPointerDown={(event) => {
                            event.preventDefault()
                            handleSelect(item)
                          }}
                          onMouseEnter={() => setActiveIndex(index)}
                        >
                          <item.icon className="mt-0.5 h-4 w-4 flex-shrink-0 text-forest-500" />
                          <div>
                            <p className="font-medium text-forest-900">{item.name}</p>
                            {item.description && (
                              <p className="text-xs text-forest-500">{item.description}</p>
                            )}
                          </div>
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="px-4 py-6 text-sm text-forest-500">
                    {hasQuery ? (
                      <>
                        No se encontraron resultados para{" "}
                        <span className="font-semibold text-forest-700">"{query}"</span>.
                      </>
                    ) : (
                      "Escribe para buscar secciones y herramientas."
                    )}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" className="text-forest-700 hover:bg-forest-50">
          <Bell className="h-5 w-5" />
        </Button>
        <Button variant="ghost" size="icon" className="text-forest-700 hover:bg-forest-50">
          <Settings className="h-5 w-5" />
        </Button>
      </div>
    </motion.header>
  )
}
