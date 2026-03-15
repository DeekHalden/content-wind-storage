import { defineCollection, defineContentConfig, z } from '@nuxt/content'

const createBaseSchema = () => z.object({
  title: z.string(),
  description: z.string()
})

const createButtonSchema = () => z.object({
  label: z.string(),
  icon: z.string().optional(),
  to: z.string().optional(),
  color: z.enum(['primary', 'neutral', 'success', 'warning', 'error', 'info']).optional(),
  size: z.enum(['xs', 'sm', 'md', 'lg', 'xl']).optional(),
  variant: z.enum(['solid', 'outline', 'subtle', 'soft', 'ghost', 'link']).optional(),
  target: z.enum(['_blank', '_self']).optional()
})

const createImageSchema = () => z.object({
  src: z.string().editor({ input: 'media' }),
  alt: z.string()
})

const createAuthorSchema = () => z.object({
  name: z.string(),
  description: z.string().optional(),
  username: z.string().optional(),
  twitter: z.string().optional(),
  to: z.string().optional(),
  avatar: createImageSchema().optional()
})

const createTestimonialSchema = () => z.object({
  quote: z.string(),
  author: createAuthorSchema()
})

export default defineContentConfig({
  collections: {
    index: defineCollection({
      type: 'page',
      source: 'index.yml',
      schema: z.object({
        hero: z.object({
          badge: z.string().optional(),
          cover: z.string().editor({ input: 'media' }),
          link: createButtonSchema()
        }),
        benefits: z.object({
          title: z.string(),
          items: z.array(z.object({
            icon: z.string(),
            title: z.string(),
            description: z.string()
          }))
        }),
        stats: z.array(z.object({
          value: z.string(),
          label: z.string()
        })),
        about: z.object({
          title: z.string(),
          description: z.string(),
          photo: z.string().editor({ input: 'media' }),
          credentials: z.array(z.string())
        }),
        testimonials: z.array(createTestimonialSchema()),
        cta: z.object({
          title: z.string(),
          description: z.string(),
          link: createButtonSchema()
        }),
        faq: createBaseSchema().extend({
          categories: z.array(
            z.object({
              title: z.string().nonempty(),
              questions: z.array(
                z.object({
                  label: z.string().nonempty(),
                  content: z.string().nonempty()
                })
              )
            }))
        })
      })
    }),
    books: defineCollection({
      type: 'page',
      source: 'books/*.yml',
      schema: z.object({
        cover: z.string().editor({ input: 'media' }),
        subtitle: z.string(),
        category: z.string(),
        synopsis: z.string(),
        pages: z.number().optional(),
        techniques: z.string().optional(),
        experts: z.string().optional(),
        prices: z.array(z.object({
          format: z.string(),
          price: z.string()
        })).optional(),
        benefits: z.array(z.string()).optional(),
        chapters: z.array(z.string()),
        audience: z.string().optional()
      })
    }),
    about: defineCollection({
      type: 'page',
      source: 'about.yml',
      schema: z.object({
        content: z.object({}),
        images: z.array(createImageSchema())
      })
    }),
    blog: defineCollection({
      type: 'page',
      source: 'blog/*.md',
      schema: z.object({
        date: z.string(),
        category: z.string(),
        bookSlug: z.string().optional(),
        readTime: z.number().optional()
      })
    })
  }
})
