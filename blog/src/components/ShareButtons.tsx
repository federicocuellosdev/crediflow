import { Facebook, Twitter, MessageCircle, Copy } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface ShareButtonsProps {
  title: string;
  url?: string;
  variant?: 'default' | 'hero';
}

export function ShareButtons({ title, url = window.location.href, variant = 'default' }: ShareButtonsProps) {
  const encodedTitle = encodeURIComponent(title);
  const encodedUrl = encodeURIComponent(url);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      toast.success('¡Enlace copiado!');
    } catch (error) {
      toast.error('No se pudo copiar el enlace');
    }
  };

  const shareOptions = [
    {
      name: 'Facebook',
      icon: Facebook,
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      color: variant === 'hero' 
        ? 'hover:bg-white/20 hover:text-white' 
        : 'hover:bg-blue-50 hover:text-blue-600'
    },
    {
      name: 'Twitter',
      icon: Twitter,
      url: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
      color: variant === 'hero' 
        ? 'hover:bg-white/20 hover:text-white' 
        : 'hover:bg-gray-50 hover:text-gray-900'
    },
    {
      name: 'WhatsApp',
      icon: MessageCircle,
      url: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
      color: variant === 'hero' 
        ? 'hover:bg-white/20 hover:text-white' 
        : 'hover:bg-green-50 hover:text-green-600'
    }
  ];

  const baseStyles = variant === 'hero' 
    ? 'w-10 h-10 rounded-full border border-white/30 flex items-center justify-center transition-colors text-white/80'
    : 'w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center transition-colors';

  const copyButtonStyles = variant === 'hero'
    ? 'w-10 h-10 rounded-full border border-white/30 flex items-center justify-center transition-colors hover:bg-white/20 hover:text-white text-white/80'
    : 'w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center transition-colors hover:bg-gray-50 hover:text-gray-900';

  return (
    <div className="flex gap-2">
      {shareOptions.map((option) => (
        <a
          key={option.name}
          href={option.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`${baseStyles} ${option.color}`}
          aria-label={`Compartir en ${option.name}`}
        >
          <option.icon className="w-4 h-4" />
        </a>
      ))}
      <button
        onClick={handleCopyLink}
        className={copyButtonStyles}
        aria-label="Copiar enlace"
      >
        <Copy className="w-4 h-4" />
      </button>
    </div>
  );
}