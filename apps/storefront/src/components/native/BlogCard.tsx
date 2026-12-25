import { ImageSkeleton } from '@/components/native/icons'
import Image from 'next/image'
import Link from 'next/link'

export function BlogPostGrid({ blogs }: { blogs: any[] }) {
   return (
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
         {blogs.map((post: any) => (
            <BlogPostCard key={post.slug} post={post} />
         ))}
      </div>
   )
}

export function BlogPostSkeletonGrid() {
   return (
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
         {[...Array(3)].map((_, i) => (
            <BlogPostSkeleton key={i} />
         ))}
      </div>
   )
}

export function BlogPostCard({ post }: { post: any }) {
   const { title, description, image, slug, author, categories } = post

   return (
      <Link href={`/blog/${slug}`} className="group flex flex-col">
         <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-border/80 bg-secondary">
            {image ? (
               <Image
                  src={image}
                  alt={title}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
               />
            ) : (
               <div className="flex h-full w-full items-center justify-center">
                  <ImageSkeleton />
               </div>
            )}
         </div>
         <div className="mt-4 flex flex-col gap-1.5">
            {categories?.[0] && (
               <span className="text-xs font-medium text-olive">
                  {categories[0]}
               </span>
            )}
            <h3 className="font-display text-lg font-medium leading-snug text-foreground group-hover:text-olive transition-colors">
               {title}
            </h3>
            {description && (
               <p className="text-sm leading-relaxed text-muted-foreground line-clamp-2">
                  {description}
               </p>
            )}
            {author?.name && (
               <p className="mt-1 text-xs text-muted-foreground">
                  By {author.name}
               </p>
            )}
         </div>
      </Link>
   )
}

export const BlogPostSkeleton = () => {
   return (
      <div className="animate-pulse flex flex-col">
         <div className="aspect-[16/10] w-full rounded-lg border border-border bg-secondary" />
         <div className="mt-4 h-3 w-16 rounded bg-secondary" />
         <div className="mt-2 h-5 w-4/5 rounded bg-secondary" />
         <div className="mt-2 h-3 w-full rounded bg-secondary" />
      </div>
   )
}
