import { SimpleLayout } from '@/components/SimpleLayout'
import { GitHubIcon } from '@/components/SocialIcons'

export const metadata = {
  title: 'Contact',
  description: 'Connect with Gnanadeep on GitHub.',
}

export default function Contact() {
  return (
    <SimpleLayout
      title="Let’s connect!"
      intro="Feel free to reach out or follow my work on GitHub."
    >
      <div className="max-w-xl space-y-6 rounded-2xl border border-zinc-100 bg-white/80 p-6 shadow-sm sm:p-8 dark:border-zinc-700/60 dark:bg-zinc-800/40">
        <div className="flex items-center gap-4">
          <div className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-800">
            <GitHubIcon className="h-5 w-5 fill-teal-600 dark:fill-teal-400" />
          </div>
          <div>
            <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              GitHub
            </div>
            <a
              href="https://github.com/gnanadeep4"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-teal-600 hover:underline dark:text-teal-400"
            >
              github.com/gnanadeep4
            </a>
          </div>
        </div>
      </div>
    </SimpleLayout>
  )
}
