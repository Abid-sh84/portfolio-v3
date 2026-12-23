// "From my blog": the latest posts as the fanned cards. Server component, so it can read content/blogs.
import { formatDate, getAllBlogs } from "@/lib/blog";
import BlogFan from "./BlogFan";

export default function BlogSection() {
  const posts = getAllBlogs()
    .slice(0, 5)
    .map(({ slug, frontmatter, readingTime }) => ({
      slug,
      title: frontmatter.title,
      category: frontmatter.category,
      image: frontmatter.coverImage,
      meta: `${formatDate(frontmatter.date)} · ${readingTime}`,
    }));

  return <BlogFan posts={posts} />;
}
