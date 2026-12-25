import { Separator } from '@/components/native/separator'
import { getBlogBySlug, getBlogs } from '@/lib/catalog'
import { format } from 'date-fns'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

export async function generateMetadata({
   params,
}: {
   params: { slug: string }
}) {
   const blog = await getBlogBySlug(params.slug)
   if (!blog) return { title: 'Essay Not Found' }
   return {
      title: blog.title,
      description: blog.description,
   }
}

function renderContent(content: string) {
   const blocks = content.split(/\n{2,}/)
   return blocks.map((block, index) => {
      const trimmed = block.trim()
      if (!trimmed) return null
      if (trimmed.startsWith('### ')) {
         return (
            <h3
               key={index}
               className="font-display text-xl font-normal text-foreground mt-8 mb-3"
            >
               {trimmed.slice(4)}
            </h3>
         )
      }
      if (trimmed.startsWith('## ')) {
         return (
            <h2
               key={index}
               className="font-display text-2xl font-normal text-foreground mt-8 mb-3"
            >
               {trimmed.slice(3)}
            </h2>
         )
      }
      if (trimmed.startsWith('- ')) {
         const items = trimmed
            .split('\n')
            .map((line) => line.replace(/^- /, '').trim())
            .filter(Boolean)
         return (
            <ul key={index} className="my-4 list-disc pl-6 space-y-2 text-[15px] text-muted-foreground">
               {items.map((item, i) => (
                  <li key={i}>{item.replace(/\*\*/g, '')}</li>
               ))}
            </ul>
         )
      }
      return (
         <p
            key={index}
            className="my-4 text-[15px] leading-relaxed text-muted-foreground"
         >
            {trimmed.replace(/\*\*/g, '')}
         </p>
      )
   })
}

export default async function Blog({ params }: { params: { slug: string } }) {
   const [blog, allBlogs] = await Promise.all([
      getBlogBySlug(params.slug),
      getBlogs(4),
   ])

   if (!blog) notFound()

   const recommendations = allBlogs.filter((b) => b.slug !== blog.slug).slice(0, 3)

   return (
      <div className="py-6 grid grid-cols-1 gap-8 md:grid-cols-12">
         <article className="md:col-span-8 rounded-lg border border-border bg-card p-6 md:p-10">
            {blog.categories?.[0] && (
               <span className="text-xs font-medium text-olive">
                  {blog.categories[0]}
               </span>
            )}
            <h1 className="mt-2 font-display text-3xl md:text-4xl font-normal tracking-tight text-foreground">
               {blog.title}
            </h1>
            <p className="mt-3 text-sm text-muted-foreground">
               By {blog.author?.name ?? 'Atelier Kora Studio'} ·{' '}
               {format(new Date(blog.updatedAt), 'MMMM d, yyyy')}
            </p>
            {blog.image && (
               <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden rounded-lg border border-border bg-secondary">
                  <Image
                     src={blog.image}
                     alt={blog.title}
                     fill
                     sizes="(min-width: 768px) 66vw, 100vw"
                     className="object-cover"
                  />
               </div>
            )}
            <Separator className="my-8" />
            <div className="max-w-none">{renderContent(blog.content ?? '')}</div>
         </article>

         <aside className="md:col-span-4 flex flex-col gap-5">
            <h2 className="font-display text-xl font-normal text-foreground border-b border-border pb-3">
               More from the Journal
            </h2>
            {recommendations.map((rec) => (
               <Link
                  key={rec.slug}
                  href={`/blog/${rec.slug}`}
                  className="group flex flex-col gap-3 rounded-lg border border-border bg-card p-3 hover:border-foreground/20 transition-colors"
               >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md bg-secondary">
                     <Image
                        src={rec.image}
                        alt={rec.title}
                        fill
                        sizes="(min-width: 768px) 30vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                     />
                  </div>
                  <div className="px-1 pb-1">
                     <h3 className="font-display text-base font-normal text-foreground group-hover:text-olive transition-colors">
                        {rec.title}
                     </h3>
                     <p className="mt-1 text-xs text-muted-foreground">
                        {rec.author?.name}
                     </p>
                  </div>
               </Link>
            ))}
         </aside>
      </div>
   )
}
