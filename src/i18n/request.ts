import { getRequestConfig } from 'next-intl/server';
import { cookies } from 'next/headers';

export default getRequestConfig(async () => {
  const cookieStore = await cookies();
  const locale = cookieStore.get('NEXT_LOCALE')?.value || process.env.NEXT_PUBLIC_APP_LOCALE || 'pt-BR';

  let messages;
  try {
    messages = (await import(`../../messages/${locale}.json`)).default;
  } catch (error) {
    try {
      messages = (await import(`../../messages/pt-BR.json`)).default;
    } catch (_err) {
      messages = (await import(`../../messages/en.json`)).default;
    }
  }

  return {
    locale,
    messages,
  };
});
