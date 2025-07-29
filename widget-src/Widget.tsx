import { getThemedStyle, ThemedStyle } from "./style";
import NewPostCard from "./NewPostCard";

const { widget } = figma;
const { useWidgetNodeId, useSyncedState, useEffect } = widget;

const Widget = () => {
  const widgetId = useWidgetNodeId();
  const [style, setStyle] = useSyncedState<ThemedStyle>("style", getThemedStyle("light"));

  const handleUIMessages = (msg: any) => {
    if (msg.type === 'new-post') {
      console.log(msg.payload);
    }
  }

  useEffect(() => {
    figma.ui.on("message", handleUIMessages);

    return function cleanup() {
      figma.ui.off("message", handleUIMessages);
    };
  });

  return (
    <NewPostCard style={style} />
  )
}

export default Widget;