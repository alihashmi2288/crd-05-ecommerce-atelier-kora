import { BlogPostCard } from '@/components/native/BlogCard'
import { Heading } from '@/components/native/heading'
import { getBlogs } from '@/lib/catalog'

export const metadata = {
   title: 'Journal',
   description: 'Essays on kiln firing, natural materials, and quiet minimalist interiors from Atelier Kora.',
}

export default async function BlogIndex() {
   const blogs = await getBlogs()

   return (
      <div className="py-6">
         <Heading
            title="The Journal"
            description="Studio notes on stoneware craft, warm neutral interiors, and everyday rituals."
         />
         <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
            {blogs.map((post) => (
               <BlogPostCard key={post.slug} post={post} />
            ))}
         </div>
      </div>
   )
}
