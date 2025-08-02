import { PhotoPost, Post, ThemeType } from "../types";
import { ensureImageIsRenderable } from "./helpers";
import { getThemedStyle, ThemedStyle } from "./style";
import NewPostCard from "./NewPostCard";
import PostCard from "./PostCard";

const { widget } = figma;
const { AutoLayout, useSyncedState, useSyncedMap, useEffect, Image } = widget;

const Widget = () => {
  const [theme, setTheme] = useSyncedState<ThemeType>("theme", "light");
  const [style, setStyle] = useSyncedState<ThemedStyle>("style", getThemedStyle("light"));
  const postsMap = useSyncedMap<Post>("posts");
  const imageMap = useSyncedMap<any>("imageMap");

  const handleUIMessages = async (msg: any) => {
    if (msg.type === "new-post") {
      const post: Post = msg.payload;
      if (post.type === "photo") {
        const base64 = (post as PhotoPost).photo.url.split(',')[1];
        const data = figma.base64Decode(base64);
        const image = figma.createImage(data);
        await ensureImageIsRenderable(image);
        imageMap.set(post.id, image.hash);
        postsMap.set(post.id, {
          ...post,
          photo: {
            ...(post as PhotoPost).photo,
            url: post.id
          }
        });
      } else {
        postsMap.set(post.id, post);
      }
      figma.closePlugin();
    }
  };

  useEffect(() => {
    figma.ui.on("message", handleUIMessages);
    return () => figma.ui.off("message", handleUIMessages);
  });

  return (
    <AutoLayout
      direction="vertical"
      spacing={style.spacing.large * 2}
      padding={style.padding.large}
      cornerRadius={style.cornerRadius.xLarge}>
      <NewPostCard 
        style={style}
        theme={theme}
        setTheme={setTheme}
        setStyle={setStyle} />
      {
        postsMap.size > 0
        ? [...postsMap.entries()]
            .sort((a, b) => {
              const postA = a[1];
              const postB = b[1];
              return postB.timestamp - postA.timestamp; // oldest first
            }).map(([id, post]) => (
            <PostCard
              key={post.id}
              style={style}
              post={post}
              postsMap={postsMap}
              imageMap={imageMap} />
          ))
        : null
      }
    </AutoLayout>
  );
};

export default Widget;