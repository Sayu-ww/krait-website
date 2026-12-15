import type { TechSpecSection } from '@shared/types'
import clsx from 'clsx'

type Props = {
  list?: TechSpecSection[]
  className?: string
}

export const TechSpecTable = (props: Props) => {
  const { list = [], className } = props

  return (
    <div className={clsx('flex flex-col gap-y-6', className)}>
      {list.map((section) => (
        <div key={section.items[0].label[0]} className="flex flex-col gap-y-3">
          {section.title && <h3 className="font-medium">{section.title}</h3>}

          <div className="flex flex-col gap-y-4">
            {section.items.map((item) => (
              <div key={item.label[0]} className="flex gap-1 max-lg:flex-col lg:items-end lg:gap-2">
                <div className="flex flex-col max-lg:hidden">
                  {item.label.map((part) => (
                    <span key={part}>{part}</span>
                  ))}
                </div>
                <span className="text-xs opacity-75 lg:hidden">{item.label.join(' ')}</span>

                <div className="flex-1 border-b border-dashed max-lg:hidden" />

                <div className="flex flex-col text-end max-lg:hidden">
                  {item.values.map((part) => (
                    <span key={part}>{part}</span>
                  ))}
                </div>
                <span className="lg:hidden">{item.values.join(' ')}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
