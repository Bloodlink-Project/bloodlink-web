import { getRequestConfig } from 'next-intl/server';
import { hasLocale } from 'next-intl';
import { routing } from './routing';
import merge from 'deepmerge';

export default getRequestConfig(async ({ requestLocale }) => {
    const requested = await requestLocale;
    const locale = hasLocale(routing.locales, requested)
        ? requested
        : routing.defaultLocale;

    if (locale === 'en') {
        return {
            locale,
            messages: (await import(`../../content/${locale}.json`)).default
        };
    }

    return {
        locale,
        messages: merge(
            (await import(`../../content/en.json`)).default,
            (await import(`../../content/${locale}.json`)).default,
            {
                arrayMerge: (_, sourceArray) => sourceArray,
            }
        )
    };
});