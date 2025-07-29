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
        primary
        style={style}
        onClick={async () => {
          await new Promise((resolve) => {
            figma.showUI(__html__, {width: 350, height: 564, themeColors: true});
            // Get current user info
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
    </Card>
  )
}

export default NewPostCard;