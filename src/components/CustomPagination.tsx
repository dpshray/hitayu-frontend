import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from "@/components/ui/pagination";
import { cn } from "@/lib/utils";

interface CustomPaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange?: (page: number) => void;
    className?: string;
}

export function CustomPagination({
    currentPage,
    totalPages,
    onPageChange,
    className,
}: CustomPaginationProps) {
    const handlePageClick = (page: number) => {
        if (page !== currentPage && onPageChange) {
            onPageChange(page);
        }
    };

    const getVisiblePages = (): (number | "...")[] => {
        const pages: (number | "...")[] = [];

        if (totalPages <= 7) {
            return Array.from({ length: totalPages }, (_, i) => i + 1);
        }

        if (currentPage <= 4) {
            pages.push(1, 2, 3, 4, 5, "...", totalPages);
        } else if (currentPage >= totalPages - 3) {
            pages.push(1, "...", totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
        } else {
            pages.push(1, "...", currentPage - 1, currentPage, currentPage + 1, "...", totalPages);
        }

        return pages;
    };

    return (
        <Pagination className={cn("text-black", className)} aria-label="Pagination Navigation">
            <PaginationContent>
                {/* Previous */}
                <PaginationItem>
                    <PaginationPrevious
                        href="#"
                        aria-label="Previous Page"
                        onClick={(e) => {
                            e.preventDefault();
                            if (currentPage > 1) handlePageClick(currentPage - 1);
                        }}
                        className={cn("text-black hover:text-gray-500")}
                    />
                </PaginationItem>

                {/* Page Numbers */}
                {getVisiblePages().map((page, index) =>
                    page === "..." ? (
                        <PaginationItem key={`ellipsis-${index}`}>
                            <PaginationEllipsis className="text-gray-400" />
                        </PaginationItem>
                    ) : (
                        <PaginationItem key={page}>
                            <PaginationLink
                                href="#"
                                onClick={(e) => {
                                    e.preventDefault();
                                    handlePageClick(page as number);
                                }}
                                isActive={page === currentPage}
                                aria-label={`Page ${page}`}
                                className={cn(
                                    "text-black hover:text-gray-700",
                                    page === currentPage && "bg-[#F9F5FF] font-semibold"
                                )}
                            >
                                {page}
                            </PaginationLink>
                        </PaginationItem>
                    )
                )}

                {/* Next */}
                <PaginationItem>
                    <PaginationNext
                        href="#"
                        aria-label="Next Page"
                        onClick={(e) => {
                            e.preventDefault();
                            if (currentPage < totalPages) handlePageClick(currentPage + 1);
                        }}
                        className={cn("text-black hover:text-gray-500")}
                    />
                </PaginationItem>
            </PaginationContent>
        </Pagination>
    );
}
