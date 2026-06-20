import { useEffect } from 'react';
import { PageName } from '../types';

interface SEOContentProps {
  page: PageName;
  searchTerm?: string;
  categoryFilter?: string;
}

export default function SEOContent({ page, searchTerm, categoryFilter }: SEOContentProps) {
  useEffect(() => {
    // Generate page-specific meta details
    let title = 'PC Keyboard Shortcuts & GTA Cheat Codes Hub';
    let description = 'The ultimate comprehensive directory of PC shortcuts & GTA cheat codes. Quick copy, share, and favorite Windows, Chrome, GTA 5, Vice City, and GTA 4 codes.';
    let path = '';

    switch (page) {
      case 'home':
        title = 'PC Keyboard Shortcuts & GTA Cheat Codes Directory | Full Hub';
        description = 'Discover fully sorted lists of Windows shortcuts, browser keys, GTA 5 PC/PS5/Xbox cheats, Vice city classics, and GTA 4 phone dial numbers. Free, responsive, & SEO ready.';
        path = '/';
        break;
      case 'pc-shortcuts':
        title = categoryFilter
          ? `${categoryFilter} Keyboard Shortcuts Guide | PC Hub`
          : 'All Essential PC & Windows Keyboard Shortcuts | PC Hub';
        description = `Master your workflow with our searchable list of ${categoryFilter || 'Windows, File Explorer, Browser, and Word'} hotkeys. Instantly copy shortcuts to save hours.`;
        path = '/pc-shortcuts';
        break;
      case 'gta-5-cheats':
        title = categoryFilter
          ? `GTA V Cheats for ${categoryFilter} (PC, PS5, Xbox) | Hub`
          : 'GTA 5 Cheat Codes List [PC, PS4, PS5, Xbox, Phone] | Hub';
        description = 'Full verified list of GTA V cheat codes. Spawn helicopters, toggle invincibility, change weather, get weapons instantly. Tested PC console inputs & controller strings.';
        path = '/gta-5-cheats';
        break;
      case 'gta-vice-city-cheats':
        title = 'GTA Vice City Cheat Codes - Complete PC & Playstation List';
        description = 'Tear up Starfish Island with classic GTA Vice City cheats. ASPIRINE, PANZER, NUTTERTOOLS, and more. Copy, favorite, and trigger instantly with controller combo grids.';
        path = '/gta-vice-city-cheats';
        break;
      case 'gta-4-cheats':
        title = 'GTA 4 Phone Cheat Codes List - Niko Bellic Dial Numbers';
        description = 'Dial verified numbers inside Liberty City with complete GTA 4 cheats. Spawn the Turismo, invoke God-mode, or drop wanted stars instantly via phone keypad entries.';
        path = '/gta-4-cheats';
        break;
      case 'favorites':
        title = 'My Saved Shortcuts & Cheats Vault | Hub';
        description = 'Your personalized vault of saved PC hotkeys and GTA cheats. Saved locally on your device for fast offline gameplay access.';
        path = '/favorites';
        break;
      case 'about':
        title = 'About Us | PC Shortcuts & GTA Cheats Hub';
        description = 'Learn more about our mission to provide the fastest-loading, cleanest, and most accessible directory of productivity and gaming shortcuts on the web.';
        path = '/about';
        break;
      case 'contact':
        title = 'Contact Support & Feedback | Hub';
        description = 'Get in touch with the creator of PC Shortcuts & GTA Cheat Codes Hub. Report mistakes, request cheat inputs, or share feedback.';
        path = '/contact';
        break;
      case 'privacy':
        title = 'Privacy Policy | AdSense & GDPR Compliant';
        description = 'Our privacy policy explains details regarding cookie handling, Google AdSense ads, and telemetry metrics to secure user safety.';
        path = '/privacy';
        break;
      case 'disclaimer':
        title = 'Disclaimer | Fan-made Resource Policy';
        description = 'Important legal disclaimer statement noting PC Shortcuts & GTA Cheats Hub is an unofficial, fan-made resource unaffiliated with Rockstar Games or Microsoft.';
        path = '/disclaimer';
        break;
      case 'terms':
        title = 'Terms & Conditions of Service';
        description = 'Read the legal rules of engagement and service guidelines for visiting and sharing material on our shortcut website.';
        path = '/terms';
        break;
    }

    if (searchTerm) {
      title = `Search Results for "${searchTerm}" | Shortcuts & Cheats Hub`;
    }

    // Update document title
    document.title = title;

    // Update Meta Description
    let metaDescriptionEl = document.querySelector('meta[name="description"]');
    if (!metaDescriptionEl) {
      metaDescriptionEl = document.createElement('meta');
      metaDescriptionEl.setAttribute('name', 'description');
      document.head.appendChild(metaDescriptionEl);
    }
    metaDescriptionEl.setAttribute('content', description);

    // Dynamic JSON-LD schema injection for AdSense SEO compliance
    let schemaScript = document.getElementById('jsonld-schema-markup') as HTMLScriptElement;
    if (!schemaScript) {
      schemaScript = document.createElement('script');
      schemaScript.id = 'jsonld-schema-markup';
      schemaScript.type = 'application/ld+json';
      document.head.appendChild(schemaScript);
    }

    const schemaData = {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      'name': title,
      'description': description,
      'url': `${window.location.origin}${path}`,
      'isPartOf': {
        '@type': 'WebSite',
        'name': 'PC Shortcuts & GTA Cheat Codes Hub',
        'url': window.location.origin,
      },
      'about': [
        {
          '@type': 'Thing',
          'name': 'Grand Theft Auto Series',
          'description': 'Famous open world action-adventure gaming franchise developed by Rockstar Games.',
        },
        {
          '@type': 'Thing',
          'name': 'Keyboard Shortcuts',
          'description': 'Commands executed using manual peripheral buttons to speed up operation execution.',
        },
      ],
      'publisher': {
        '@type': 'Organization',
        'name': 'Gaming Shortcuts Hub Ltd',
        'logo': {
          '@type': 'ImageObject',
          'url': `${window.location.origin}/logo.png`,
        },
      },
    };

    schemaScript.textContent = JSON.stringify(schemaData);

  }, [page, searchTerm, categoryFilter]);

  return null; // Side effect placement
}
