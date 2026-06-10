import { Card } from '../components/Card';
import { BottomNav } from '../components/BottomNav';
import ArrowBackIosNewRounded from '@mui/icons-material/ArrowBackIosNewRounded';
import AutoAwesomeRounded from '@mui/icons-material/AutoAwesomeRounded';
import TrendingUpRounded from '@mui/icons-material/TrendingUpRounded';
import TrackChangesRounded from '@mui/icons-material/TrackChangesRounded';
import AttachMoneyRounded from '@mui/icons-material/AttachMoneyRounded';
import BoltRounded from '@mui/icons-material/BoltRounded';
import FavoriteRounded from '@mui/icons-material/FavoriteRounded';
import { useNavigate } from 'react-router';

export function ShoppingGenomeScreen() {
  const navigate = useNavigate();

  const brandAffinity = [
    { name: 'Apple', score: 95, color: 'bg-primary' },
    { name: 'Sony', score: 82, color: 'bg-success' },
    { name: 'Samsung', score: 76, color: 'bg-warning' },
    { name: 'Nike', score: 68, color: 'bg-blue-500' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-background to-background pb-24">
      <div className="bg-card/80 backdrop-blur-sm border-b border-border px-6 py-4 flex items-center gap-3 sticky top-0 z-10">
        <button onClick={() => navigate('/profile')} className="text-text-secondary hover:text-foreground">
          <ArrowBackIosNewRounded sx={{ fontSize: 20 }} />
        </button>
        <h3 className="text-lg">IntelliSense</h3>
      </div>

      <div className="px-6 py-8 space-y-8">
        <div className="text-center">
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center">
            <AutoAwesomeRounded sx={{ fontSize: 48, color: '#fff' }} />
          </div>
          <h2 className="mb-2">Strategic Tech Shopper</h2>
          <p className="text-text-secondary">Your unique IntelliSense</p>
        </div>

        <Card className="bg-gradient-to-br from-primary/5 to-transparent border-2 border-primary/20">
          <div className="text-center py-4">
            <div className="text-7xl mb-2" style={{ fontWeight: 'var(--font-weight-bold)', color: 'var(--primary)' }}>92</div>
            <p className="text-text-secondary text-lg">Shopping IQ Score</p>
            <p className="text-sm text-text-secondary mt-2">Top 8% of all shoppers</p>
          </div>
        </Card>

        <div>
          <h3 className="mb-4">Your Shopping Style</h3>
          <Card>
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <TrackChangesRounded sx={{ fontSize: 24, color: '#6c47ff' }} />
              </div>
              <div>
                <h3 className="text-base mb-2">Research-Driven Buyer</h3>
                <p className="text-sm text-text-secondary">
                  You thoroughly research before purchasing, comparing multiple options and reading reviews extensively.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
              <div>
                <p className="text-xs text-text-secondary mb-1">Decision Time</p>
                <p className="text-lg font-bold">5.2 days</p>
              </div>
              <div>
                <p className="text-xs text-text-secondary mb-1">Products Compared</p>
                <p className="text-lg font-bold">8-12</p>
              </div>
            </div>
          </Card>
        </div>

        <div>
          <h3 className="mb-4">Brand Affinity</h3>
          <Card>
            <div className="space-y-4">
              {brandAffinity.map((brand, i) => (
                <div key={i}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">{brand.name}</span>
                    <span className="text-sm font-semibold text-primary">{brand.score}%</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className={`h-full ${brand.color} rounded-full`} style={{ width: `${brand.score}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div>
          <h3 className="mb-4">Shopping Habits</h3>
          <div className="grid grid-cols-2 gap-4">
            <Card className="text-center">
              <TrendingUpRounded sx={{ fontSize: 32, color: '#22C55E', display: 'block', margin: '0 auto 8px' }} />
              <p className="text-2xl font-bold mb-1">Premium</p>
              <p className="text-xs text-text-secondary">Budget Preference</p>
            </Card>
            <Card className="text-center">
              <AttachMoneyRounded sx={{ fontSize: 32, color: '#6c47ff', display: 'block', margin: '0 auto 8px' }} />
              <p className="text-2xl font-bold mb-1">High</p>
              <p className="text-xs text-text-secondary">Value Priority</p>
            </Card>
          </div>
        </div>

        <div>
          <h3 className="mb-4">Spending Behavior</h3>
          <Card>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-text-secondary">Average Order Value</span>
                  <span className="font-semibold">₹45,780</span>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-text-secondary">Monthly Spending</span>
                  <span className="font-semibold">₹28,450</span>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-text-secondary">Top Category</span>
                  <span className="font-semibold">Electronics</span>
                </div>
              </div>
            </div>
          </Card>
        </div>

        <Card className="bg-gradient-to-br from-warning/10 to-transparent border-2 border-warning/20">
          <div className="flex items-start gap-3">
            <BoltRounded sx={{ fontSize: 24, color: '#F59E0B', flexShrink: 0, marginTop: '4px' }} />
            <div>
              <h3 className="text-base mb-2">AI Predictions</h3>
              <p className="text-sm text-text-secondary mb-3">
                Based on your IntelliSense, here's what we predict:
              </p>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-2 h-2 rounded-full bg-warning" />
                  <span>Next purchase: Premium headphones (82% confidence)</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-2 h-2 rounded-full bg-warning" />
                  <span>Best time to buy: Next 2 weeks (price drop expected)</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-2 h-2 rounded-full bg-warning" />
                  <span>Budget sweet spot: ₹20,000 - ₹35,000</span>
                </div>
              </div>
            </div>
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-success/10 to-transparent border-2 border-success/20">
          <h3 className="text-lg mb-3">Shopping IQ Breakdown</h3>
          <div className="space-y-3">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm">Research Quality</span>
                <span className="text-sm font-semibold">96/100</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-success rounded-full" style={{ width: '96%' }} />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm">Value Optimization</span>
                <span className="text-sm font-semibold">88/100</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-success rounded-full" style={{ width: '88%' }} />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm">Return Avoidance</span>
                <span className="text-sm font-semibold">94/100</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-success rounded-full" style={{ width: '94%' }} />
              </div>
            </div>
          </div>
        </Card>
      </div>

      <BottomNav />
    </div>
  );
}
