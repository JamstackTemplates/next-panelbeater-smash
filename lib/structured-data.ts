import { business, workshopPhone } from '../content/business.ts';
import { absoluteUrl } from './paths.ts';
import { site } from './site.ts';

export function businessStructuredData() {
  const url = absoluteUrl('/');
  const { address, geo, hours } = business;
  return {
    '@context': 'https://schema.org',
    '@type': 'AutoBodyShop',
    name: site.name,
    description: site.description || business.introduction,
    email: business.email,
    ...(workshopPhone ? { telephone: workshopPhone.slice(4) } : {}),
    ...(url ? { url } : {}),
    ...(address ? {
      address: {
        '@type': 'PostalAddress',
        streetAddress: address.street, addressLocality: address.suburb, addressCountry: address.country,
        ...(address.region ? { addressRegion: address.region } : {}),
        ...(address.postcode ? { postalCode: address.postcode } : {}),
      },
      ...(geo ? { geo: { '@type': 'GeoCoordinates', ...geo } } : {}),
    } : {}),
    ...(hours.length ? {
      openingHoursSpecification: hours.map(({ day, opens, closes }) => ({
        '@type': 'OpeningHoursSpecification', dayOfWeek: `https://schema.org/${day}`, opens, closes,
      })),
    } : {}),
  };
}

/** Prevent content containing a closing script tag from escaping JSON-LD. */
export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
