'use client';

import Link from 'next/link';
import { PlusCircle } from 'lucide-react';
import { PostCard } from '@/components/app/PostCard';
import { Button } from '@/components/ui/button';
import { getPostsForSociety } from '@/lib/data';
import { useAuth } from '@/hooks/use-auth';
import { Post } from '@/lib/types';
import { useTranslation } from '@/hooks/use-translation';
import { useEffect, useState } from 'react';

export default function HomePage() {
  const { user } = useAuth();
  const { t } = useTranslation();
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    if (user?.societyId) {
      setPosts(getPostsForSociety(user.societyId));
    }
  }, [user]);

  return (
    <div className="container mx-auto p-4 md:p-6">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold md:text-3xl">{t('home.title')}</h1>
        <Button asChild>
          <Link href="/post/create">
            <PlusCircle className="mr-2 h-4 w-4" />
            {t('home.create_request')}
          </Link>
        </Button>
      </div>
      {posts.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <div className="mt-16 text-center text-muted-foreground">
          <p>No requests in your community yet.</p>
          <p>Be the first to ask for help!</p>
        </div>
      )}
    </div>
  );
}
