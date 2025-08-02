import { ThemedStyle } from "./style";

const { widget } = figma;
const { AutoLayout } = widget;

const Card = ({
  style,
  children,
  ...props
}: {
  style: ThemedStyle;
  children: any;
} & WidgetJSX.WidgetJSXAutoLayoutProps) => {
  return (
    <AutoLayout
      width={800}
      height="hug-contents"
      direction="vertical"
      horizontalAlignItems="center"
      verticalAlignItems="center"
      padding={style.padding.medium}
      cornerRadius={style.cornerRadius.xLarge}
      fill={style.color.bg.z0}
      stroke={style.color.border.z0}
      strokeWidth={2}
      spacing={style.spacing.large}
      effect={{
        type: "drop-shadow",
        color: style.color.shadow.medium,
        offset: { x: 0, y: 2 },
        blur: 4
      }}
      {...props}>
      { children }
    </AutoLayout>
  )
};

export default Card;