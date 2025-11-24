import * as Linking from 'expo-linking';
import { useEffect } from 'react';
import { router } from 'expo-router';

export function useDeepLinkHandler() {
  useEffect(() => {
    const getUrlAsync = async () => {
      // Handle initial launch URL
      const initialUrl = await Linking.getInitialURL();
      if (initialUrl) {
        handleDeepLink(initialUrl);
      }

      // Handle future URLs (app in background → foreground)
      const listener = Linking.addEventListener('url', ({ url }) => {
        handleDeepLink(url);
      });

      return () => listener.remove();
    };

    getUrlAsync();
  }, []);
}

function handleDeepLink(url: string) {
  try {
    const { hostname, pathname, searchParams } = new URL(url);

    // Match product links: https://yourstore.com/products/shoe-123
    if (hostname.includes('nextjs-expo-applinks.vercel.app') && pathname.startsWith('/products/')) {
      const slug = pathname.split('/products/')[1];
      if (slug) {
        // Navigate to product screen (Expo Router)
        router.push(`/products/${slug}`);
        return;
      }
    }

    // Fallback: open in webview or home
    router.push('/');
  } catch (e) {
    console.error('Deep link parse error', e);
    router.push('/');
  }
}