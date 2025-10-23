'use client';

import { useAuth } from '@/hooks/use-auth';
import { useTranslation } from '@/hooks/use-translation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Lock, Zap } from 'lucide-react';

const FACILITIES_UNLOCK_THRESHOLD = 1000;

const lockedFacilities = [
  { name: 'Clubhouse Access', icon: '🏛️' },
  { name: 'Swimming Pool Pass', icon: '🏊' },
  { name: 'Priority Gym Slot', icon: '🏋️' },
  { name: 'Guest Parking Permit', icon: '🚗' },
];

const unlockedFacilities = [
    { name: 'Clubhouse Access', icon: '🏛️', description: 'Book the society clubhouse for private events.' },
    { name: 'Swimming Pool Pass', icon: '🏊', description: 'Enjoy unlimited access to the swimming pool.' },
    { name: 'Priority Gym Slot', icon: '🏋️', description: 'Book premium time slots at the gym.' },
    { name: 'Guest Parking Permit', icon: '🚗', description: 'Get a dedicated parking spot for your guests.' },
];

export default function FacilitiesPage() {
  const { user } = useAuth();
  const { t } = useTranslation();

  const points = user?.points || 0;
  const canUnlock = points >= FACILITIES_UNLOCK_THRESHOLD;
  const progress = Math.min((points / FACILITIES_UNLOCK_THRESHOLD) * 100, 100);
  const pointsNeeded = FACILITIES_UNLOCK_THRESHOLD - points;

  return (
    <div className="container mx-auto p-4 md:p-6">
      <h1 className="mb-6 text-2xl font-bold md:text-3xl">{t('nav.facilities')}</h1>
      
      {!canUnlock && (
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Unlock Premium Facilities</CardTitle>
            <CardDescription>
              Earn {FACILITIES_UNLOCK_THRESHOLD} points by helping your neighbours to unlock exclusive society facilities.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-4 text-center">
              <p className="text-2xl font-bold text-primary">{pointsNeeded}</p>
              <p className="text-sm text-muted-foreground">more points to go!</p>
            </div>
            <Progress value={progress} className="w-full" />
            <div className="mt-2 flex justify-between text-sm text-muted-foreground">
              <span>{points} Points</span>
              <span>{FACILITIES_UNLOCK_THRESHOLD} Points</span>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {(canUnlock ? unlockedFacilities : lockedFacilities).map((facility) => (
          <Card key={facility.name} className={`flex flex-col ${!canUnlock ? 'items-center justify-center text-center bg-secondary' : ''}`}>
            <CardHeader>
                <div className="mx-auto text-4xl mb-4">{facility.icon}</div>
              <CardTitle>{facility.name}</CardTitle>
              {canUnlock && 'description' in facility && (
                <CardDescription>{facility.description}</CardDescription>
              )}
            </CardHeader>
            <CardContent className="flex-grow flex items-end">
              {canUnlock ? (
                <div className="flex items-center text-sm font-medium text-green-600">
                  <Zap className="mr-2 h-4 w-4" /> Unlocked
                </div>
              ) : (
                <div className="flex items-center text-sm font-medium text-muted-foreground">
                  <Lock className="mr-2 h-4 w-4" /> Locked
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
