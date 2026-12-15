import { Footer, Header } from './ui'

export const Layout = (props: React.PropsWithChildren) => (
  <>
    <Header />
    <main {...props} />
    <Footer />
  </>
)
