import React from 'react';
import ColorControl from './ColorControl';
import Control from './Control';
import Select from './Select';

const PostControls = ({
  share,
  post,
  setPost
}: {
  share: string;
  post: any;
  setPost: (post: any) => void;
}) => {
  return (
    share === "post"
    ? <>
        <div className="c-control-group">
          <Select
            label="Background"
            value={post.background.type}
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setPost({...post, background: {...post.background, type: e.target.value}})}>
            <option value="solid">Solid</option>
            <option value="gradient">Gradient</option>
          </Select>
          {
            post.background.type === "solid"
            ? <ColorControl
                small
                value={post.background.solid}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPost({...post, background: { ...post.background, solid: e.target.value }})} />
            : <>
                <ColorControl
                  small
                  value={post.background.gradient[0]}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPost({...post, background: { ...post.background, gradient: [e.target.value, post.background.gradient[1]] }})} />
                <ColorControl
                  small
                  value={post.background.gradient[1]}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPost({...post, background: { ...post.background, gradient: [post.background.gradient[0], e.target.value] }})} />
              </>
          }
        </div>
        <Control
          as="textarea"
          label="Text"
          placeholder="What's on your mind..."
          onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setPost({...post, text: e.target.value})} />
      </>
    : null
  )
}

export default PostControls;