import clsx from 'clsx'

type Props = React.PropsWithChildren<{
  id?: string
  className?: string
}>

export const SectionContainer = (props: Props) => {
  const { id, className, ...restProps } = props

  return (
    <section
      id={id}
      className={clsx('flex gap-6 py-8 max-lg:flex-col lg:items-start lg:gap-8 lg:pt-20 lg:pb-30', className)}
      {...restProps}
    />
  )
}
