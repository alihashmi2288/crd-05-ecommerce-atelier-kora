interface HeadingProps {
   title: string
   description: string
}

export const Heading: React.FC<HeadingProps> = ({ title, description }) => {
   return (
      <div className="my-6">
         <h1 className="font-display text-3xl md:text-4xl font-medium tracking-tight text-foreground">
            {title}
         </h1>
         <p className="mt-2 text-sm md:text-[15px] text-muted-foreground max-w-xl">
            {description}
         </p>
      </div>
   )
}
