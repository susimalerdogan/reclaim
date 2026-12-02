import type { Category } from "./subscriptions";

export type CatalogService = {
  id: string;
  name: string;
  category: Category;
  logo: string;
};

const entries = [
  ["netflix", "Netflix", "Entertainment"],
  ["spotify", "Spotify", "Entertainment"],
  ["youtube-premium", "YouTube Premium", "Entertainment"],
  ["disney-plus", "Disney+", "Entertainment"],
  ["amazon-prime", "Amazon Prime", "Entertainment"],
  ["apple-music", "Apple Music", "Entertainment"],
  ["figma", "Figma", "Productivity"],
  ["notion", "Notion", "Productivity"],
  ["adobe", "Adobe", "Creative"],
  ["canva", "Canva", "Creative"],
  ["icloud", "iCloud", "Storage"],
  ["google-one", "Google One", "Storage"],
  ["dropbox", "Dropbox", "Storage"],
  ["microsoft-365", "Microsoft 365", "Productivity"],
  ["chatgpt", "ChatGPT", "Productivity"],
  ["github", "GitHub", "Productivity"],
  ["duolingo", "Duolingo", "Education"],
  ["headspace", "Headspace", "Wellness"],
] as const;

export const serviceCatalog: CatalogService[] = entries.map(([id, name, category]) => ({
  id, name, category, logo: `/brands/${id}.svg`,
}));

export function findService(id: string) {
  return serviceCatalog.find((service) => service.id === id);
}

export function identifyService(name: string, serviceId?: string | null) {
  const storedService = serviceId ? findService(serviceId) : undefined;
  return storedService ?? serviceCatalog.find((service) => service.name.toLowerCase() === name.trim().toLowerCase());
}
