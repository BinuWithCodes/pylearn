import type { BilingualString } from '../../i18n/types';

export type AppId =
  | 'dashboard'
  | 'inbox'
  | 'simLab'
  | 'blueprint'
  | 'devIde'
  | 'telemetry'
  | 'constellation'
  | 'evidence';

export type WorkspaceView = AppId | 'mission' | 'standup' | 'settings';

export interface AppDefinition {
  id: AppId;
  name: BilingualString;
  dockLabel: BilingualString;
  iconName: string;
  badge?: string;
  comingSoon?: boolean;
}

export interface WindowState {
  id: AppId;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
}
