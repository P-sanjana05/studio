'use client';

import { useEffect, useState } from 'react';
import { PostCard } from '@/components/app/PostCard';
import { useAuth } from '@/hooks/use-auth';
import { posts as allPosts } from '@/lib/data';
import { Post } from '@/lib/types';
import { useTranslation } from '@/hooks/use-translation';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { usePathname, useSearchParams } from 'next/navigation';

export default function MyRequestsPage() {
  const { user } = useAuth();
  const { t } = useTranslation();
  const [createdPosts, setCreatedPosts] = useState<Post[]>([]);
  const [helpingPosts, setHelpingPosts] = useState<Post[]>([]);
  // We use these to force a re-render when data changes in `lib/data.ts`
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (user) {
      const userCreated = allPosts.filter((post) => post.requesterId === user.id);
      const userHelping = allPosts.filter((post) => post.volunteerId === user.id);
      setCreatedPosts(userCreated.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
      setHelpingPosts(userHelping.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
    }
  }, [user, pathname, searchParams]);

  return (
    <div className="container mx-auto p-4 md:p-6">
      <h1 className="mb-6 text-2xl font-bold md:text-3xl">{t('nav.my_requests')}</h1>
      
      <Tabs defaultValue="created">
        <TabsList className="grid w-full grid-cols-2 md:w-[400px]">
          <TabsTrigger value="created">{t('my_requests.created_by_me')}</TabsTrigger>
          <TabsTrigger value="helping">{t('my_requests.im_helping')}</TabsTrigger>
        </TabsList>
        <TabsContent value="created" className="mt-6">
          {createdPosts.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {createdPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <div className="mt-16 text-center text-muted-foreground">
              <p>You haven't created any requests yet.</p>
            </div>
          )}
        </TabsContent>
        <TabsContent value="helping" className="mt-6">
          {helpingPosts.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {helpingPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <div className="mt-16 text-center text-muted-foreground">
              <p>You aren't helping with any requests at the moment.</p>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
