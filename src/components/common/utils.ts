export const cleanData = (data: any): any => {
    const cleaned = Object.fromEntries(
        Object.entries(data).filter(([, v]) => v !== '')
    ) as any;
    return cleaned;
}