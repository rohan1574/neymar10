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

export function ThemedText({ style, type = 'default', themeColor, className = '', ...rest }: ThemedTextProps) {
  const theme = useTheme();
  const typeClass = TYPE_CLASSES[type] || TYPE_CLASSES.default;
  const combinedClassName = `${typeClass} ${className}`.trim();

  return (
    <Text
      className={combinedClassName}
      style={[
        { color: theme[themeColor ?? 'text'] },
        style,
      ]}
      {...rest}
    />
  );
}
