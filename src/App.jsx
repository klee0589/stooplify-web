import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import NavigationTracker from '@/lib/NavigationTracker'
import { pagesConfig } from './pages.config'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import FindStoopSalesNearYou from './pages/find-stoop-sales-near-you';
import HowToPriceItemsStoopSale from './pages/how-to-price-items-stoop-sale';
import WhereToPostYardSaleOnline from './pages/where-to-post-yard-sale-online';
import SiteMap from './pages/SiteMap';
import FreeItems from './pages/FreeItems';
import FreeStuffCity from './pages/FreeStuffCity';
import GuidesPostFreeStuff from './pages/guides-post-free-stuff';
import GuidesSellingVsGiving from './pages/guides-selling-vs-giving';
import AdminAnalytics from './pages/AdminAnalytics';
import AdPerformance from './pages/AdPerformance';
import StoopSalesParkSlope from './pages/StoopSalesParkSlope';
import StoopSalesWilliamsburg from './pages/StoopSalesWilliamsburg';
import StoopSalesBushwick from './pages/stoop-sales-bushwick';
import StoopSalesBedStuy from './pages/stoop-sales-bed-stuy';
import StoopSalesCarrollGardens from './pages/stoop-sales-carroll-gardens';
import StoopSalesAstoria from './pages/stoop-sales-astoria';
import StoopSalesHarlem from './pages/stoop-sales-harlem';
import GarageSalesNYC from './pages/garage-sales-nyc';
import StoopSalesNYC from './pages/stoop-sales-nyc';
import GarageSalesBrooklyn from './pages/garage-sales-brooklyn';
import GarageSalesManhattan from './pages/garage-sales-manhattan';
import GarageSalesQueens from './pages/garage-sales-queens';
import GarageSalesBronx from './pages/garage-sales-bronx';
import StoopSalesBrooklyn from './pages/StoopSalesBrooklyn';
import StoopSalesQueens from './pages/StoopSalesQueens';
import StoopSalesManhattan from './pages/StoopSalesManhattan';
import StoopSalesBronx from './pages/StoopSalesBronx';
import StoopSalesJerseyCity from './pages/StoopSalesJerseyCity';
import YardSalesNearMeWeekend from './pages/YardSalesNearMeWeekend';
import StoopSalesNYCWeekend from './pages/StoopSalesNYCWeekend';
import BrooklynStoopSalesWeekend from './pages/BrooklynStoopSalesWeekend';
import About from './pages/About';
import Contact from './pages/Contact';
import { Navigate } from 'react-router-dom';
import Login from './pages/Login.jsx';

const { Pages, Layout, mainPage } = pagesConfig;
const mainPageKey = mainPage ?? Object.keys(Pages)[0];
const MainPage = mainPageKey ? Pages[mainPageKey] : <></>;

const LayoutWrapper = ({ children, currentPageName }) => Layout ?
  <Layout currentPageName={currentPageName}>{children}</Layout>
  : <>{children}</>;

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError, navigateToLogin } = useAuth();

  // Show loading spinner while checking app public settings or auth
  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin"></div>
      </div>
    );
  }

  // Handle authentication errors
  if (authError) {
    if (authError.type === 'user_not_registered') {
      return <UserNotRegisteredError />;
    }
    // For auth_required and other errors, just render the app — Layout handles per-page auth guards
  }

  // Render the main app
  return (
    <Routes>
      <Route path="/" element={
        <LayoutWrapper currentPageName={mainPageKey}>
          <MainPage />
        </LayoutWrapper>
      } />
      {Object.entries(Pages).map(([path, Page]) => (
        <Route
          key={path}
          path={`/${path}`}
          element={
            <LayoutWrapper currentPageName={path}>
              <Page />
            </LayoutWrapper>
          }
        />
      ))}
      <Route path="/blog/:slug" element={<LayoutWrapper currentPageName="Blog"><Pages.BlogSlug /></LayoutWrapper>} />
      <Route path="/sale/:slug" element={<LayoutWrapper currentPageName="SalePage"><Pages.SalePage /></LayoutWrapper>} />
      <Route path="/find-stoop-sales-near-you" element={<LayoutWrapper currentPageName="find-stoop-sales-near-you"><FindStoopSalesNearYou /></LayoutWrapper>} />
      <Route path="/how-to-price-items-stoop-sale" element={<LayoutWrapper currentPageName="how-to-price-items-stoop-sale"><HowToPriceItemsStoopSale /></LayoutWrapper>} />
      <Route path="/where-to-post-yard-sale-online" element={<LayoutWrapper currentPageName="where-to-post-yard-sale-online"><WhereToPostYardSaleOnline /></LayoutWrapper>} />
      <Route path="/site-map" element={<LayoutWrapper currentPageName="site-map"><SiteMap /></LayoutWrapper>} />
      <Route path="/free-items" element={<LayoutWrapper currentPageName="free-items"><FreeItems /></LayoutWrapper>} />
      <Route path="/free-stuff-nyc" element={<LayoutWrapper currentPageName="free-stuff-nyc"><FreeStuffCity /></LayoutWrapper>} />
      <Route path="/free-stuff-brooklyn" element={<LayoutWrapper currentPageName="free-stuff-brooklyn"><FreeStuffCity /></LayoutWrapper>} />
      <Route path="/free-stuff-queens" element={<LayoutWrapper currentPageName="free-stuff-queens"><FreeStuffCity /></LayoutWrapper>} />
      <Route path="/free-stuff-hoboken" element={<LayoutWrapper currentPageName="free-stuff-hoboken"><FreeStuffCity /></LayoutWrapper>} />
      <Route path="/guides-post-free-stuff" element={<LayoutWrapper currentPageName="guides-post-free-stuff"><GuidesPostFreeStuff /></LayoutWrapper>} />
      <Route path="/guides-selling-vs-giving" element={<LayoutWrapper currentPageName="guides-selling-vs-giving"><GuidesSellingVsGiving /></LayoutWrapper>} />
      <Route path="/admin-analytics" element={<LayoutWrapper currentPageName="admin-analytics"><AdminAnalytics /></LayoutWrapper>} />
      <Route path="/ad-performance" element={<LayoutWrapper currentPageName="ad-performance"><AdPerformance /></LayoutWrapper>} />
      <Route path="/stoop-sales-park-slope" element={<LayoutWrapper currentPageName="stoop-sales-park-slope"><StoopSalesParkSlope /></LayoutWrapper>} />
      <Route path="/stoop-sales-williamsburg" element={<LayoutWrapper currentPageName="stoop-sales-williamsburg"><StoopSalesWilliamsburg /></LayoutWrapper>} />
      <Route path="/stoop-sales-bushwick" element={<LayoutWrapper currentPageName="stoop-sales-bushwick"><StoopSalesBushwick /></LayoutWrapper>} />
      <Route path="/stoop-sales-bed-stuy" element={<LayoutWrapper currentPageName="stoop-sales-bed-stuy"><StoopSalesBedStuy /></LayoutWrapper>} />
      <Route path="/stoop-sales-carroll-gardens" element={<LayoutWrapper currentPageName="stoop-sales-carroll-gardens"><StoopSalesCarrollGardens /></LayoutWrapper>} />
      <Route path="/stoop-sales-astoria" element={<LayoutWrapper currentPageName="stoop-sales-astoria"><StoopSalesAstoria /></LayoutWrapper>} />
      <Route path="/stoop-sales-harlem" element={<LayoutWrapper currentPageName="stoop-sales-harlem"><StoopSalesHarlem /></LayoutWrapper>} />
      <Route path="/garage-sales-nyc" element={<LayoutWrapper currentPageName="garage-sales-nyc"><GarageSalesNYC /></LayoutWrapper>} />
      <Route path="/stoop-sales-nyc" element={<LayoutWrapper currentPageName="stoop-sales-nyc"><StoopSalesNYC /></LayoutWrapper>} />
      <Route path="/garage-sales-brooklyn" element={<LayoutWrapper currentPageName="garage-sales-brooklyn"><GarageSalesBrooklyn /></LayoutWrapper>} />
      <Route path="/garage-sales-manhattan" element={<LayoutWrapper currentPageName="garage-sales-manhattan"><GarageSalesManhattan /></LayoutWrapper>} />
      <Route path="/garage-sales-queens" element={<LayoutWrapper currentPageName="garage-sales-queens"><GarageSalesQueens /></LayoutWrapper>} />
      <Route path="/garage-sales-bronx" element={<LayoutWrapper currentPageName="garage-sales-bronx"><GarageSalesBronx /></LayoutWrapper>} />
      <Route path="/stoop-sales-brooklyn" element={<LayoutWrapper currentPageName="stoop-sales-brooklyn"><StoopSalesBrooklyn /></LayoutWrapper>} />
      <Route path="/stoop-sales-queens" element={<LayoutWrapper currentPageName="stoop-sales-queens"><StoopSalesQueens /></LayoutWrapper>} />
      <Route path="/stoop-sales-manhattan" element={<LayoutWrapper currentPageName="stoop-sales-manhattan"><StoopSalesManhattan /></LayoutWrapper>} />
      <Route path="/stoop-sales-bronx" element={<LayoutWrapper currentPageName="stoop-sales-bronx"><StoopSalesBronx /></LayoutWrapper>} />
      <Route path="/stoop-sales-jersey-city" element={<LayoutWrapper currentPageName="stoop-sales-jersey-city"><StoopSalesJerseyCity /></LayoutWrapper>} />
      <Route path="/yard-sales-near-me-this-weekend" element={<LayoutWrapper currentPageName="yard-sales-near-me-this-weekend"><YardSalesNearMeWeekend /></LayoutWrapper>} />
      <Route path="/stoop-sales-nyc-this-weekend" element={<LayoutWrapper currentPageName="stoop-sales-nyc-this-weekend"><StoopSalesNYCWeekend /></LayoutWrapper>} />
      <Route path="/brooklyn-stoop-sales-this-weekend" element={<LayoutWrapper currentPageName="brooklyn-stoop-sales-this-weekend"><BrooklynStoopSalesWeekend /></LayoutWrapper>} />
      <Route path="/about" element={<LayoutWrapper currentPageName="about"><About /></LayoutWrapper>} />
      <Route path="/contact" element={<LayoutWrapper currentPageName="contact"><Contact /></LayoutWrapper>} />

      {/* 301 redirects: old PascalCase guide URLs → SEO-friendly slugs */}
      <Route path="/GuidesFindSales" element={<Navigate to="/guides-find-yard-sales" replace />} />
      <Route path="/GuidesPricing" element={<Navigate to="/guides-pricing-yard-sale-items" replace />} />
      <Route path="/GuidesTimings" element={<Navigate to="/guides-best-time-yard-sale" replace />} />
      <Route path="/GuidesPermit" element={<Navigate to="/guides-permit-requirements-nyc" replace />} />
      <Route path="/GuidesAdvertise" element={<Navigate to="/guides-advertise-yard-sale" replace />} />
      <Route path="/GuidesSeniors" element={<Navigate to="/guides-seniors-yard-sales" replace />} />
      {/* Old city page redirects */}
      <Route path="/StoopSalesBrooklyn" element={<Navigate to="/stoop-sales-brooklyn" replace />} />
      <Route path="/StoopSalesQueens" element={<Navigate to="/stoop-sales-queens" replace />} />
      <Route path="/StoopSalesManhattan" element={<Navigate to="/stoop-sales-manhattan" replace />} />
      <Route path="/StoopSalesBronx" element={<Navigate to="/stoop-sales-bronx" replace />} />
      <Route path="/StoopSalesJerseyCity" element={<Navigate to="/stoop-sales-jersey-city" replace />} />
      {/* Canonical PascalCase core page redirects */}
      <Route path="/Home" element={<Navigate to="/" replace />} />
      <Route path="/YardSales" element={<Navigate to="/yard-sales" replace />} />
      <Route path="/Guides" element={<Navigate to="/guides" replace />} />
      <Route path="/Blog" element={<Navigate to="/blog" replace />} />
      <Route path="/Calendar" element={<Navigate to="/calendar" replace />} />
      <Route path="/Pricing" element={<Navigate to="/pricing" replace />} />
      <Route path="/Favorites" element={<Navigate to="/favorites" replace />} />
      <Route path="/Profile" element={<Navigate to="/profile" replace />} />
      <Route path="/Messages" element={<Navigate to="/messages" replace />} />
      <Route path="/FreeItems" element={<Navigate to="/free-items" replace />} />

      {/* Consolidated duplicate landing pages → one canonical URL each */}
      <Route path="/stoop-sales-williamsburg-brooklyn" element={<Navigate to="/stoop-sales-williamsburg" replace />} />
      <Route path="/stoop-sales-park-slope-brooklyn" element={<Navigate to="/stoop-sales-park-slope" replace />} />
      <Route path="/stoop-sales-bushwick-brooklyn" element={<Navigate to="/stoop-sales-bushwick" replace />} />
      <Route path="/stoop-sales-bed-stuy-brooklyn" element={<Navigate to="/stoop-sales-bed-stuy" replace />} />
      <Route path="/stoop-sales-astoria-queens" element={<Navigate to="/stoop-sales-astoria" replace />} />
      <Route path="/stoop-sales-harlem-manhattan" element={<Navigate to="/stoop-sales-harlem" replace />} />
      <Route path="/stoop-sales-crown-heights-brooklyn" element={<Navigate to="/stoop-sales-brooklyn" replace />} />
      <Route path="/stoop-sales-greenpoint-brooklyn" element={<Navigate to="/stoop-sales-brooklyn" replace />} />
      <Route path="/stoop-sales-upper-west-side-manhattan" element={<Navigate to="/stoop-sales-manhattan" replace />} />
      <Route path="/yard-sales-near-me-saturday" element={<Navigate to="/yard-sales-near-me-this-weekend" replace />} />
      <Route path="/yard-sales-near-me-sunday" element={<Navigate to="/yard-sales-near-me-this-weekend" replace />} />
      <Route path="/stoop-sales-nyc-today" element={<Navigate to="/yard-sales-near-me-today" replace />} />
      <Route path="/stoop-sales-nyc-tomorrow" element={<Navigate to="/yard-sales-near-me-this-weekend" replace />} />
      <Route path="/stoop-sales-nyc-saturday" element={<Navigate to="/yard-sales-near-me-this-weekend" replace />} />
      <Route path="/stoop-sales-nyc-sunday" element={<Navigate to="/yard-sales-near-me-this-weekend" replace />} />
      <Route path="/garage-sales-los-angeles" element={<Navigate to="/yard-sales" replace />} />
      <Route path="/garage-sales-san-francisco" element={<Navigate to="/yard-sales" replace />} />

      {/* Auth pages — no Layout wrapper */}
      <Route path="/login" element={<Login />} />

      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};


function App() {

  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <NavigationTracker />
          <AuthenticatedApp />
        </Router>
        <Toaster />
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App