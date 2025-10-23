
'use client';

import { useAuth } from '@/hooks/use-auth';
import { useTranslation } from '@/hooks/use-translation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Lock, Check, Medal, Star, Crown, Loader2, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

const tiers = [
  {
    name: 'Tier 1 – “Helping Hero”',
    pointsRange: '500–1500 points',
    pointsRequired: 500,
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
    pointsRange: '1500–2500 points',
    pointsRequired: 1500,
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
    pointsRange: '2500-5000 points',
    pointsRequired: 2500,
    icon: <Crown className="h-6 w-6 text-purple-500" />,
    rewards: [
      'Free maintenance fee for one month',
      'Recognition certificate / medal',
      'Special “Thank You” gift box',
      'Lifetime premium badge in the app',
      'Become a “Neighbourhood Ambassador”',
    ],
  },
    {
    name: 'Tier 4 – “Community Philanthropist”',
    pointsRange: '5000+ points',
    pointsRequired: 5000,
    icon: <Award className="h-6 w-6 text-green-500" />,
    rewards: [
        'Convert 10,000 points into a ₹2000 cash reward',
        'Your name permanently featured in the app’s Hall of Legends',
        'A special dinner hosted by the society committee',
    ]
  }
];

export default function FacilitiesPage() {
  const { user, loading, updateUserProfile } = useAuth();
  const { t } = useTranslation();
  const { toast } = useToast();

  if (loading || !user) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const points = user.points;
  
  const unlockedTiers = tiers.filter(tier => user.unlockedTiers?.includes(tier.name));
  const nextTier = tiers.find(tier => points < tier.pointsRequired && !user.unlockedTiers?.includes(tier.name));
  
  const pointsForNextTier = nextTier ? nextTier.pointsRequired : tiers[tiers.length-1].pointsRequired;
  // This finds the starting point for the current user's progress bar.
  // It's the point requirement of the highest tier they've already unlocked.
  const progressStartPoints = unlockedTiers.length > 0
    ? tiers.find(t => t.name === unlockedTiers[unlockedTiers.length - 1])?.pointsRequired ?? 0
    : 0;

  const pointsNeeded = nextTier ? pointsForNextTier - points : 0;
  
  // Calculate progress relative to the current tier segment
  const totalPointsForSegment = pointsForNextTier - progressStartPoints;
  const pointsEarnedInSegment = points - progressStartPoints;
  const progress = totalPointsForSegment > 0 ? Math.min((pointsEarnedInSegment / totalPointsForSegment) * 100, 100) : 100;
  
  const handleUnlockTier = (tierName: string, requiredPoints: number) => {
    if (!user) return;
    
    const newUnlockedTiers = [...(user.unlockedTiers || []), tierName];
    
    // For the mock, we'll reset points to 0. In a real app, you might just deduct.
    updateUserProfile(user.id, { points: 0, unlockedTiers: newUnlockedTiers });
    
    toast({
      title: 'Tier Unlocked!',
      description: `You've unlocked ${tierName}! Your points have been used.`,
    });
  };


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
              <span>{pointsForNextTier} Points</span>
            </div>
          </CardContent>
        </Card>
      )}

      {!nextTier && points >= tiers[tiers.length - 1].pointsRequired && (
        <Card className="mb-8 border-2 border-green-500 bg-green-500/10">
          <CardHeader>
            <CardTitle className="text-green-600">Congratulations!</CardTitle>
            <CardDescription>
              You have unlocked all available reward tiers. Thank you for being a legend in our community!
            </CardDescription>
          </CardHeader>
        </Card>
      )}

      <div className="space-y-6">
        {tiers.map((tier) => {
            const hasEnoughPoints = points >= tier.pointsRequired;
            const isUnlocked = user.unlockedTiers?.includes(tier.name);
            const canUnlock = hasEnoughPoints && !isUnlocked;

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
                    {canUnlock && (
                        <Button 
                            className="mt-6 w-full md:w-auto" 
                            onClick={() => handleUnlockTier(tier.name, tier.pointsRequired)}
                        >
                            Unlock {tier.name} for {tier.pointsRequired} Points
                        </Button>
                    )}
                </CardContent>
              </Card>
            )
        })}
      </div>
    </div>
  );
}

    