'use client';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { languages, LanguageCode } from '@/lib/i18n';
import { useTranslation } from '@/hooks/use-translation';
import { Languages as LanguageIcon } from 'lucide-react';
import { useSidebar } from '../ui/sidebar';
import { useAuth } from '@/hooks/use-auth';

export function LanguageSwitcher() {
  const { language, setLanguage } = useTranslation();
  const { state } = useSidebar();
  const { user, updateUserProfile } = useAuth();


  const handleLanguageChange = (langCode: LanguageCode) => {
    setLanguage(langCode);
    if (user) {
      updateUserProfile(user.id, { language: langCode });
    }
  }

  if (state === 'collapsed') {
    return (
        <Select onValueChange={(value) => handleLanguageChange(value as LanguageCode)} value={language}>
            <SelectTrigger className="h-8 w-8 p-0 [&>span]:hidden">
                <SelectValue />
                 <LanguageIcon className="m-auto h-4 w-4" />
            </SelectTrigger>
            <SelectContent align="center">
                {languages.map((lang) => (
                <SelectItem key={lang.code} value={lang.code}>
                    {lang.name}
                </SelectItem>
                ))}
            </SelectContent>
        </Select>
    );
  }

  return (
    <div className="flex items-center gap-2 text-sm">
        <LanguageIcon className="h-4 w-4 shrink-0" />
        <div className="flex-1">
            <Select onValueChange={(value) => handleLanguageChange(value as LanguageCode)} value={language}>
                <SelectTrigger className="h-8 border-none bg-transparent shadow-none [&>span]:truncate">
                    <SelectValue />
                </SelectTrigger>
                <SelectContent>
                    {languages.map((lang) => (
                    <SelectItem key={lang.code} value={lang.code}>
                        {lang.name}
                    </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
    </div>
  );
}
