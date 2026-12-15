import clsx from 'clsx'

export const Paper = (props: React.ComponentPropsWithRef<'div'>) => {
  const { className, ...restProps } = props

  return <div className={clsx('rounded-lg bg-white p-4 lg:px-10 lg:py-8', className)} {...restProps} />
}
