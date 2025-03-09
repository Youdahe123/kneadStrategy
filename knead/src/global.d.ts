import 'styled-components';
import { ThemeType } from './theme';

// Augment the DefaultTheme type from styled-components
declare module 'styled-components' {
  export interface DefaultTheme extends ThemeType {}
}