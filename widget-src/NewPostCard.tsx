import { ThemedStyle } from "./style";

import Card from "./Card";
import Logo from "./Logo";
import Button from "./Button";

const { widget } = figma;
const { AutoLayout, Text } = widget;

const NewPostCard = ({
  style
}: {
  style: ThemedStyle
}) => {
  return (
    <Card style={style}>
      <Logo style={style} />
      <Button
        style={style}
        onClick={async () => {
          await new Promise((resolve) => {
            figma.showUI(__html__, {width: 350, height: 520, themeColors: true})
          })
        }}>
        Share something
      </Button>
    </Card>
  )
}

export default NewPostCard;