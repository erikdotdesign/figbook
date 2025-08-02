import { ThemedStyle } from "./style";

const { widget } = figma;
const { AutoLayout, Text } = widget;

const PostStatus = ({
  style,
  status
}: {
  style: ThemedStyle;
  status: string;
}) => {
  return (
    <AutoLayout
      overflow="hidden"
      direction="vertical"
      width="fill-parent"
      height="hug-contents"
      cornerRadius={style.cornerRadius.large}
      stroke={style.color.border.glass}
      strokeWidth={style.strokeWidth.medium}>
      <AutoLayout
        positioning="absolute"
        width={736}
        height={460}
        verticalAlignItems="center"
        horizontalAlignItems="center"
        effect={{
          type: "layer-blur",
          blur: 1000
        }}>
        <Text
          width="fill-parent"
          height="fill-parent"
          fontSize={800}
          verticalAlignText="center"
          horizontalAlignText="center">
          { status }
        </Text>
      </AutoLayout>
      <AutoLayout
        wrap
        spacing="auto"
        width="fill-parent"
        opacity={0.25}>
        {
          Array(40).fill(status).map((s, i) => (
            <Text
              key={i}
              width={92}
              height={92}
              fontSize={32}
              lineHeight={64}
              verticalAlignText="center"
              horizontalAlignText="center">
              { status }
            </Text>
          ))
        }
      </AutoLayout>
      <Text
        positioning="absolute"
        width={736}
        height={460}
        fontSize={200}
        verticalAlignText="center"
        horizontalAlignText="center">
        { status }
      </Text>
    </AutoLayout>
  )
}

export default PostStatus;