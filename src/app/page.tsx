import { Header4 } from '@/components/v4/Header'
import { Hero4 } from '@/components/v4/Hero'
import { ClaudeDemo } from '@/components/v4/ClaudeDemo'
import { FollowUp, Signatures, Courts } from '@/components/v4/Flow'
import { Profiles4, Compare4 } from '@/components/v4/Mid'
import { Pricing4, FAQ4, Closing4 } from '@/components/v4/Bottom'

export default function Home() {
  return (
    <main className="v4">
      <Header4 />
      <Hero4 />
      <ClaudeDemo />
      <FollowUp />
      <Signatures />
      <Courts />
      <Profiles4 />
      <Compare4 />
      <Pricing4 />
      <FAQ4 />
      <Closing4 />
    </main>
  )
}
