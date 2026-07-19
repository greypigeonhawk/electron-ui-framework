import messages from "./messages";
import { useLocaleStore } from "./useLocaleStore";

export function useTranslation(): (key: string) => string {
  const locale = useLocaleStore((state) => state.locale);
  return (key: string): string => messages[locale][key] ?? key;
}
