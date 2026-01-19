/**
 * Environment configuration type declarations
 * Provides TypeScript support for react-native-config
 */

declare module 'react-native-config' {
  export interface NativeConfig {
    /**
     * Backend API base URL
     * @example "https://api.example.com"
     */
    API_BASE_URL: string;

    /**
     * Current environment
     */
    APP_ENV: 'development' | 'staging' | 'production';
  }

  export const Config: NativeConfig;
  export default Config;
}
