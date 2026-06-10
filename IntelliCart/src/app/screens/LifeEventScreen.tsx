import { Card, AICard } from '../components/Card';
import { Button } from '../components/Button';
import { BottomNav } from '../components/BottomNav';
import ArrowBackIosNewRounded from '@mui/icons-material/ArrowBackIosNewRounded';
import FavoriteRounded from '@mui/icons-material/FavoriteRounded';
import CheckCircleRounded from '@mui/icons-material/CheckCircleRounded';
import { useNavigate } from 'react-router';

export function LifeEventScreen() {
  const navigate = useNavigate();

  const checklist = [
    { item: 'Wedding Rings', done: false, budget: '₹80,000' },
    { item: 'Photography', done: false, budget: '₹50,000' },
    { item: 'Decorations', done: false, budget: '₹40,000' },
    { item: 'Catering', done: true, budget: '₹1,50,000' },
    { item: 'Venue', done: true, budget: '₹2,00,000' }
  ];

  const timeline = [
    { date: 'Week 1-2', task: 'Book venue and caterer', status: 'completed' },
    { date: 'Week 3-4', task: 'Order wedding rings', status: 'in-progress' },
    { date: 'Week 5-6', task: 'Purchase decorations', status: 'pending' },
    { date: 'Week 7-8', task: 'Finalize photography', status: 'pending' }
  ];

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="bg-card border-b border-border px-6 py-4 flex items-center gap-3">
        <button onClick={() => navigate('/home')} className="text-text-secondary hover:text-foreground">
          <ArrowBackIosNewRounded sx={{ fontSize: 20 }} />
        </button>
        <div>
          <h3 className="text-lg">Wedding Shopping</h3>
          <p className="text-xs text-text-secondary">Your complete wedding guide</p>
        </div>
      </div>

      <div className="px-6 py-6 space-y-6">
        <Card className="bg-gradient-to-br from-pink-500/10 to-transparent border-2 border-pink-500/20">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-pink-500/20 rounded-full flex items-center justify-center">
              <FavoriteRounded sx={{ fontSize: 24, color: '#ec4899' }} />
            </div>
            <div>
              <h3 className="text-lg">Wedding Planning</h3>
              <p className="text-sm text-text-secondary">Total Budget: ₹5,20,000</p>
            </div>
          </div>
          <div className="h-3 bg-muted rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-pink-500 to-pink-400 rounded-full" style={{ width: '60%' }} />
          </div>
          <p className="text-xs text-text-secondary mt-2">60% budget allocated</p>
        </Card>

        <div>
          <h3 className="mb-4">Shopping Checklist</h3>
          <Card>
            <div className="space-y-3">
              {checklist.map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                    item.done ? 'bg-success border-success' : 'border-border'
                  }`}>
                    {item.done && <CheckCircleRounded sx={{ fontSize: 16, color: '#fff' }} />}
                  </div>
                  <div className="flex-1">
                    <p className={`font-medium ${item.done ? 'line-through text-text-secondary' : ''}`}>
                      {item.item}
                    </p>
                  </div>
                  <p className="text-sm font-semibold text-primary">{item.budget}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div>
          <h3 className="mb-4">Timeline</h3>
          <Card>
            <div className="space-y-4">
              {timeline.map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className={`w-3 h-3 rounded-full ${
                      item.status === 'completed' ? 'bg-success' :
                      item.status === 'in-progress' ? 'bg-warning' : 'bg-muted'
                    }`} />
                    {i < timeline.length - 1 && (
                      <div className="w-0.5 flex-1 bg-muted my-1" style={{ minHeight: '20px' }} />
                    )}
                  </div>
                  <div className="flex-1 pb-4">
                    <p className="text-xs text-text-secondary mb-1">{item.date}</p>
                    <p className="font-medium">{item.task}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <AICard confidence={88}>
          <h3 className="text-lg mb-2">AI Recommendations</h3>
          <p className="text-sm text-text-secondary mb-4">
            Based on your budget and timeline, here are our top recommendations:
          </p>
          <div className="space-y-2">
            <div className="flex gap-3 p-3 bg-white/70 rounded-xl">
              <div className="w-16 h-16 bg-muted rounded-lg flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm mb-1">Premium Wedding Rings Set</p>
                <p className="text-xs text-text-secondary mb-1">Perfect match for your style</p>
                <p className="text-sm font-bold text-primary">₹75,000</p>
              </div>
              <button className="text-primary text-xs font-semibold">View</button>
            </div>
          </div>
        </AICard>

        <Button onClick={() => navigate('/search')} size="lg" className="w-full">
          Continue Shopping
        </Button>
      </div>

      <BottomNav />
    </div>
  );
}
