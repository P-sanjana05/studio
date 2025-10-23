'use client';

import Link from 'next/link';
import Image from 'next/image';
import { formatDistanceToNow } from 'date-fns';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Post } from '@/lib/types';
import { findUserById } from '@/lib/data';

type PostCardProps = {
  post: Post;
};

export function PostCard({ post }: PostCardProps) {
  const requester = findUserById(post.requesterId);

  const getStatusVariant = () => {
    switch (post.status) {
      case 'Open':
        return 'secondary';
      case 'In Progress':
        return 'default';
      case 'Completed':
        return 'outline';
      default:
        return 'secondary';
    }
  };

  return (
    <Card className="flex flex-col overflow-hidden transition-shadow hover:shadow-lg">
      <Link href={`/post/${post.id}`} className="flex flex-col h-full">
        <CardHeader>
          <div className="relative h-40 w-full">
            <Image
              src={post.imageUrl || 'https://picsum.photos/seed/placeholder/600/400'}
              alt={post.title}
              fill
              className="rounded-t-lg object-cover"
              data-ai-hint="various objects"
            />
          </div>
          <CardTitle className="mt-4 truncate pt-2">{post.title}</CardTitle>
          <div className="flex items-center gap-2 pt-2">
            <Badge variant="outline">{post.category}</Badge>
            <Badge variant={post.urgency === 'Urgent' ? 'destructive' : 'secondary'}>
              {post.urgency}
            </Badge>
            <Badge variant={getStatusVariant()}>{post.status}</Badge>
          </div>
        </CardHeader>
        <CardContent className="flex-grow">
          <CardDescription className="line-clamp-2">{post.description}</CardDescription>
        </CardContent>
        <CardFooter className="flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Avatar className="h-6 w-6">
              <AvatarImage src={requester?.avatarUrl} alt={requester?.name} />
              <AvatarFallback>{requester?.name?.[0]}</AvatarFallback>
            </Avatar>
            <span>{requester?.name || 'Unknown User'}</span>
          </div>
          <span>{formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}</span>
        </CardFooter>
      </Link>
    </Card>
  );
}
