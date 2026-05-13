import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

export function getContent(folder: string) {
  const dir = path.join(process.cwd(), 'content', folder);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).map((file) => {
    const raw = fs.readFileSync(path.join(dir, file), 'utf8');
    const { data } = matter(raw);
    return data;
  });
}
