import Link from 'next/link'

import { Card } from '@/components/Card'
import { Container } from '@/components/Container'
import { GitHubIcon } from '@/components/SocialIcons'

const sections = [
  {
    eyebrow: 'Background',
    title: 'About',
    description:
      'Learn more about my profile and connect with my work on GitHub.',
    href: '/about',
    cta: 'Read more',
  },
  {
    eyebrow: 'Work',
    title: 'Projects',
    description:
      'Featured projects and experience will be listed here soon. Browse my repositories on GitHub in the meantime.',
    href: '/projects',
    cta: 'View projects',
  },
  {
    eyebrow: 'Stack',
    title: 'Skills',
    description:
      'A curated overview of languages, frameworks, and tools I work with is coming soon.',
    href: '/skills',
    cta: 'View skills',
  },
]

function SocialLink({ icon: Icon, ...props }) {
  return (
    <Link
      className="group -m-1 p-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500"
      target="_blank"
      rel="noopener noreferrer"
      {...props}
    >
      <Icon className="h-6 w-6 fill-zinc-500 transition group-hover:fill-zinc-700 dark:fill-zinc-400 dark:group-hover:fill-zinc-200" />
    </Link>
  )
}

export default function Home() {
  return (
    <>
      <Container className="mt-9">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100">
            Software Developer
          </h1>
          <p className="mt-6 text-base text-zinc-600 dark:text-zinc-400">
            Hi, I&apos;m Gnanadeep — welcome to my portfolio. My experience,
            projects, and skills are currently being updated. In the meantime,
            you can explore my activity on GitHub.
          </p>
          <div className="mt-6 flex gap-6">
            <SocialLink
              href="https://github.com/gnanadeep4"
              aria-label="Follow on GitHub"
              icon={GitHubIcon}
            />
          </div>
        </div>
      </Container>

      <Container className="mt-16 sm:mt-20">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {sections.map((item) => (
            <Card
              as="article"
              key={item.title}
              className="rounded-2xl border border-zinc-100 p-6 transition hover:border-zinc-200 dark:border-zinc-800 dark:hover:border-zinc-700"
            >
              <Card.Title href={item.href}>{item.title}</Card.Title>
              <Card.Eyebrow decorate>{item.eyebrow}</Card.Eyebrow>
              <Card.Description>{item.description}</Card.Description>
              <Card.Cta>{item.cta}</Card.Cta>
            </Card>
          ))}
        </div>
      </Container>
    </>
  )
}
