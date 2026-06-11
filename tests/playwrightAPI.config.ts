import { defineConfig } from '@playwright/test';

export default defineConfig({
  use: {
    ignoreHTTPSErrors: true,   // ✅ Fix for "unable to get local issuer certificate"
  },
});
use: {
  baseURL: 'https://restful-booker.herokuapp.com',
}