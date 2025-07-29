import { Post } from "../types";
import { getThemedStyle, ThemedStyle } from "./style";
import NewPostCard from "./NewPostCard";
import PostCard from "./PostCard";

const { widget } = figma;
const { AutoLayout, useSyncedState, useSyncedMap, useEffect } = widget;

const Widget = () => {
  const [style, setStyle] = useSyncedState<ThemedStyle>("style", getThemedStyle("light"));
  const postsMap = useSyncedMap<Post>("posts");

  const handleUIMessages = (msg: any) => {
    if (msg.type === "new-post") {
      const post: Post = msg.payload;
      postsMap.set(post.id, post);
    }
  };

  useEffect(() => {
    figma.ui.on("message", handleUIMessages);
    return () => figma.ui.off("message", handleUIMessages);
  });

  return (
    <AutoLayout>
      <NewPostCard style={style} />
      {
        postsMap.size > 0
        ? [...postsMap.entries()].map(([id, post]) => (
            <PostCard
              key={post.id}
              style={style}
              post={post} />
          ))
        : null
      }
    </AutoLayout>
  );
};

export default Widget;