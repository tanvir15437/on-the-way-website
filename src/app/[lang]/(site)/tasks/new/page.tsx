import type { Metadata } from "next"
import { GhostPillLink, PageContainer } from "@/components/site/kit"
import { PageHero } from "@/components/site/page-hero"
import { PostTaskForm } from "@/components/site/post-task-form"
import { categoryRoute, categorySlugs } from "@/config/categories"
import { href } from "@/config/routes"
import { getDictionary, getLocale } from "@/i18n/dictionaries"

export async function generateMetadata(): Promise<Metadata> {
  const t = await getDictionary()
  return { title: t.postTask.eyebrow, description: t.postTask.subtitle }
}

/** Post a task: inner-page hero, then the form with a live price preview, tips and popular categories. */
export default async function NewTaskPage() {
  const locale = await getLocale()
  const t = await getDictionary()
  const p = t.postTask

  return (
    <div className="bg-white">
      <PageHero id="post-task-title" kicker={p.eyebrow} title={p.title} subtitle={p.subtitle} photo="/images/dummy/local-task.jpg">
        <GhostPillLink href={href(locale, "tasks")} tone="dark">
          {t.nav.serviceItems.tasks.title}
        </GhostPillLink>
        <GhostPillLink href={href(locale, "fees")} tone="dark">
          {t.nav.fees}
        </GhostPillLink>
      </PageHero>

      <section aria-labelledby="post-task-title" className="pt-12 pb-16 lg:pt-16 lg:pb-24">
        <PageContainer>
          <PostTaskForm
            t={p}
            locale={locale}
            links={{ newPost: href(locale, "newPost"), register: href(locale, "register") }}
            popular={categorySlugs.map((s) => ({ label: t.categoryPages.items[s].name, href: href(locale, categoryRoute[s]) }))}
          />
        </PageContainer>
      </section>
    </div>
  )
}
