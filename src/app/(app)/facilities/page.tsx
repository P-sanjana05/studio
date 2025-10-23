'use client';

import { useAuth } from '@/hooks/use-auth';
import { useTranslation } from '@/hooks/use-translation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Lock, Check, Medal, Star, Crown, Loader2 } from 'lucide-react';

const tiers = [
  {
    name: 'Tier 1 – “Helping Hero”',
    pointsRange: '1000–2000 points',
    pointsRequired: 1000,
    icon: <Medal className="h-6 w-6 text-yellow-500" />,
    rewards: [
      'Priority Parking Spot',
      'Free entry to community events',
      'Feature on the Society’s “Wall of Fame”',
      'Access to private “Helpers’ Circle” chat',
      'Discount coupons from local stores',
    ],
  },
  {
    name: 'Tier 2 – “Community Star”',
    pointsRange: '2000–4000 points',
    pointsRequired: 2000,
    icon: <Star className="h-6 w-6 text-blue-500" />,
    rewards: [
      'Free monthly access to the gym / swimming pool',
      'Priority booking for society halls',
      'Laundry / housekeeping discount vouchers',
      'Car wash service once a month',
      'Invited to represent the society in meetings',
    ],
  },
  {
    name: 'Tier 3 – “Neighbourhood Legend”',
    pointsRange: '4000+ points',
    pointsRequired: 4000,
    icon: <Crown className="h-6 w-6 text-purple-500" />,
    rewards: [
      'Free maintenance fee for one month',
      'Recognition certificate / medal',
      'Special “Thank You” gift box',
      'Lifetime premium badge in the app',
      'Become a “Neighbourhood Ambassador”',
    ],
  },
];

export default function FacilitiesPage() {
  const { user, loading } = useAuth();
  const { t } = useTranslation();

  if (loading || !user) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const points = user.points;
  
  const nextTier = tiers.find(tier => points < tier.pointsRequired);
  const pointsNeeded = nextTier ? nextTier.pointsRequired - points : 0;
  const progress = nextTier ? Math.min((points / nextTier.pointsRequired) * 100, 100) : 100;


  return (
    <div className="container mx-auto p-4 md:p-6">
      <h1 className="mb-2 text-2xl font-bold md:text-3xl">🏡 Exclusive Society Facilities / Rewards</h1>
      <p className="mb-6 text-muted-foreground">Earn points by helping your neighbours to unlock these amazing perks!</p>
      
      {nextTier && (
        <Card className="mb-8 bg-primary/5">
          <CardHeader>
            <CardTitle>Your Progress to the Next Tier</CardTitle>
            <CardDescription>
              You're on your way to becoming a {nextTier.name}!
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-4 text-center">
              <p className="text-2xl font-bold text-primary">{pointsNeeded}</p>
              <p className="text-sm text-muted-foreground">more points to unlock {nextTier.name}</p>
            </div>
            <Progress value={progress} className="w-full" />
            <div className="mt-2 flex justify-between text-sm text-muted-foreground">
              <span>{points} Points</span>
              <span>{nextTier.pointsRequired} Points</span>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="space-y-6">
        {tiers.map((tier) => {
            const isUnlocked = points >= tier.pointsRequired;
            return (
              <Card key={tier.name} className={!isUnlocked ? 'bg-secondary/50 border-dashed' : 'border-primary border-2'}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        {tier.icon}
                        <CardTitle>{tier.name}</CardTitle>
                    </div>
                    <span className="text-sm font-medium text-muted-foreground">{tier.pointsRange}</span>
                  </div>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-3">
                        {tier.rewards.map(reward => (
                            <li key={reward} className="flex items-center gap-3">
                                {isUnlocked 
                                    ? <Check className="h-5 w-5 text-green-600 shrink-0"/> 
                                    : <Lock className="h-4 w-4 text-muted-foreground shrink-0"/>
                                }
                                <span className={!isUnlocked ? 'text-muted-foreground' : ''}>
                                    {reward}
                                </span>
                            </li>
                        ))}
                    </ul>
                </CardContent>
              </Card>
            )
        })}
      </div>
    </div>
  );
}
