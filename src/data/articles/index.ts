import { ArticleItem } from "@/types";
import { whatIsSoftwareEngineering } from "./what-is-software-engineering";
import { backendEngineering } from "./backend-engineering";
import { understandingKubernetes } from "./understanding-kubernetes";
import { agenticSoftwareEngineering } from "./agentic-software-engineering";

export const articles: ArticleItem[] = [
  // whatIsSoftwareEngineering,
  // backendEngineering,
  // understandingKubernetes,
  // agenticSoftwareEngineering,
];

export const hasArticles = articles.length > 0;

export function getArticleBySlug(slug: string): ArticleItem | undefined {
  return articles.find((article) => article.slug === slug);
}

export function getAllCategories(): string[] {
  return Array.from(new Set(articles.map((a) => a.category)));
}
