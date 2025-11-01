import React, { useState, useEffect, useCallback, createContext, useContext, Component } from 'react';
        <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center text-center p-4">
          <div>
            <h2 className="text-2xl font-bold mb-4">Something went wrong.</h2>
            <p>Please reload the page or contact support.</p>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const AppWithErrorBoundary = () => (
  <AppErrorBoundary>
    <App />
  </AppErrorBoundary>
);

const App = () => {
  const [currentPage, setCurrentPage] = useState(PAGES.HOME);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case PAGES.HOME: return <Home setPage={setCurrentPage} />;
      case PAGES.MISSION_VALUE: return <MissionValue />;
      case PAGES.PUBLISHER: return <Publisher setPage={setCurrentPage} />;
      case PAGES.ADVERTISER: return <Advertiser setPage={setCurrentPage} />;
      case PAGES.SIGN_UP: return <SignUp setPage={setCurrentPage} />;
      default: return <Home setPage={setCurrentPage} />;
    }
  };

  return (
    <FirebaseProvider>
      <style jsx="true">{`
        @media (prefers-reduced-motion: reduce) {
          .content-fade-in,
          .animate-hero-fade,
          .animate-pulse-slow {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
        }
        @keyframes contentFadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        @keyframes heroFadeIn {
            from { opacity: 0; transform: translateY(15px); }
            to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulseSlow {
            0%, 100% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.03); opacity: 0.95; }
        }
        .content-fade-in {
            opacity: 0;
            animation: contentFadeIn 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
        }
        .animate-hero-fade {
            opacity: 0;
            animation: heroFadeIn 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
        }
        .animate-pulse-slow {
            animation: pulseSlow 3s infinite ease-in-out;
        }
      `}</style>
      <div id="app-container" className="min-h-screen bg-gray-50">
        <Header currentPage={currentPage} setPage={setCurrentPage} />
        <div className="flex-grow">{renderPage()}</div>
        <Footer />
      </div>
    </FirebaseProvider>
  );
};

export default AppWithErrorBoundary;
