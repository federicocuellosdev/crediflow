import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { ShareButtons } from './ShareButtons';

interface AuthorCardProps {
  author: {
    name: string;
    bio: string;
    avatar?: string;
    social?: {
      twitter?: string;
      linkedin?: string;
    };
  };
  articleTitle: string;
}

export function AuthorCard({ author, articleTitle }: AuthorCardProps) {
  return (
    <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 my-8">
      <div className="flex flex-col sm:flex-row gap-4">
        <Avatar className="w-16 h-16 mx-auto sm:mx-0">
          <AvatarImage src={author.avatar} alt={author.name} />
          <AvatarFallback className="bg-[#6E2CB2]/10 text-[#6E2CB2] font-medium text-lg">
            {author.name.split(' ').map(n => n[0]).join('')}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1 text-center sm:text-left">
          <h4 className="font-semibold text-gray-900 mb-2">{author.name}</h4>
          <p className="text-gray-600 text-sm mb-4">{author.bio}</p>
          <div className="flex justify-center sm:justify-start">
            <ShareButtons title={articleTitle} />
          </div>
        </div>
      </div>
    </div>
  );
}