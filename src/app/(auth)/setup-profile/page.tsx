'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Loader2 } from 'lucide-react';
import React from 'react';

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

const formSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  flatNumber: z.string().min(1, 'Flat/House number is required'),
  societyCode: z.string().min(1, 'Society code is required'),
  language: z.enum(['en', 'hi', 'te']),
});

export default function SetupProfilePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const { updateUserProfile, login } = useAuth();
  const { t } = useTranslation();
  const userId = searchParams.get('userId');

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      flatNumber: '',
      societyCode: 'HARMONY123',
      language: 'en',
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    if (!userId) {
      toast({ variant: 'destructive', title: 'Error', description: 'User ID not found. Please sign up again.' });
      router.push('/signup');
      return;
    }

    const society = findSocietyByCode(values.societyCode);
    if (!society) {
      toast({ variant: 'destructive', title: 'Invalid Code', description: 'The society invite code is not valid.' });
      return;
    }

    const updatedUser = await updateUserProfile(userId, {
      name: values.name,
      flatNumber: values.flatNumber,
      societyId: society.id,
      language: values.language as LanguageCode,
    });

    if (updatedUser) {
      await login(updatedUser.email); // Log the user in fully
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

  if (!userId) {
    return (
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Error</CardTitle>
          <CardDescription>No user ID provided. Please go back to sign up.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={() => router.push('/signup')} className="w-full">Go to Sign Up</Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-sm">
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
          <div className="space-y-2">
            <Label htmlFor="flatNumber">{t('setup_profile.flat')}</Label>
            <Input id="flatNumber" {...form.register('flatNumber')} />
            {form.formState.errors.flatNumber && <p className="text-sm text-destructive">{form.formState.errors.flatNumber.message}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="societyCode">{t('setup_profile.society_code')}</Label>
            <Input id="societyCode" {...form.register('societyCode')} />
            {form.formState.errors.societyCode && <p className="text-sm text-destructive">{form.formState.errors.societyCode.message}</p>}
            <p className="text-xs text-muted-foreground">Demo code: HARMONY123</p>
          </div>
          <div className="space-y-2">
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
          <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
            {form.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {t('setup_profile.button')}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
