import { Text, type TextProps } from 'react-native';
import { ThemeColor } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type ThemedTextProps = TextProps & {
  type?: 'default' | 'title' | 'small' | 'smallBold' | 'subtitle' | 'link' | 'linkPrimary' | 'code';
  themeColor?: ThemeColor;
  className?: string;
};

const TYPE_CLASSES = {
  small: 'text-sm font-medium leading-5',
  smallBold: 'text-sm font-bold leading-5',
  default: 'text-base font-medium leading-6',
  title: 'text-[48px] font-semibold leading-[52px]',
  subtitle: 'text-[32px] font-semibold leading-[44px]',
  link: 'text-sm leading-[30px]',
  linkPrimary: 'text-sm leading-[30px] text-[#3c87f7]',
  code: 'font-mono text-xs font-medium android:font-bold',
};

// A colour set in className (text-white, text-[#FF2D55], dark:text-...) must win; the inline
// theme colour would otherwise override it (e.g. the white "LIVE" text turned black)
const COLOR_CLASS = /(^|\s)(dark:)?text-(white|black|\[#|\[rgb)/;

export function ThemedText({ style, type = 'default', themeColor, className = '', ...rest }: ThemedTextProps) {
  const theme = useTheme();
  const typeClass = TYPE_CLASSES[type] || TYPE_CLASSES.default;
  const combinedClassName = `${typeClass} ${className}`.trim();
  const colorFromClass = COLOR_CLASS.test(combinedClassName);

  return (
    <Text
      className={combinedClassName}
      style={colorFromClass ? style : [{ color: theme[themeColor ?? 'text'] }, style]}
      {...rest}
    />
  );
}
