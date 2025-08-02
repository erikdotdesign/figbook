import { ThemeType } from "../types";
import { ThemedStyle } from "./style";
import { getBackgroundColor, getFigmaGradient } from "./helpers";

import Card from "./Card";
import Logo from "./Logo";
import Button from "./Button";
import ThemeButton from "./ThemeButton";

const { widget } = figma;
const { AutoLayout } = widget;

const NewPostCard = ({
  style,
  theme,
  setTheme,
  setStyle
}: {
  style: ThemedStyle;
  theme: ThemeType;
  setTheme: (theme: ThemeType) => void;
  setStyle: (style: ThemedStyle) => void;
}) => {
  const backgroundGradient = getBackgroundColor(style.theme, [style.color.blue, style.color.purple]);
  const backgroundPaint = getFigmaGradient(backgroundGradient);

  return (
    <Card style={style}>
      <Logo style={style} />
      <AutoLayout
        width="fill-parent"
        verticalAlignItems="center"
        horizontalAlignItems="center"
        height={400}
        fill={backgroundPaint}
        cornerRadius={style.cornerRadius.large}
        stroke={style.color.border.glass}
        strokeWidth={2}>
        <Button
          primary
          style={style}
          onClick={async () => {
            await new Promise((resolve) => {
              figma.showUI(__html__, {width: 350, height: 564, themeColors: true});
              const user = figma.currentUser;
              if (user) {
                figma.ui.postMessage({
                  type: "set-user-info",
                  payload: {
                    name: user.name,
                    photo: user.photoUrl,
                    id: user.id
                  }
                });
              }
            })
          }}>
          Share something
        </Button>
      </AutoLayout>
      <AutoLayout
        width="fill-parent"
        height={104}
        fill={backgroundPaint}
        cornerRadius={100}
        stroke={style.color.border.glass}
        strokeWidth={2} />
      <AutoLayout
        width="fill-parent"
        spacing={style.spacing.large}
        padding={{
          horizontal: style.padding.medium
        }}>
        {
          Array(2).fill("").map((v, i) => (
            <AutoLayout
              key={i}
              width={144}
              height={72}
              fill={backgroundPaint}
              cornerRadius={100}
              stroke={style.color.border.glass}
              strokeWidth={2} />
          ))
        }
      </AutoLayout>
      <AutoLayout
        width="fill-parent"
        height="hug-contents"
        horizontalAlignItems="center">
        <ThemeButton
          style={style}
          theme={theme}
          setTheme={setTheme}
          setStyle={setStyle} />
      </AutoLayout>
    </Card>
  )
}

export default NewPostCard;