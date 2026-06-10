import HomeRounded from '@mui/icons-material/HomeRounded';
import HomeOutlined from '@mui/icons-material/HomeOutlined';
import ExploreRounded from '@mui/icons-material/ExploreRounded';
import ExploreOutlined from '@mui/icons-material/ExploreOutlined';
import VisibilityRounded from '@mui/icons-material/VisibilityRounded';
import VisibilityOutlined from '@mui/icons-material/VisibilityOutlined';
import ShoppingBagRounded from '@mui/icons-material/ShoppingBagRounded';
import ShoppingBagOutlined from '@mui/icons-material/ShoppingBagOutlined';
import PersonRounded from '@mui/icons-material/PersonRounded';
import PersonOutlined from '@mui/icons-material/PersonOutlined';
import { useNavigate, useLocation } from 'react-router';
import { useCart } from '../context/CartContext';

const ACCENT = '#6c47ff';

type NavItem = {
  label: string;
  path: string;
  ActiveIcon: React.ElementType;
  InactiveIcon: React.ElementType;
};

const NAV_ITEMS: NavItem[] = [
  { ActiveIcon: HomeRounded, InactiveIcon: HomeOutlined, label: 'Home', path: '/home' },
  { ActiveIcon: ExploreRounded, InactiveIcon: ExploreOutlined, label: 'Explore', path: '/explore' },
  { ActiveIcon: VisibilityRounded, InactiveIcon: VisibilityOutlined, label: 'Try-On', path: '/try-on' },
  { ActiveIcon: ShoppingBagRounded, InactiveIcon: ShoppingBagOutlined, label: 'Cart', path: '/cart' },
  { ActiveIcon: PersonRounded, InactiveIcon: PersonOutlined, label: 'Profile', path: '/profile' },
];

export function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();
  const { totalItems } = useCart();

  return (
    <div
      className="fixed bottom-0 left-0 right-0 bg-white border-t border-border"
      style={{ zIndex: 40 }}
    >
      <div className="max-w-lg mx-auto flex items-center justify-around px-2 py-2">
        {NAV_ITEMS.map((item) => {
          const active = location.pathname === item.path ||
            (item.path === '/try-on' && location.pathname === '/visual-search');
          const isCart = item.label === 'Cart';
          const IconComponent = active ? item.ActiveIcon : item.InactiveIcon;
          return (
            <button
              key={item.label}
              onClick={() => navigate(item.path)}
              className="flex flex-col items-center gap-0.5 flex-1 py-1 relative"
            >
              <div className="relative">
                <IconComponent sx={{ fontSize: 22, color: active ? ACCENT : '#6B7280' }} />
                {isCart && totalItems > 0 && (
                  <span
                    className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full flex items-center justify-center text-white"
                    style={{ background: ACCENT, fontSize: '9px', fontWeight: 700 }}
                  >
                    {totalItems > 9 ? '9+' : totalItems}
                  </span>
                )}
              </div>
              <span
                className="text-xs"
                style={{
                  fontWeight: active ? 700 : 400,
                  color: active ? ACCENT : '#6B7280',
                  fontSize: '10px',
                }}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
