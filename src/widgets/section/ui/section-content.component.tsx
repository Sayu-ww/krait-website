import { SharedUi, type SharedTypes } from '@shared'
import { TechSpecTable } from '@shared/ui'
import clsx from 'clsx'
import useEmblaCarousel from 'embla-carousel-react'
import { useCallback, useEffect, useState } from 'react'

type Tab = 'description' | 'tech-spec-table'

type Props = {
  description?: string[]
  techSpecList?: SharedTypes.TechSpecSection[]
  className?: string
}

export const SectionDesktopContent = (props: Props) => {
  const { description = [], techSpecList = [], className } = props

  const [activeTab, setActiveTab] = useState<Tab>('description')

  const tabStateAttr = (tab: Tab) => (activeTab === tab ? 'active' : 'inactive')

  return (
    <div className={clsx('flex flex-col gap-y-6', className)}>
      <div className="flex gap-x-4">
        {TabButtonList.map((item) => (
          <button
            key={item.value}
            data-ui={clsx('styled', tabStateAttr(item.value))}
            onClick={() => setActiveTab(item.value)}
          >
            {item.label}
          </button>
        ))}
      </div>

      {activeTab === 'description' && (
        <>
          {description.map((text) => (
            <p key={text} className="text-justify">
              {text}
            </p>
          ))}
        </>
      )}

      {activeTab === 'tech-spec-table' && <SharedUi.TechSpecTable list={techSpecList} />}
    </div>
  )
}

type TabButtonItem = {
  label: string
  value: Tab
}

const TabButtonList: TabButtonItem[] = [
  { label: 'Описание', value: 'description' },
  { label: 'Технические характеристики', value: 'tech-spec-table' },
]

export const SectionMobileContent = (props: Props) => {
  const { description = [], techSpecList = [], className } = props

  const [emblaRef, emblaApi] = useEmblaCarousel()

  const [selectedSlideIndex, setSelectedSlideIndex] = useState(0)

  const onSelectSlide = useCallback((newEmblaApi: typeof emblaApi) => {
    setSelectedSlideIndex(newEmblaApi?.selectedScrollSnap?.() ?? 0)
  }, [])

  useEffect(() => {
    if (emblaApi) {
      onSelectSlide(emblaApi)
      emblaApi.on('reInit', onSelectSlide).on('select', onSelectSlide)
    }
  }, [emblaApi, onSelectSlide])

  const [firstTechSpecSection, ...restTechSpecSections] = techSpecList
  const normalizedTechSpecList = [
    { ...firstTechSpecSection, items: firstTechSpecSection.items.slice(0, 4) },
    { ...firstTechSpecSection, items: firstTechSpecSection.items.slice(-4) },
    ...restTechSpecSections,
  ]

  return (
    <div ref={emblaRef} className={clsx('overflow-hidden', className)}>
      <div className="grid auto-cols-[100%] grid-flow-col gap-x-4">
        {description.map((text) => (
          <SharedUi.Paper key={text} className="flex flex-col gap-y-5">
            <div className="flex flex-1 flex-col gap-y-4">
              <h2 className="text-project-1 text-base font-semibold">Описание</h2>
              <p>{text}</p>
            </div>

            <div className="flex items-center">
              <button onClick={() => emblaApi?.scrollPrev?.()}>
                <img src="/icons/prev.svg" alt="Scroll backward" className="size-4" />
              </button>

              <div className="flex flex-1 items-center justify-center gap-x-4">
                {emblaApi?.scrollSnapList?.()?.map?.((_, index) => (
                  <button
                    key={index}
                    className={clsx(
                      'bg-project-2 size-2 rounded-full',
                      index === selectedSlideIndex && 'scale-150',
                    )}
                    onClick={() => emblaApi?.scrollTo(index)}
                  />
                ))}
              </div>

              <button onClick={() => emblaApi?.scrollNext?.()}>
                <img src="/icons/next.svg" alt="Scroll forward" className="size-4" />
              </button>
            </div>
          </SharedUi.Paper>
        ))}

        {normalizedTechSpecList.map((section) => (
          <SharedUi.Paper key={section.items[0].label[0]} className="flex flex-col gap-y-5">
            <div className="flex flex-1 flex-col gap-y-4">
              <h2 className="text-project-1 text-end text-base font-semibold">Технические характеристики</h2>
              <TechSpecTable list={[section]} />
            </div>

            <div className="flex items-center">
              <button onClick={() => emblaApi?.scrollPrev?.()}>
                <img src="/icons/prev.svg" alt="Scroll backward" className="size-4" />
              </button>

              <div className="flex flex-1 items-center justify-center gap-x-4">
                {emblaApi?.slideNodes().map((_, index) => (
                  <button
                    key={index}
                    className={clsx(
                      'bg-project-2 size-2 rounded-full',
                      index === selectedSlideIndex && 'scale-150',
                    )}
                    onClick={() => emblaApi?.scrollTo(index)}
                  />
                ))}
              </div>

              <button onClick={() => emblaApi?.scrollNext?.()}>
                <img src="/icons/next.svg" alt="Scroll forward" className="size-4" />
              </button>
            </div>
          </SharedUi.Paper>
        ))}
      </div>
    </div>
  )
}
