import Link from 'next/link'

import { Container } from '@/components/Container'
import { GitHubIcon } from '@/components/SocialIcons'

export const metadata = {
  title: 'About',
  description: 'About Gnanadeep (gnanadeep4).',
}

export default function About() {
  return (
    <Container className="mt-16 sm:mt-24">
      <div className="max-w-2xl">
        <h1 className="text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100">
          I&apos;m Gnanadeep.
        </h1>
        <div className="mt-6 space-y-6 text-base text-zinc-600 dark:text-zinc-400">
          <p>
            Welcome to my personal portfolio. I&apos;m currently updating this
            site with my background, experience, and selected projects.
          </p>
          <p>
            In the meantime, feel free to check out my profile and repositories
            on GitHub.
          </p>
        </div>
        <div className="mt-10 border-t border-zinc-100 pt-8 dark:border-zinc-700/40">
          <Link
            href="https://github.com/gnanadeep4"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center text-sm font-medium text-zinc-800 transition hover:text-teal-600 dark:text-zinc-200 dark:hover:text-teal-400"
          >
            <GitHubIcon className="h-6 w-6 flex-none fill-zinc-500 transition group-hover:fill-teal-600 dark:group-hover:fill-teal-400" />
            <span className="ml-4">Follow on GitHub</span>
          </Link>
        </div>
      </div>
    </Container>
  )
}
