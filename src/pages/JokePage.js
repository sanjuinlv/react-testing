import { Header } from "../components/Header"
import { Jokes } from "../components/Jokes"
export function JokePage() {
  return (
    <main>
      <Header heading="ChuckNorris Jokes" subHeading="Free JSON API for hand crafted Chuc Norris facts" />
      <Jokes />
    </main>
  )
}
