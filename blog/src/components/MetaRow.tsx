import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { ShareButtons } from './ShareButtons';

interface MetaRowProps {
  author: {
    name: string;
    avatar?: string;
  };
  publishedDate: string;
  readTime: string;
  title: string;
}

export function MetaRow({ author, publishedDate, readTime, title }: MetaRowProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-4 border-b border-gray-100">
      <div className="flex items-center gap-4">
        <Avatar className="w-12 h-12">
          <AvatarImage src={author.avatar} alt={author.name} />
          <AvatarFallback className="bg-[#6E2CB2]/10 text-[#6E2CB2] font-medium">
            {author.name.split(' ').map(n => n[0]).join('')}
          </AvatarFallback>
        </Avatar>
        <div className="flex flex-col sm:flex-row sm:items-center gap-2">
          <span className="font-medium text-gray-900">{author.name}</span>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <span>{publishedDate}</span>
            <span>•</span>
            <Badge variant="secondary" className="bg-gray-100 text-gray-700">
              {readTime} de lectura
            </Badge>
          </div>
        </div>
      </div>
      <ShareButtons title={title} />
    </div>
  );
}