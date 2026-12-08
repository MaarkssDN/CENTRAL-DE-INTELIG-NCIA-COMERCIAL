import { TAB_META, type TabType } from '../components/layout/tabMeta';

type NavigatorFn = (tab: TabType) => void;

class NavigationBus {
  private navigator: NavigatorFn | null = null;

  registerNavigator(fn: NavigatorFn | null): void {
    this.navigator = fn;
  }

  requestNavigation(destination: string): boolean {
    if (!this.navigator) return false;
    if (!Object.prototype.hasOwnProperty.call(TAB_META, destination)) {
      return false;
    }
    this.navigator(destination as TabType);
    return true;
  }
}

export const navigationBus = new NavigationBus();
