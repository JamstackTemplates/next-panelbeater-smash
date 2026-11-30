import { parseOpeningHours, type OpeningHours } from '../lib/hours.ts';
import { site } from '../lib/site.ts';

interface WorkshopAddress {
  street: string;
  suburb: string;
  region: string;
  postcode: string;
  country: string;
}

interface Coordinates {
  latitude: number;
  longitude: number;
}

interface Business {
  name: string;
  headline: string;
  introduction: string;
  email: string;
  phone: string;
  address: WorkshopAddress | null;
  directions: string;
  geo: Coordinates | null;
  timeZone: string;
  hours: readonly OpeningHours[];
  enquiryDescription: string;
}

// Jamstacks setup rewrites these literals. The name, description and time zone come from site.config.json.
export const headline: string = "Had a prang? Take a breath.";
export const introduction = "Panel, paint and hail repairs in Woolloongabba. We’ll help with the insurance claim and lend you a courtesy car while yours is in the booth.";
export const publicEmail = "hello@secondwindsmash.example";
export const publicPhone: string = "+61 7 5550 2184";

// Keep one line per field so street addresses can contain commas and the region or postcode can be empty.
export const postalAddress = "Unit 3, 41 Logan Road\nWoolloongabba\nQLD\n4102\nAU";
export const directions: string = "Two blocks south of the Gabba stadium. Drive in off Logan Road, and the customer bay is the one painted with yellow hatching.";
export const openingSchedule = "Mo-Fr 07:30–17:00; Sa 08:00–12:00";
export const saturdayHoursNote: string = "quotes and assessments";
export const showStreetSketch: boolean = true;
export const workshopGeo: Coordinates | null = { latitude: -27.4899, longitude: 153.0403 };

const [street, suburb, region, postcode, country] = postalAddress.split('\n');
const localityLine = [suburb, region, postcode].filter(Boolean).join(' ');
const countryName = country ? new Intl.DisplayNames('en', { type: 'region' }).of(country) : '';
const address = street ? { street, suburb, region, postcode, country } : null;

export const business: Business = {
  name: site.name,
  headline,
  introduction,
  email: publicEmail,
  phone: publicPhone,
  address,
  directions,
  geo: workshopGeo,
  timeZone: site.timeZone,
  hours: parseOpeningHours(openingSchedule).map(entry =>
    entry.day === 'Saturday' && saturdayHoursNote ? { ...entry, note: saturdayHoursNote } : entry),
  enquiryDescription: 'Ask for a free assessment, insurance repair quote or courtesy car.',
};

export const workshopAddress = address ? [street, localityLine].filter(Boolean).join(', ') : '';
export const workshopMapAddress = address ? [workshopAddress, countryName].filter(Boolean).join(', ') : '';
export const workshopPhone = publicPhone ? `tel:${publicPhone.replace(/[^\d+]/g, '')}` : '';
export const workshopEmail = `mailto:${publicEmail}`;
