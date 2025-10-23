'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useAuth } from '@/hooks/use-auth';
import { useTranslation } from '@/hooks/use-translation';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Edit } from 'lucide-react';
import { useState, useEffect } from 'react';
import { findSocietyById } from '@/lib/data';
import { Society } from '@/lib/types';

const formSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  flatNumber: z.string().min(1, 'Flat/House number is required'),
  mobileNumber: z.string().optional(),
});

export default function ProfilePage() {
  const { user, updateUserProfile } = useAuth();
  const { t } = useTranslation();
  const { toast } = useToast();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [society, setSociety] = useState<Society | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    values: {
      name: user?.name || '',
      flatNumber: user?.flatNumber || '',
      mobileNumber: user?.mobileNumber || '',
    },
  });
  
  useEffect(() => {
    if (user?.societyId) {
        const foundSociety = findSocietyById(user.societyId);
        if (foundSociety) {
            setSociety(foundSociety);
        }
    }
  }, [user]);

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    if (!user) return;
    const updatedUser = await updateUserProfile(user.id, values);
    if (updatedUser) {
      toast({ title: 'Profile Updated', description: 'Your information has been saved.' });
      setIsDialogOpen(false);
    } else {
      toast({ variant: 'destructive', title: 'Update Failed', description: 'Could not update your profile.' });
    }
  };
  
  if (!user) {
    return null;
  }

  return (
    <div className="container mx-auto p-4 md:p-6">
      <h1 className="mb-6 text-2xl font-bold md:text-3xl">{t('profile.title')}</h1>
      <Card className="mx-auto max-w-lg">
        <CardHeader className="items-center text-center">
          <Avatar className="h-24 w-24">
            <AvatarImage src={user.avatarUrl} alt={user.name} />
            <AvatarFallback className="text-3xl">{user.name[0]}</AvatarFallback>
          </Avatar>
          <CardTitle className="pt-4 text-3xl">{user.name}</CardTitle>
          <CardDescription>{user.email}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="flex items-center justify-between rounded-lg border p-4">
                <span className="text-muted-foreground">Society</span>
                <span className="font-medium">{society?.name}</span>
            </div>
            <div className="flex items-center justify-between rounded-lg border p-4">
                <span className="text-muted-foreground">Flat/House No.</span>
                <span className="font-medium">{user.flatNumber}</span>
            </div>
             <div className="flex items-center justify-between rounded-lg border p-4">
                <span className="text-muted-foreground">Mobile</span>
                <span className="font-medium">{user.mobileNumber || 'Not set'}</span>
            </div>
             <div className="flex items-center justify-between rounded-lg border p-4">
                <span className="text-muted-foreground">{t('profile.points')}</span>
                <span className="font-semibold text-primary text-lg">{user.points}</span>
            </div>
            
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" className="w-full !mt-6">
                  <Edit className="mr-2 h-4 w-4" /> {t('profile.edit_profile')}
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>{t('profile.edit_profile')}</DialogTitle>
                  <DialogDescription>
                    Make changes to your profile here. Click save when you're done.
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">{t('setup_profile.name')}</Label>
                    <Input id="name" {...form.register('name')} />
                    {form.formState.errors.name && <p className="text-sm text-destructive">{form.formState.errors.name.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="flatNumber">{t('setup_profile.flat')}</Label>
                    <Input id="flatNumber" {...form.register('flatNumber')} />
                    {form.formState.errors.flatNumber && <p className="text-sm text-destructive">{form.formState.errors.flatNumber.message}</p>}
                  </div>
                   <div className="space-y-2">
                    <Label htmlFor="mobileNumber">{t('setup_profile.mobile')}</Label>
                    <Input id="mobileNumber" {...form.register('mobileNumber')} />
                    {form.formState.errors.mobileNumber && <p className="text-sm text-destructive">{form.formState.errors.mobileNumber.message}</p>}
                  </div>
                  <DialogFooter>
                    <DialogClose asChild>
                      <Button type="button" variant="outline">{t('button.cancel')}</Button>
                    </DialogClose>
                    <Button type="submit" disabled={form.formState.isSubmitting}>
                      {form.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                      {t('button.save')}
                    </Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
        </CardContent>
      </Card>
    </div>
  );
}
