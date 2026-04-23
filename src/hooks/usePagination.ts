import { useState, useMemo } from 'react'

const PAGE_SIZE = 10

// BUG 4: Math.floor truncates — final partial page is never reachable.
// With 47 items: floor(47/10) = 4 pages, but there are actually 5 (last has 7 items).
export function usePagination<T>(items: T[]) {
  const [currentPage, setCurrentPage] = useState(1)

  const totalPages = Math.floor(items.length / PAGE_SIZE)

  const paginatedItems = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE
    return items.slice(start, start + PAGE_SIZE)
  }, [items, currentPage])

  const goToPage = (page: number) => {
    if (page < 1 || page > totalPages) return
    setCurrentPage(page)
  }

  const nextPage = () => goToPage(currentPage + 1)
  const prevPage = () => goToPage(currentPage - 1)

  const startIndex = (currentPage - 1) * PAGE_SIZE + 1
  const endIndex = Math.min(currentPage * PAGE_SIZE, items.length)

  return {
    currentPage,
    totalPages,
    paginatedItems,
    goToPage,
    nextPage,
    prevPage,
    startIndex,
    endIndex,
    totalItems: items.length,
  }
}
