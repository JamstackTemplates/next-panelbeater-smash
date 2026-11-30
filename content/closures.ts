// Full-day Queensland public holidays, including the Brisbane show holiday.
// https://www.qld.gov.au/recreation/travel/holidays/public
// Christmas Eve's 6 pm holiday starts after the workshop has closed.
// Enable after confirming the dates and closing notice for the workshop’s location.
export const useWorkshopClosures: boolean = true;
export const workshopClosureNotice = 'Closed on Queensland public holidays.';

export const workshopClosures = {
  from: '2026-01-01',
  through: '2029-12-31',
  dates: [
    '2026-01-01', '2026-01-26', '2026-04-03', '2026-04-04', '2026-04-05', '2026-04-06', '2026-04-25', '2026-05-04',
    '2026-08-12', '2026-10-05', '2026-12-25', '2026-12-26', '2026-12-28',
    '2027-01-01', '2027-01-26', '2027-03-26', '2027-03-27', '2027-03-28', '2027-03-29', '2027-04-26', '2027-05-03',
    '2027-08-11', '2027-10-04', '2027-12-25', '2027-12-26', '2027-12-27', '2027-12-28',
    '2028-01-01', '2028-01-03', '2028-01-26', '2028-04-14', '2028-04-15', '2028-04-16', '2028-04-17', '2028-04-25',
    '2028-05-01', '2028-08-16', '2028-10-02', '2028-12-25', '2028-12-26',
    '2029-01-01', '2029-01-26', '2029-03-30', '2029-03-31', '2029-04-01', '2029-04-02', '2029-04-25', '2029-05-07',
    '2029-08-15', '2029-10-01', '2029-12-25', '2029-12-26',
  ],
};
