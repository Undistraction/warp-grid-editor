import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/16/solid'
import type { ReactNode } from 'react'

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

interface SidebarGroupProps {
  title: string
  children?: ReactNode
  hint?: string
  isMinimised?: boolean
  onToggleMinimise: (isMinimised: boolean) => void
  testId?: string
}

// -----------------------------------------------------------------------------
// Exports
// -----------------------------------------------------------------------------

export default function SidebarGroup({
  title,
  children = undefined,
  hint,
  isMinimised = false,
  onToggleMinimise,
  testId = ``,
}: SidebarGroupProps): ReactNode {
  const icon = isMinimised ? <ChevronDownIcon /> : <ChevronUpIcon />

  return (
    <div
      className="flex flex-col"
      data-tid={testId}
    >
      <header
        onClick={() => onToggleMinimise(!isMinimised)}
        className={`flex flex-col gap-1 ${isMinimised ? `pt-2` : `py-2`}`}
        data-tid={`sidebar-group-header`}
      >
        <div className="flex cursor-pointer flex-row items-center justify-between">
          <h2 className="text-lg font-bold">{title}</h2>
          <div className="size-[16px]">{icon}</div>
        </div>
        {hint && (
          <div
            className={`${!isMinimised && `hidden`} text-sm text-gray-500 italic`}
          >
            {hint}
          </div>
        )}
      </header>
      <div
        className="flex flex-col gap-3"
        data-tid="sidebar-group-body"
      >
        <div className={`flex flex-col gap-3 ${isMinimised && `hidden`}`}>
          {children}
        </div>
      </div>
    </div>
  )
}
