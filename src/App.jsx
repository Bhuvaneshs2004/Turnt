import Navbar from './component/Navbar'
import Hero from './component/Hero'
import Marquee from './component/Marquee'
import UpcomingEvents from './component/UpcomingEvents'
import Reviews from './component/Reviews'
import Gallery from './component/Gallery'
import Team from './component/Team'
import About from './component/About'
import Contact from './component/Contact'
import Feedback from './component/Feedback'
import FAQ from './component/FAQ'
import Footer from './component/Footer'
import ReelsSection from './component/Reelssection'

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Marquee />
      <UpcomingEvents />
      <Gallery />
      <ReelsSection/>
      <Reviews />
      {/* <Team /> */}
      <About />
      <Contact />
      <Feedback />
      <FAQ />
      <Footer />
    </>
  )
}