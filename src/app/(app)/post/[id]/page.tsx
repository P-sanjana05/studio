'use client';

import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { format } from 'date-fns';
import { ArrowLeft, MessageSquare, CheckCircle, Star } from 'lucide-react';

import { getPostById, findUserById, updatePost, createChat, updateUser, posts as allPosts } from '@/lib/data';
import { Post, User } from '@/lib/types';
import { useAuth } from '@/hooks/use-auth';
import { useTranslation } from '@/hooks/use-translation';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

export default function PostDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const { t } = useTranslation();
  const { toast } = useToast();
  
  const [post, setPost] = useState<Post | null>(null);
  const [requester, setRequester] = useState<User | null>(null);
  const [volunteer, setVolunteer] = useState<User | null>(null);
  const [rating, setRating] = useState(0);

  const id = Array.isArray(params.id) ? params.id[0] : params.id;

  useEffect(() => {
    if (id) {
      const foundPost = getPostById(id);
      if (foundPost) {
        setPost(foundPost);
        setRequester(findUserById(foundPost.requesterId) || null);
        if (foundPost.volunteerId) {
          setVolunteer(findUserById(foundPost.volunteerId) || null);
        }
        if (foundPost.rating) {
            setRating(foundPost.rating);
        }
      }
    }
  }, [id]);

  const handleAcceptHelp = () => {
    if (!user || !post) return;
    const newChat = createChat(post.id, [post.requesterId, user.id]);
    const updatedPost = updatePost(post.id, { volunteerId: user.id, status: 'In Progress', chatId: newChat.id });
    if(updatedPost) {
        setPost(updatedPost);
        setVolunteer(user);
        
        // This is a workaround to trigger re-render on the requests page
        const userHelping = allPosts.filter((p) => p.volunteerId === user.id);
        
        toast({ title: "Help Accepted!", description: "You can now chat with the requester." });
    }
  };
  
  const handleMarkComplete = () => {
    if (!user || !post) return;
    
    // In a real app, you'd have a more robust state machine.
    // For this mock, we'll just complete it from the volunteer's side and give points.
    const updatedPost = updatePost(post.id, { status: 'Completed' });
    if(updatedPost && updatedPost.volunteerId) {
        const currentVolunteer = findUserById(updatedPost.volunteerId);
        if(currentVolunteer){
            updateUser(currentVolunteer.id, { points: currentVolunteer.points + 10 });
        }
        setPost(updatedPost);
        toast({ title: "Task Completed!", description: "You've earned 10 points!" });
    }
  };

  const handleSetRating = (newRating: number) => {
    if (!post || post.status !== 'Completed' || user?.id !== post.requesterId) return;
    setRating(newRating);
    updatePost(post.id, { rating: newRating });
    toast({ title: "Rating Submitted", description: `You rated this help ${newRating} stars.`});
  }

  if (!post || !requester) {
    return <div className="flex h-full items-center justify-center p-4">Loading...</div>;
  }

  const isUserInvolved = user?.id === post.requesterId || user?.id === post.volunteerId;

  return (
    <div className="container mx-auto max-w-4xl p-4 md:p-6">
      <Button variant="ghost" onClick={() => router.back()} className="mb-4">
        <ArrowLeft className="mr-2 h-4 w-4" /> Back to requests
      </Button>
      <Card>
        <CardHeader>
          {post.imageUrl && (
            <div className="relative mb-4 h-64 w-full">
              <Image src={post.imageUrl} alt={post.title} layout="fill" className="rounded-lg object-cover" />
            </div>
          )}
          <CardTitle className="text-3xl font-bold">{post.title}</CardTitle>
          <div className="flex flex-wrap items-center gap-2 pt-2 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Avatar className="h-8 w-8">
                <AvatarImage src={requester.avatarUrl} alt={requester.name} />
                <AvatarFallback>{requester.name[0]}</AvatarFallback>
              </Avatar>
              <span>{t('post.posted_by')} <strong>{requester.name}</strong></span>
            </div>
            <span>&bull;</span>
            <span>{format(new Date(post.createdAt), 'PP')}</span>
          </div>
          <div className="flex items-center gap-2 pt-4">
            <Badge variant="outline">{t('post.category')}: {post.category}</Badge>
            <Badge variant={post.urgency === 'Urgent' ? 'destructive' : 'secondary'}>{t('post.urgency')}: {post.urgency}</Badge>
            <Badge variant={post.status === 'Open' ? 'secondary' : 'default'}>{t('post.status')}: {post.status}</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <p className="whitespace-pre-wrap text-base leading-relaxed">{post.description}</p>
          
          <div className="mt-8 space-y-4">
            {post.status === 'Open' && user?.id !== post.requesterId && (
              <Button onClick={handleAcceptHelp} className="w-full md:w-auto">
                <CheckCircle className="mr-2 h-4 w-4" /> {t('post.accept_help')}
              </Button>
            )}

            {isUserInvolved && post.chatId && post.status !== 'Completed' && (
              <Button asChild className="w-full md:w-auto" variant="outline">
                <Link href={`/chat/${post.chatId}`}>
                  <MessageSquare className="mr-2 h-4 w-4" /> {t('post.view_chat')}
                </Link>
              </Button>
            )}

            {user?.id === post.volunteerId && post.status === 'In Progress' && (
              <AlertDialog>
                <AlertDialogTrigger asChild>
                    <Button className="w-full md:w-auto bg-accent text-accent-foreground hover:bg-accent/90">
                        <CheckCircle className="mr-2 h-4 w-4" /> {t('post.mark_complete')}
                    </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                    <AlertDialogHeader>
                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                        This will mark the task as completed. The requester will be notified.
                    </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={handleMarkComplete}>Confirm</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            )}
            
            {post.status === 'Completed' && (
                 <Card className="bg-secondary">
                    <CardHeader>
                        <CardTitle className="text-xl">Task Completed</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {volunteer && <p>Thank you <strong>{volunteer.name}</strong> for your help!</p>}
                        {user?.id === post.requesterId && (
                            <div className="mt-4">
                                <p className="mb-2 font-medium">{t('post.rate_volunteer')}</p>
                                <div className="flex items-center gap-1">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <button key={star} onClick={() => handleSetRating(star)}>
                                            <Star className={`h-6 w-6 transition-colors ${rating >= star ? 'text-yellow-400 fill-yellow-400' : 'text-muted-foreground'}`}/>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                        {user?.id !== post.requesterId && post.rating && (
                             <div className="mt-4 flex items-center gap-2">
                                <p className="font-medium">Requester's rating:</p>
                                <div className="flex items-center gap-1">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <Star key={star} className={`h-5 w-5 ${post.rating && post.rating >= star ? 'text-yellow-400 fill-yellow-400' : 'text-muted-foreground'}`}/>
                                    ))}
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
