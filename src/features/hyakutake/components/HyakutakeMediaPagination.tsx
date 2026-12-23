import { Pagination } from "@heroui/react";

type HyakutakeMediaPaginationProps = {
  page: number;
  totalPages: number;
  pageSize: number;
  totalCount: number;
  onPageChange: (page: number) => void;
};

function getPageNumbers(page: number, totalPages: number) {
  if (totalPages <= 1) {
    return [1] as const;
  }

  const pages: (number | "ellipsis")[] = [1];

  if (page > 3) {
    pages.push("ellipsis");
  }

  const start = Math.max(2, page - 1);
  const end = Math.min(totalPages - 1, page + 1);

  for (let index = start; index <= end; index += 1) {
    pages.push(index);
  }

  if (page < totalPages - 2) {
    pages.push("ellipsis");
  }

  if (totalPages > 1) {
    pages.push(totalPages);
  }

  return pages;
}

export function HyakutakeMediaPagination({
  page,
  totalPages,
  pageSize,
  totalCount,
  onPageChange,
}: HyakutakeMediaPaginationProps) {
  if (totalCount === 0) {
    return null;
  }

  const startItem = (page - 1) * pageSize + 1;
  const endItem = Math.min(page * pageSize, totalCount);
  const pageNumbers = getPageNumbers(page, totalPages);

  return (
    <Pagination className="w-full flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <Pagination.Summary>
        {startItem}–{endItem} of {totalCount} items
      </Pagination.Summary>
      <Pagination.Content>
        <Pagination.Item>
          <Pagination.Previous
            isDisabled={page <= 1}
            onPress={() => onPageChange(page - 1)}
          >
            <Pagination.PreviousIcon />
            <span className="hidden sm:inline">Previous</span>
          </Pagination.Previous>
        </Pagination.Item>
        {pageNumbers.map((pageNumber, index) =>
          pageNumber === "ellipsis" ? (
            <Pagination.Item key={`ellipsis-${index}`}>
              <Pagination.Ellipsis />
            </Pagination.Item>
          ) : (
            <Pagination.Item key={pageNumber}>
              <Pagination.Link
                isActive={pageNumber === page}
                onPress={() => onPageChange(pageNumber)}
              >
                {pageNumber}
              </Pagination.Link>
            </Pagination.Item>
          ),
        )}
        <Pagination.Item>
          <Pagination.Next
            isDisabled={page >= totalPages}
            onPress={() => onPageChange(page + 1)}
          >
            <span className="hidden sm:inline">Next</span>
            <Pagination.NextIcon />
          </Pagination.Next>
        </Pagination.Item>
      </Pagination.Content>
    </Pagination>
  );
}