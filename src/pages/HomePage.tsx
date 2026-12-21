import { AiEngineeringSection } from '../components/home/AiEngineeringSection'
import { FeaturedCaseSection } from '../components/home/FeaturedCaseSection'
import { HonorSpotlight } from '../components/home/HonorSpotlight'
import { HomeIntro } from '../components/home/HomeIntro'

export default function HomePage() {
  return (
    <div>
      <HomeIntro />
      <FeaturedCaseSection />
      <AiEngineeringSection />
      <HonorSpotlight />
    </div>
  )
}
