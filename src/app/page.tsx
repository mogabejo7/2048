import Game2048 from "@/components/Game2048"
import { GithubIcon } from "lucide-react"

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50 p-4 md:p-8 lg:p-12 xl:p-24">
      <Game2048 />
    </main>
  )
}

