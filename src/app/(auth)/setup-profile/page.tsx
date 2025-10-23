'use client';

import { useRouter } from 'next/navigation';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Loader2 } from 'lucide-react';
import React, { useEffect } from 'react';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/use-auth';
import { Logo } from '@/components/Logo';
import { useTranslation } from '@/hooks/use-translation';
import { languages, LanguageCode } from '@/lib/i18n';
import { findSocietyByCode } from '@/lib/data';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const formSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  flatNumber: z.string().min(1, 'Flat/House number is required'),
  mobileNumber: z.string().optional(),
  language: z.enum(['en', 'hi', 'te']),
  setupType: z.enum(['join', 'create']),
  societyCode: z.string().optional(),
  societyName: z.string().optional(),
}).refine(data => {
    if (data.setupType === 'join') {
        return !!data.societyCode && data.societyCode.length > 0;
    }
    return true;
}, {
    message: 'Society code is required',
    path: ['societyCode'],
}).refine(data => {
    if (data.setupType === 'create') {
        return !!data.societyName && data.societyName.length > 2;
    }
    return true;
}, {
    message: 'Society name must be at least 3 characters',
    path: ['societyName'],
});


export default function SetupProfilePage() {
  const router = useRouter();
  const { toast } = useToast();
  const { firebaseUser, loading, updateUserProfile, createSociety, login } = useAuth();
  const { t } = useTranslation();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      flatNumber: '',
      mobileNumber: '',
      language: 'en',
      setupType: 'join',
      societyCode: 'HARMONY123',
      societyName: '',
    },
  });

  const setupType = useWatch({ control: form.control, name: 'setupType' });

  // If user is not logged in, redirect to signup
  useEffect(() => {
    if (!loading && !firebaseUser) {
        router.replace('/signup');
    }
  }, [firebaseUser, loading, router])

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    if (!firebaseUser) {
      toast({ variant: 'destructive', title: 'Error', description: 'You are not logged in. Please sign up or log in.' });
      router.push('/signup');
      return;
    }

    let societyId: string | undefined;

    if (values.setupType === 'join') {
        // This is still using mock data. This needs to be migrated to Firestore.
        const society = findSocietyByCode(values.societyCode!);
        if (!society) {
            form.setError('societyCode', { type: 'manual', message: 'Invalid society invite code.' });
            return;
        }
        societyId = society.id;
    } else { // Create society
        // This is still using mock data. This needs to be migrated to Firestore.
        const newSociety = await createSociety(values.societyName!);
        if (!newSociety) {
             form.setError('societyName', { type: 'manual', message: 'Could not create society.' });
            return;
        }
        societyId = newSociety.id;
        toast({ title: 'Society Created!', description: `Your invite code is ${newSociety.inviteCode}`});
    }

    const updatedUser = await updateUserProfile(firebaseUser.uid, {
      name: values.name,
      flatNumber: values.flatNumber,
      mobileNumber: values.mobileNumber,
      societyId: societyId,
      language: values.language as LanguageCode,
      email: firebaseUser.email, // Make sure email is persisted
      points: 0, // Start with 0 points
    });

    if (updatedUser) {
      toast({
        title: 'Profile Updated',
        description: 'Welcome to Neighbourly!',
      });
      router.push('/home');
    } else {
      toast({
        variant: 'destructive',
        title: 'Update Failed',
        description: 'Could not update your profile. Please try again.',
      });
    }
  };
  
  if (loading || !firebaseUser) {
    return (
        <div className="flex h-screen items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
    );
  }


  return (
    <Card className="w-full max-w-md">
      <CardHeader className="items-center text-center">
        <Logo />
        <CardTitle className="text-2xl">{t('setup_profile.title')}</CardTitle>
        <CardDescription>{t('setup_profile.subtitle')}</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="name">{t('setup_profile.name')}</Label>
                <Input id="name" {...form.register('name')} />
                {form.formState.errors.name && <p className="text-sm text-destructive">{form.formState.errors.name.message}</p>}
            </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
            </div>
            
            <Tabs 
              defaultValue="join" 
              className="w-full pt-4" 
              onValueChange={(value) => form.setValue('setupType', value as 'join' | 'create')}
            >
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="join">{t('setup_profile.join_society')}</TabsTrigger>
                    <TabsTrigger value="create">{t('setup_profile.create_society')}</TabsTrigger>
                </TabsList>
                <TabsContent value="join" className="space-y-4 pt-4">
                    <div className="space-y-2">
                        <Label htmlFor="societyCode">{t('setup_profile.society_code')}</Label>
                        <Input id="societyCode" {...form.register('societyCode')} />
                        {form.formState.errors.societyCode && <p className="text-sm text-destructive">{form.formState.errors.societyCode.message}</p>}
                        <p className="text-xs text-muted-foreground">Demo code: HARMONY123</p>
                    </div>
                </TabsContent>
                <TabsContent value="create" className="space-y-4 pt-4">
                     <div className="space-y-2">
                        <Label htmlFor="societyName">{t('setup_profile.society_name')}</Label>
                        <Input id="societyName" {...form.register('societyName')} />
                        {form.formState.errors.societyName && <p className="text-sm text-destructive">{form.formState.errors.societyName.message}</p>}
                    </div>
                </TabsContent>
            </Tabs>
            

            <div className="space-y-2 pt-4">
                <Label htmlFor="language">{t('setup_profile.language')}</Label>
                <Select onValueChange={(value) => form.setValue('language', value as LanguageCode)} defaultValue={form.getValues('language')}>
                <SelectTrigger>
                    <SelectValue placeholder="Select a language" />
                </SelectTrigger>
                <SelectContent>
                    {languages.map(lang => (
                    <SelectItem key={lang.code} value={lang.code}>{lang.name}</SelectItem>
                    ))}
                </SelectContent>
                </Select>
            </div>
            <Button type="submit" className="w-full !mt-8" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {t('setup_profile.button')}
            </Button>
        </form>
      </CardContent>
    </Card>
  );
}
