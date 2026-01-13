import { HomeIcon, SettingsIcon, UserIcon } from '../icons';
import useResponsiveIconSize from '../hooks/useResponsiveIconSize';

// Map icon names to components
const ICON_MAP = {
  home: HomeIcon,
  settings: SettingsIcon,
  user: UserIcon,
};

const Icon = ({ name, color = 'currentColor', className = '', ...props }) => {
  const { iconSize } = useResponsiveIconSize();
  const IconComponent = ICON_MAP[name];

  if (!IconComponent) {
    console.warn(`Icon "${name}" not found`);
    return null;
  }

  return (
    <IconComponent
      size={iconSize}
      color={color}
      className={className}
      {...props}
    />
  );
};

export default Icon;
