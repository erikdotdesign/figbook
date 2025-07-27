import React from 'react';
import Control from './Control';

const PostControls = ({
  share,
  setPost
}: {
  share: string;
  setPost: (post: string) => void;
}) => {
  return (
    share === "post"
    ? <Control
        as="textarea"
        label="Text"
        placeholder="What's on your mind..."
        onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setPost(e.target.value)} />
    : null
  )
}

export default PostControls;