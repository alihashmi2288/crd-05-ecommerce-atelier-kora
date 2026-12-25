import { NavItem } from '@/types/nav'

interface DocsConfig {
   mainNav: NavItem[]
   sidebarNav: NavItem[]
}

export const docsConfig: DocsConfig = {
   mainNav: [
      {
         title: 'Shop All',
         href: '/products',
      },
      {
         title: 'Ceramics',
         href: '/products?category=Ceramics',
      },
      {
         title: 'Tableware',
         href: '/products?category=Tableware',
      },
      {
         title: 'Journal',
         href: '/blog',
      },
   ],
   sidebarNav: [
      {
         title: 'All Objects',
         href: '/products',
      },
      {
         title: 'Ceramics',
         href: '/products?category=Ceramics',
      },
      {
         title: 'Tableware',
         href: '/products?category=Tableware',
      },
      {
         title: 'Lighting',
         href: '/products?category=Lighting',
      },
      {
         title: 'Textiles',
         href: '/products?category=Textiles',
      },
      {
         title: 'Journal',
         href: '/blog',
      },
      {
         title: 'Bag',
         href: '/cart',
      },
   ],
}
