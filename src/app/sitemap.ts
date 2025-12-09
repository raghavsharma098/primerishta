import api from "@/lib/axios";
import { IDynamicPage } from "@/lib/types";

export default async function sitemap() {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://primerishta.com';
  
  let dynamicPages: IDynamicPage[] = [];
  
  // Only fetch dynamic pages if API base URL is configured
  if (process.env.NEXT_PUBLIC_API_BASE_URL) {
    try {
      const { data } = await api.get("/dynamicpages");
      dynamicPages = data.data as IDynamicPage[];
    } catch (error) {
      console.error('Failed to fetch dynamic pages for sitemap:', error);
    }
  }

  // Generate for pages
  const pagesUrl = dynamicPages.map(({ slug }) => ({
    url: `${baseUrl}/${slug}`,
    lastModified: new Date(),
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      priority: 1,
    },
    {
      url: `${baseUrl}/about-us`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/membership`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/refund-policy`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/press`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/help`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/safety`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/service-agreement`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/matchmaking-plans`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/stories`,
      lastModified: new Date(),
    },
    ...pagesUrl,
  ];
}
