'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useAuth } from '@/hooks/use-auth';
import { useTranslation } from '@/hooks/use-translation';
import { posts as allPosts, findUserById } from '@/lib/data';
import { User } from '@/lib/types';
import { Handshake } from 'lucide-react';
import Link from 'next/link';

export default function HistoryPage() {
  const { user } = useAuth();
  const { t } = useTranslation();
  const [helpedUsers, setHelpedUsers] = useState<User[]>([]);

  useEffect(() => {
    if (user) {
      const completedHelps = allPosts.filter(
        (post) => post.volunteerId === user.id && post.status === 'Completed'
      );
      const requesterIds = [...new Set(completedHelps.map((post) => post.requesterId))];
      const users = requesterIds.map(id => findUserById(id)).filter(Boolean) as User[];
      setHelpedUsers(users);
    }
  }, [user]);

  return (
    <div className="container mx-auto p-4 md:p-6">
      <h1 className="mb-6 text-2xl font-bold md:text-3xl">{t('nav.history')}</h1>
      <Card>
        <CardHeader>
          <CardTitle>People You've Helped</CardTitle>
        </CardHeader>
        <CardContent>
          {helpedUsers.length > 0 ? (
            <div className="space-y-4">
              {helpedUsers.map((helpedUser) => (
                <div key={helpedUser.id} className="flex items-center justify-between rounded-lg border p-4">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={helpedUser.avatarUrl} alt={helpedUser.name} />
                      <AvatarFallback>{helpedUser.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold">{helpedUser.name}</p>
                      <p className="text-sm text-muted-foreground">{helpedUser.flatNumber}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-10 text-center text-muted-foreground">
                <Handshake className="mx-auto h-12 w-12" />
                <p className="mt-4">You haven't helped anyone yet.</p>
                <p>Accept a request to get started!</p>
                 <Link href="/home" className="mt-4 inline-block text-primary underline">
                    Find requests
                </Link>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
