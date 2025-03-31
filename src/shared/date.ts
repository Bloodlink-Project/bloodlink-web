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

export function getFormattedDate(date: Date | string | null) {
    if (!date) return '';

    return new Date(date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
    })
}