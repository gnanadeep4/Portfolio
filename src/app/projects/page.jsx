import { Button } from '@/components/Button'
import { SimpleLayout } from '@/components/SimpleLayout'
import { GitHubIcon } from '@/components/SocialIcons'

export const metadata = {
  title: 'Projects',
  description: 'Projects by Gnanadeep (gnanadeep4).',
}

export default function Projects() {
  return (
    <SimpleLayout
      title="Projects"
      intro="I'm currently updating this page with my projects and professional experience. In the meantime, you can browse my repositories on GitHub."
    >
      <div className="max-w-xl rounded-2xl border border-zinc-100 p-8 dark:border-zinc-800">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Project details and experience entries are coming soon.
        </p>
        <Button
          href="https://github.com/gnanadeep4?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          variant="secondary"
          className="mt-6"
        >
          <GitHubIcon className="h-4 w-4 fill-current" />
          Browse GitHub repositories
        </Button>
      </div>
    </SimpleLayout>
  )
}
