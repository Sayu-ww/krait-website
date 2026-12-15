import { SharedUi, type SharedTypes } from '@shared'
import { Container, DesktopContent, ImageContainer, MobileContent } from './ui'

export type SectionItem = {
  id?: string
  imgSrc: string
  title: string[]
  description: string[]
  techSpecList: SharedTypes.TechSpecSection[]
}

type Props = {
  item: SectionItem
}

export const Section = (props: Props) => {
  const { item } = props

  const fullTitle = item.title.join(', ')

  return (
    <Container id={item.id} className="group">
      <div className="flex items-end justify-between gap-x-6 lg:group-even:order-last">
        <ImageContainer>
          <img src={item.imgSrc} alt={fullTitle} className="size-full object-contain object-center" />
        </ImageContainer>

        {item.title.length > 0 && (
          <SharedUi.Paper className="flex flex-col group-odd:-mr-4 group-odd:rounded-r-none group-even:order-first group-even:-ml-4 group-even:rounded-l-none lg:hidden">
            {item.title.map((part) => (
              <span key={part} className="text-base font-semibold">
                {part}
              </span>
            ))}
          </SharedUi.Paper>
        )}
      </div>

      <SharedUi.Paper className="flex flex-1 flex-col gap-y-4 max-lg:hidden">
        <h2 className="text-project-1 text-3xl font-extrabold">{fullTitle}</h2>
        <DesktopContent description={item.description} techSpecList={item.techSpecList} />
      </SharedUi.Paper>

      <div className="-mx-4 w-dvw lg:hidden">
        <MobileContent description={item.description} techSpecList={item.techSpecList} className="px-4" />
      </div>
    </Container>
  )
}
