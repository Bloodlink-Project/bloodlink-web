export function parseDate(date: Date | null) {
    const d = date ? new Date(date) : new Date();

    return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}


export function nextYear(date: Date | null) {
    const d = date ? new Date(date) : new Date()

    return new Date(d.setFullYear(d.getFullYear() + 1));
}

export function previousYear(date: Date | null) {
    const d = date ? new Date(date) : new Date()

    return new Date(d.setFullYear(d.getFullYear() - 1));
}

export function getFormattedDate(date?: Date | string | null) {
    if (!date) return '';

    return new Date(date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
    })
}

export function formatDate(date: Date | string): string {
    const dateObj = new Date(date);
    if (isNaN(dateObj.getTime())) {
        return 'Invalid Date';
    }

    const options: Intl.DateTimeFormatOptions = {
        weekday: 'short',
        month: 'short',
        day: 'numeric'
    };

    return dateObj.toLocaleDateString('en-US', options);
}

export function convertToAmPm(time24: string) {
    const [hourStr, minute] = time24.split(':');
    let hour = parseInt(hourStr, 10);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    hour = hour % 12 || 12;
    return `${hour}:${minute} ${ampm}`;
}

const ethiopianHolidays = [
    '01-01', // New Year's Day (International)
    '01-06', // Ethiopian Christmas Eve (optional)
    '01-07', // Genna - Ethiopian Christmas
    '01-19', // Timket - Epiphany
    '02-28',
    '03-02', // Victory of Adwa
    '03-20',
    '03-30',
    '04-18', // Good Friday (Siklet)
    '04-20', // Fasika (Easter Sunday)
    '05-01', // International Labor Day
    '05-05', // Patriots' Victory Day
    '05-11',
    '05-28', // Downfall of Derg
    '06-06',
    '06-15',
    '06-21',
    '06-26',
    '07-20', // Eid al-Adha
    '09-04',
    '09-10',
    '09-11', // Enkutatash - New Year
    '09-22',
    '09-27', // Meskel - Finding of the True Cross
    '12-21',
    '12-31'  // New Year’s Eve
];

export function isEthiopianHoliday(date: Date | string) {
    const monthDay = new Date(date).toISOString().slice(5, 10);
    return ethiopianHolidays.includes(monthDay);
}

export function getDayType(d: Date | string) {
    const date = new Date(d);

    const day = date.getDay(); // 0 (Sunday) to 6 (Saturday)
    return (day === 0 || day === 6) ? 'Weekend' : 'Weekday';
}

export function getDateStats(d: Date | string) {
    const date = new Date(d);
    const dayOfMonth = date.getDate();

    // Day of year calculation
    const startOfYear = new Date(date.getFullYear(), 0, 0);
    const diff = date.getTime() - startOfYear.getTime();
    const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24));

    // ISO Week of year calculation
    // Copy date so don't modify original
    const tempDate = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
    // Set to nearest Thursday: current date + 4 - current day number
    // Make Sunday's day number 7
    tempDate.setUTCDate(tempDate.getUTCDate() + 4 - (tempDate.getUTCDay() || 7));
    // Get first day of year
    const yearStart = new Date(Date.UTC(tempDate.getUTCFullYear(), 0, 1));
    // Calculate full weeks to nearest Thursday
    const weekOfYear = Math.ceil((((tempDate.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);

    return {
        dayOfMonth,
        dayOfYear,
        weekOfYear
    };
}


export function getDateRange(startDate: Date | string, endDate: Date | string): Date[] {
    const start = new Date(startDate);
    const end = new Date(endDate);

    if (isNaN(start.getTime()) || isNaN(end.getTime())) {
        throw new Error("Invalid date input");
    }

    if (start > end) {
        throw new Error("Start date must be before or equal to end date");
    }

    const dateList: Date[] = [];
    const currentDate = new Date(start);

    while (currentDate <= end) {
        dateList.push(new Date(currentDate));
        currentDate.setDate(currentDate.getDate() + 1); // Move to next day
    }

    return dateList;
}


export function timeAgo(date: string | Date): string {
    const now = new Date();
    const past = new Date(date);
    const diffMs = now.getTime() - past.getTime();
    const diffMins = Math.floor(diffMs / 60000);

    if (diffMins < 1) return 'just now';
    if (diffMins < 60) return `${diffMins}min ago`;

    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours}hr ago`;

    const diffDays = Math.floor(diffHours / 24);
    if (diffDays < 30) return `${diffDays}d ago`;

    const diffMonths = Math.floor(diffDays / 30);
    if (diffMonths < 12) return `${diffMonths}mo ago`;

    const diffYears = Math.floor(diffMonths / 12);
    return `${diffYears}y ago`;
}