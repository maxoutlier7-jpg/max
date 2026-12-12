import {useEffect, useState} from 'react';
import {BarbersSection} from './components/BarbersSection';
import {
  BusinessCustomizerDrawer,
  CustomizerTab,
} from './components/BusinessCustomizerDrawer';
import {Footer} from './components/Footer';
import {GallerySection} from './components/GallerySection';
import {HeroSection} from './components/HeroSection';
import {HoursLocationSection} from './components/HoursLocationSection';
import {Navbar} from './components/Navbar';
import {ReviewsSection} from './components/ReviewsSection';
import {ServicesSection} from './components/ServicesSection';
import {
  BarbershopConfig,
  DEFAULT_BARBERSHOP_CONFIG,
} from './config/barbershopConfig';

const STORAGE_KEY = 'vertice_barbearia_config_v1';

export default function App() {
  const [config, setConfig] = useState<BarbershopConfig>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return {...DEFAULT_BARBERSHOP_CONFIG, ...JSON.parse(saved)};
      }
    } catch {
      // Ignora erro de localStorage indisponível
    }
    return DEFAULT_BARBERSHOP_CONFIG;
  });

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState<CustomizerTab>('brand');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Ignora falha ao gravar cache local
    }

    // Atualiza título e Schema.org LocalBusiness dinamicamente
    document.title = `${config.brandName} — Cortes de Precisão e Agendamento WhatsApp`;

    const jsonLdEl = document.getElementById('barbershop-jsonld');
    if (jsonLdEl) {
      const schema = {
        '@context': 'https://schema.org',
        '@type': 'HairSalon',
        name: config.isDemoMode
          ? `${config.brandName} (Modelo Demonstrativo)`
          : config.brandName,
        description: config.heroSubtitle,
        telephone: config.whatsappDisplay,
        address: {
          '@type': 'PostalAddress',
          streetAddress: config.addressStreet,
          addressLocality: config.addressCityState,
          postalCode: config.addressCep,
          addressCountry: 'BR',
        },
      };
      jsonLdEl.textContent = JSON.stringify(schema);
    }
  }, [config]);

  const openCustomizerAt = (tab: CustomizerTab) => {
    setDrawerTab(tab);
    setDrawerOpen(true);
  };

  const handleResetConfig = () => {
    setConfig(DEFAULT_BARBERSHOP_CONFIG);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignora
    }
  };

  return (
    <div className="min-h-screen bg-[#050507] text-[#F4F4F6]">
      <Navbar
        brandName={config.brandName}
        whatsappNumber={config.whatsappNumber}
      />

      <main>
        <HeroSection
          config={config}
          onOpenCustomizer={() => openCustomizerAt('brand')}
        />
        <ServicesSection config={config} />
        <GallerySection config={config} />
        <BarbersSection
          config={config}
          onOpenCustomizer={() => openCustomizerAt('brand')}
        />
        <HoursLocationSection config={config} />
        <ReviewsSection
          config={config}
          onOpenReviewsEditor={() => openCustomizerAt('reviews')}
        />
      </main>

      <Footer
        config={config}
        onOpenCustomizer={() => openCustomizerAt('brand')}
      />

      <BusinessCustomizerDrawer
        key={`${drawerOpen}-${drawerTab}`}
        isOpen={drawerOpen}
        initialTab={drawerTab}
        config={config}
        onChange={setConfig}
        onReset={handleResetConfig}
        onClose={() => setDrawerOpen(false)}
      />
    </div>
  );
}
