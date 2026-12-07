import { memo } from 'react'
import { ChevronRight, FolderOpen, Search, SlidersHorizontal, X } from 'lucide-react'
import { FilterDropdown } from '@/components/ui/Dropdown'
import { Input } from '@/components/ui/Input'
import { Pagination } from '@/components/ui/Pagination'
import { DocumentTable } from '@/modules/documents/components/DocumentTable'
import type { useDocumentsPage } from '@/modules/documents/hooks/useDocumentsPage'

type Props = Pick<
  ReturnType<typeof useDocumentsPage>,
  'page' | 'nav' | 'query' | 'search' | 'filter' | 'options' | 'status' | 'reset' | 'rows' | 'total' | 'open' | 'pageIndex' | 'pageSize' | 'setPageNumber'
>
export const DocumentList = memo(function DocumentList({ page, nav, query, search, filter, options, status, reset, rows, total, open, pageIndex, pageSize, setPageNumber }: Props) {
  return (
    <section className="overflow-hidden rounded-lg bg-white">
      <div className="flex items-center justify-between gap-3 px-5 pt-5 pb-[14px] max-[601px]:px-3 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:tracking-tight [&_p]:mt-1 [&_p]:text-xs [&_p]:text-slate-500">
        <div>
          <h2>{page === 0 ? 'Tài liệu gần đây' : 'Danh sách tài liệu'}</h2>
          <p>{page === 0 ? 'Các báo giá và hợp đồng mới nhất.' : total + ' tài liệu'}</p>
        </div>
        {page === 0 && (
          <button
            className="inline-flex items-center justify-center gap-2 rounded-lg px-[14px] py-[9px] text-xs font-semibold text-emerald-700 hover:bg-emerald-50"
            onClick={() => nav(1)}
          >
            Xem tất cả
            <ChevronRight className="size-4" />
          </button>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-2 px-5 pb-4">
        <Input
          aria-label="Tìm kiếm tài liệu"
          wrapperClassName="min-w-[min(260px,100%)] flex-1"
          value={query}
          onChange={(e) => search(e.target.value)}
          leftIcon={<Search />}
          placeholder="Tìm tên, mã tài liệu hoặc khách hàng..."
          rightSlot={
            query && (
              <button aria-label="Xóa tìm kiếm" onClick={() => search('')}>
                <X className="size-4" />
              </button>
            )
          }
        />
        <FilterDropdown
          icon={SlidersHorizontal}
          title="Lọc trạng thái"
          label={status || 'Mọi trạng thái'}
          active={Boolean(status)}
          value={status}
          options={options}
          onChange={filter}
        />
        {(status || query) && (
          <button
            onClick={reset}
            className="inline-flex items-center justify-center gap-2 rounded-lg px-[14px] py-[9px] text-xs font-semibold text-emerald-700 hover:bg-emerald-50"
          >
            Đặt lại
          </button>
        )}
      </div>
      <DocumentTable rows={rows} onOpen={open} />
      {!rows.length && (
        <div className="grid justify-items-center gap-2.5 p-[35px] text-slate-500">
          <FolderOpen />
          {status || query ? 'Không tìm thấy tài liệu phù hợp' : 'Chưa có tài liệu'}
        </div>
      )}
      {page === 0 ? (
        <div className="px-5 py-3 text-[11px] text-slate-500">
          Hiển thị {rows.length} trên {total} tài liệu
        </div>
      ) : (
        <Pagination page={pageIndex} pageSize={pageSize} total={total} onPageChange={setPageNumber} unit="tài liệu" className="p-4" />
      )}
    </section>
  )
})
