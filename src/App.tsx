import { LanguageProvider } from './i18n';
import { Shell } from './components/hearthOS/Shell';

export default function App() {
  return (
    <LanguageProvider>
      <Shell />
    </LanguageProvider>
  );
}
