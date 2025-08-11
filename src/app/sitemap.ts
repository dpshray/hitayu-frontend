import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
const baseUrl = 'https://hitayuclinic.com'

return [
    {
    url: baseUrl,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 1,
    },
    {
    url: `${baseUrl}/about`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.8,
    },
    {
    url: `${baseUrl}/contact`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.8,
    },
    {
    url: `${baseUrl}/appointment`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.9,
    },
    {
    url: `${baseUrl}/blogs`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.7,
    },
    
    // Services pages       
    {
    url: `${baseUrl}/services`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.9,
    },
    {
    url: `${baseUrl}/services/pharmacy`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.7,
    },
    {
    url: `${baseUrl}/services/daily-opd-services`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.7,
    },
    {
    url: `${baseUrl}/services/ksharsutra-treatment`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.8,
    },
    {
    url: `${baseUrl}/services/panchakarma`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.8,
    },
    {
    url: `${baseUrl}/services/suwarna-prashan`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.7,
    },
    
    // Legal pages
    {
    url: `${baseUrl}/privacy-policy`,
    lastModified: new Date(),
    changeFrequency: 'yearly',
    priority: 0.3,
    },
    {
    url: `${baseUrl}/terms-conditons`,
    lastModified: new Date(),
    changeFrequency: 'yearly',
    priority: 0.3,
    },
    
    // Admin pages (lower priority as they're not public-facing)
    {
    url: `${baseUrl}/admin`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.1,
    },
    {
    url: `${baseUrl}/admin/dashboard`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.1,
    },
    {
    url: `${baseUrl}/admin/appointments`,
    lastModified: new Date(),
    changeFrequency: 'daily',
    priority: 0.1,
    },
    {
    url: `${baseUrl}/admin/contacts`,
    lastModified: new Date(),
    changeFrequency: 'daily',
    priority: 0.1,
    },
    {
    url: `${baseUrl}/admin/blog`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.1,
    },
    
    // Login page
    {
    url: `${baseUrl}/login`,
    lastModified: new Date(),
    changeFrequency: 'yearly',
    priority: 0.2,
    },
]
}
