import { Button } from '@/components/Button'
import { SimpleLayout } from '@/components/SimpleLayout'
import { GitHubIcon } from '@/components/SocialIcons'

export const metadata = {
  title: 'Skills',
  description: 'Skills and tools used by Gnanadeep (gnanadeep4).',
}

export default function Skills() {
  return (
    <SimpleLayout
      title="Skills & Tools"
      intro="A curated list of the languages, frameworks, and tools I work with will be shared here soon."
    >
      <div className="max-w-xl rounded-2xl border border-zinc-100 p-8 dark:border-zinc-800">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          This section is currently being updated. You can view the technologies
          in my repositories on GitHub in the meantime.
        </p>
        <Button
          href="https://github.com/gnanadeep4?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          variant="secondary"
          className="mt-6"
        >
          <GitHubIcon className="h-4 w-4 fill-current" />
          View GitHub profile
        </Button>
      </div>
    </SimpleLayout>
  )
}
